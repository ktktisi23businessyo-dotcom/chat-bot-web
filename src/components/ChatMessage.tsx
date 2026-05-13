import { useState } from 'react';
import { Dumbbell, User, Copy, Check } from 'lucide-react';
import type { ChatMessage as ChatMessageType } from '../types';
import { copyToClipboard } from '../lib/export';

interface Props {
  message: ChatMessageType;
}

export function ChatMessage({ message }: Props) {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyToClipboard(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`group flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div
        className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
          isUser ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-emerald-400'
        }`}
      >
        {isUser ? <User size={18} /> : <Dumbbell size={18} />}
      </div>

      <div className={`flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'} max-w-[80%]`}>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-emerald-600 text-white rounded-tr-sm'
              : 'bg-slate-800 text-slate-100 rounded-tl-sm'
          }`}
        >
          {message.content}
        </div>

        {!isUser && (
          <button
            onClick={handleCopy}
            className="opacity-0 group-hover:opacity-100 flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-lg transition-all duration-150"
          >
            {copied
              ? <><Check size={11} className="text-emerald-400" /><span className="text-emerald-400">コピー済み</span></>
              : <><Copy size={11} />コピー</>
            }
          </button>
        )}
      </div>
    </div>
  );
}
