import { Dumbbell } from 'lucide-react';

export function TypingIndicator() {
  return (
    <div className="flex gap-3 flex-row">
      <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-slate-700 text-emerald-400">
        <Dumbbell size={18} />
      </div>
      <div className="bg-slate-800 rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="flex gap-1.5">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
