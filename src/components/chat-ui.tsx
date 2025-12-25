'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, Mic, Send, User, Volume2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useSpeechRecognition } from '@/hooks/use-speech-recognition';
import { cn } from '@/lib/utils';
import Logo from './logo';

export type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
};

interface ChatUIProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
}

const ChatUI: React.FC<ChatUIProps> = ({ messages, onSendMessage }) => {
  const [inputValue, setInputValue] = useState('');
  const { isListening, transcript, startListening, stopListening, setTranscript } = useSpeechRecognition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (transcript) {
      setInputValue(transcript);
    }
  }, [transcript]);

  useEffect(() => {
    // Auto-scroll to bottom
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim());
      setInputValue('');
      setTranscript('');
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };
  
  return (
    <div className="flex flex-col h-full bg-card text-card-foreground">
      <header className="flex items-center gap-4 p-4 border-b">
        <Logo />
        <h1 className="text-xl font-bold font-headline">Sehat Saathi</h1>
      </header>

      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-3',
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.sender === 'bot' && (
                <Avatar className="w-8 h-8 border">
                  <AvatarFallback className="bg-secondary">
                    <Bot className="w-5 h-5 text-secondary-foreground" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xs md:max-w-md rounded-2xl px-4 py-3 text-sm lg:text-base',
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : 'bg-muted text-muted-foreground rounded-bl-none'
                )}
              >
                {message.text}
              </div>
              {message.sender === 'user' && (
                <Avatar className="w-8 h-8 border">
                  <AvatarFallback className="bg-accent">
                    <User className="w-5 h-5 text-accent-foreground" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isListening && (
            <div className="flex justify-center items-center gap-2 text-muted-foreground">
                <Mic className="w-4 h-4 animate-pulse"/>
                <span>Listening...</span>
            </div>
          )}
        </div>
      </ScrollArea>

      <footer className="p-4 border-t">
        <div className="relative">
          <Input
            type="text"
            placeholder="Type or speak..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="pr-20 h-12 text-base"
          />
          <div className="absolute top-1/2 right-3 -translate-y-1/2 flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleMicClick}
              aria-label={isListening ? 'Stop listening' : 'Start listening'}
              className={cn('h-9 w-9', isListening && 'bg-destructive/20 text-destructive hover:bg-destructive/30')}
            >
              <Mic className="w-5 h-5" />
            </Button>
            <Button size="icon" onClick={handleSend} aria-label="Send message" className="h-9 w-9 bg-primary hover:bg-primary/90">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ChatUI;
