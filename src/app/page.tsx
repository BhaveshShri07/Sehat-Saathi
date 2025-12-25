'use client';

import { useState, useEffect } from 'react';
import { Bot, MessageCircle } from 'lucide-react';
import ChatUI from '@/components/chat-ui';
import DashboardGrid from '@/components/dashboard-grid';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import { useTextToSpeech } from '@/hooks/use-text-to-speech';
import type { Message } from '@/components/chat-ui';
import { getFamilyMemberCallDetails, getChatResponse } from './actions';
import Logo from '@/components/logo';

type ChatContext = 'idle' | 'awaiting_contact_name';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      text: 'Hello! I am Sehat Saathi. How can I help you today?',
      sender: 'bot',
    },
  ]);
  const [chatContext, setChatContext] = useState<ChatContext>('idle');
  const isMobile = useIsMobile();
  const { speak } = useTextToSpeech();

  useEffect(() => {
    // Do not speak the very first message on page load.
    if (messages.length <= 1) return;

    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.sender === 'bot') {
      // Don't speak placeholder messages
      if (lastMessage.text.includes('...')) return;
      speak(lastMessage.text);
    }
  }, [messages, speak]);

  const addMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessageId = `${Date.now()}-${Math.random()}`;
    setMessages((prev) => [...prev, { id: newMessageId, text, sender }]);
  };

  const handleNewUserMessage = async (text: string) => {
    addMessage(text, 'user');

    if (chatContext === 'awaiting_contact_name') {
      setChatContext('idle');
      addMessage('Calling...', 'bot');
      const response = await getFamilyMemberCallDetails(text);
      setMessages(prev => prev.slice(0, -1)); // remove "processing" message
      if (response.phoneNumber) {
        addMessage(response.confirmationMessage, 'bot');
        setTimeout(() => {
          window.location.href = `tel:${response.phoneNumber}`;
        }, 1000);
      } else {
        addMessage(response.confirmationMessage, 'bot');
      }
    } else {
      addMessage("I'm processing your request...", 'bot');

      const chatHistory = messages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        content: [{text: msg.text}],
      }));

      const response = await getChatResponse({
        history: chatHistory,
        prompt: text,
      });
      
      setMessages(prev => prev.slice(0, -1)); // remove "processing" message
      addMessage(response.response, 'bot');
    }
  };

  const handleStartCallFamilyFlow = () => {
    setChatContext('awaiting_contact_name');
    addMessage('Whom do you want to call? Mother, Father, Guardian, or Doctor?', 'bot');
    if (isMobile) {
      // Open the sheet if on mobile
      document.getElementById('chat-sheet-trigger')?.click();
    }
  };

  const DesktopLayout = () => (
    <div className="flex h-dvh w-full overflow-hidden">
      <aside className="w-full max-w-sm flex-shrink-0 border-r border-border bg-card">
        <ChatUI
          messages={messages}
          onSendMessage={handleNewUserMessage}
        />
      </aside>
      <main className="flex-1 overflow-y-auto">
        <DashboardGrid onStartCallFamilyFlow={handleStartCallFamilyFlow} />
      </main>
    </div>
  );

  const MobileLayout = () => (
    <Sheet>
      <main className="h-dvh w-full overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <Logo />
            <h1 className="text-xl font-bold text-foreground">Sehat Saathi</h1>
          </div>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" id="chat-sheet-trigger" aria-label="Open Chat">
              <MessageCircle className="h-6 w-6" />
            </Button>
          </SheetTrigger>
        </div>
        <DashboardGrid onStartCallFamilyFlow={handleStartCallFamilyFlow} />
      </main>
      <SheetContent side="left" className="p-0 w-[85%] max-w-md">
        <ChatUI
          messages={messages}
          onSendMessage={handleNewUserMessage}
        />
      </SheetContent>
    </Sheet>
  );

  if (isMobile === undefined) {
    return <div className="flex h-screen w-full items-center justify-center"><Bot className="h-12 w-12 animate-pulse" /></div>;
  }

  return isMobile ? <MobileLayout /> : <DesktopLayout />;
}
