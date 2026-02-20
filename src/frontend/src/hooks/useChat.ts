import { useState, useEffect, useCallback } from 'react';
import { useSendMessage } from './useQueries';
import { useInternetIdentity } from './useInternetIdentity';
import type { Message } from '../backend';
import type { Principal } from '@icp-sdk/core/principal';

export function useChat(chatPartner: Principal | null) {
  const [messages, setMessages] = useState<Message[]>([]);
  const { identity } = useInternetIdentity();
  const sendMessageMutation = useSendMessage();

  const sendTextMessage = useCallback(async (text: string) => {
    if (!identity || !chatPartner) return;

    const message: Message = {
      sender: identity.getPrincipal(),
      text,
      memeId: undefined,
      timestamp: BigInt(Date.now() * 1000000),
    };

    setMessages((prev) => [...prev, message]);

    try {
      await sendMessageMutation.mutateAsync({
        chatId: chatPartner,
        message,
      });
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  }, [identity, chatPartner, sendMessageMutation]);

  const sendMemeMessage = useCallback(async (memeId: bigint) => {
    if (!identity || !chatPartner) return;

    const message: Message = {
      sender: identity.getPrincipal(),
      text: '',
      memeId,
      timestamp: BigInt(Date.now() * 1000000),
    };

    setMessages((prev) => [...prev, message]);

    try {
      await sendMessageMutation.mutateAsync({
        chatId: chatPartner,
        message,
      });
    } catch (error) {
      console.error('Failed to send meme:', error);
    }
  }, [identity, chatPartner, sendMessageMutation]);

  const resetChat = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    sendTextMessage,
    sendMemeMessage,
    resetChat,
  };
}
