import { Dumbbell, User } from 'lucide-react';
import type { ChatMessage as ChatMessageType } from '../hooks/useChat';

interface Props {
  message: ChatMessageType;
}

export function ChatMessage({ message }: Props) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div
        className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
          isUser
            ? 'bg-emerald-600 text-white'
            : 'bg-slate-700 text-emerald-400'
        }`}
      >
        {isUser ? <User size={18} /> : <Dumbbell size={18} />}
      </div>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? 'bg-emerald-600 text-white rounded-tr-sm'
            : 'bg-slate-800 text-slate-100 rounded-tl-sm'
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
