import { useState, useCallback } from 'react';

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export function useTodo() {
  const [items, setItems] = useState<TodoItem[]>([]);

  const add = useCallback((text: string): void => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setItems(prev => [...prev, { id: crypto.randomUUID(), text: trimmed, completed: false }]);
  }, []);

  const toggle = useCallback((id: string): void => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  }, []);

  const remove = useCallback((id: string): void => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const clearCompleted = useCallback((): void => {
    setItems(prev => prev.filter(item => !item.completed));
  }, []);

  return { items, add, toggle, remove, clearCompleted };
}
