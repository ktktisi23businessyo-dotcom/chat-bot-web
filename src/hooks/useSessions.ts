import { useState, useCallback } from 'react';
import type { ChatMessage } from '../types';

export interface Session {
  id: string;
  title: string;
  messages: ChatMessage[];
  conversationId: string;
  createdAt: number;
}

const STORAGE_KEY = 'muscle-coach-sessions';

function load(): Session[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persist(sessions: Session[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

function makeSession(): Session {
  return {
    id: crypto.randomUUID(),
    title: '新しい会話',
    messages: [],
    conversationId: '',
    createdAt: Date.now(),
  };
}

export function useSessions() {
  const [sessions, setSessions] = useState<Session[]>(() => {
    const loaded = load();
    if (loaded.length > 0) return loaded;
    const initial = makeSession();
    persist([initial]);
    return [initial];
  });

  const [activeId, setActiveId] = useState<string | null>(() => {
    const loaded = load();
    return loaded[0]?.id ?? null;
  });

  const createSession = useCallback((): string => {
    const session = makeSession();
    setSessions(prev => {
      const next = [session, ...prev];
      persist(next);
      return next;
    });
    setActiveId(session.id);
    return session.id;
  }, []);

  const updateSession = useCallback((
    id: string,
    patch: Partial<Pick<Session, 'messages' | 'conversationId' | 'title'>>
  ): void => {
    setSessions(prev => {
      const next = prev.map(s => s.id === id ? { ...s, ...patch } : s);
      persist(next);
      return next;
    });
  }, []);

  const deleteSession = useCallback((id: string): void => {
    setSessions(prev => {
      const next = prev.filter(s => s.id !== id);
      persist(next);
      return next;
    });
    setActiveId(prev => {
      if (prev !== id) return prev;
      const remaining = sessions.filter(s => s.id !== id);
      return remaining[0]?.id ?? null;
    });
  }, [sessions]);

  const activeSession = sessions.find(s => s.id === activeId) ?? null;

  return {
    sessions,
    activeSession,
    activeId,
    setActiveId,
    createSession,
    updateSession,
    deleteSession,
  };
}
