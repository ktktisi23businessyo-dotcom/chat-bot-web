import { useState, useCallback, useEffect } from 'react';
import { sendMessage } from '../lib/dify';
import type { ChatMessage } from '../types';
import type { Session } from './useSessions';

export type { ChatMessage };

export function useChat(
  activeSession: Session | null,
  onSessionUpdate: (id: string, patch: Partial<Pick<Session, 'messages' | 'conversationId' | 'title'>>) => void
) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setIsLoading(false);
  }, [activeSession?.id]);

  const send = useCallback(async (content: string) => {
    if (!activeSession) return;

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', content };
    const messagesWithUser = [...activeSession.messages, userMsg];

    onSessionUpdate(activeSession.id, {
      messages: messagesWithUser,
      conversationId: activeSession.conversationId,
      ...(activeSession.messages.length === 0 && {
        title: content.length > 22 ? content.slice(0, 22) + '…' : content,
      }),
    });

    setIsLoading(true);
    setError(null);

    try {
      const response = await sendMessage(content, activeSession.conversationId);
      const assistantMsg: ChatMessage = {
        id: response.message_id,
        role: 'assistant',
        content: response.answer,
      };
      onSessionUpdate(activeSession.id, {
        messages: [...messagesWithUser, assistantMsg],
        conversationId: response.conversation_id,
      });
    } catch (err) {
      onSessionUpdate(activeSession.id, {
        messages: activeSession.messages,
        conversationId: activeSession.conversationId,
      });
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [activeSession, onSessionUpdate]);

  const reset = useCallback(() => {
    if (!activeSession) return;
    onSessionUpdate(activeSession.id, { messages: [], conversationId: '' });
    setError(null);
  }, [activeSession, onSessionUpdate]);

  return {
    messages: activeSession?.messages ?? [],
    isLoading,
    error,
    send,
    reset,
  };
}
