'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const populateVoiceList = useCallback(() => {
    if (!synthRef.current) return;
    const voices = synthRef.current.getVoices();
    if (voices.length > 0) {
      voicesRef.current = voices;
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
      synthRef.current.onvoiceschanged = populateVoiceList;
      populateVoiceList();
    } else {
      console.warn('Text-to-speech not supported in this browser.');
    }
    
    return () => {
      if (synthRef.current) {
        synthRef.current.onvoiceschanged = null;
        synthRef.current.cancel();
      }
    };
  }, [populateVoiceList]);

  const speak = useCallback((text: string) => {
    const synth = synthRef.current;
    if (!synth || !text) return;

    // This function will be called by the new utterance's "onend" event.
    const handleEnd = () => {
      utteranceRef.current = null;
      setIsSpeaking(false);
    };
    
    // If there's an ongoing utterance, we need to gracefully stop it.
    if (synth.speaking && utteranceRef.current) {
      // Remove the old event listeners to prevent them from firing on cancel.
      utteranceRef.current.onend = null;
      utteranceRef.current.onerror = null;
      synth.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    let selectedVoice = voicesRef.current.find(voice => voice.lang === 'hi-IN');
    if (!selectedVoice) {
      selectedVoice = voicesRef.current.find(voice => voice.lang.startsWith('en-'));
    }
    if(selectedVoice) {
        utterance.voice = selectedVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = handleEnd;
    utterance.onerror = (e) => {
      // Don't log "canceled" as an error, it's expected when we interrupt speech.
      if (e.error !== 'canceled') {
        console.error('Speech synthesis error:', e.error);
      }
      handleEnd(); // Ensure state is cleaned up on error too.
    };

    utteranceRef.current = utterance;
    synth.speak(utterance);

  }, []);

  return { speak, isSpeaking };
};
