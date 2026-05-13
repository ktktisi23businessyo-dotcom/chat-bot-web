import { Plus, MessageSquare, Trash2 } from 'lucide-react';
import type { Session } from '../hooks/useSessions';

interface Props {
  sessions: Session[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
}

export function SessionSidebar({ sessions, activeId, onSelect, onCreate, onDelete }: Props) {
  return (
    <aside className="w-56 flex-shrink-0 bg-slate-950 border-r border-slate-700/50 flex flex-col">
      <div className="p-3 border-b border-slate-700/50">
        <button
          onClick={onCreate}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-xl transition-colors duration-200"
        >
          <Plus size={15} />
          新しい会話
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-0.5">
        {sessions.length === 0 && (
          <p className="text-slate-500 text-xs text-center mt-6">会話履歴がありません</p>
        )}
        {sessions.map(session => (
          <div
            key={session.id}
            onClick={() => onSelect(session.id)}
            className={`group flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
              session.id === activeId
                ? 'bg-slate-700/80 text-white'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <MessageSquare size={13} className="flex-shrink-0 opacity-70" />
            <span className="flex-1 text-xs truncate leading-tight">{session.title}</span>
            <button
              onClick={e => { e.stopPropagation(); onDelete(session.id); }}
              className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-red-400 transition-all duration-150 flex-shrink-0"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-slate-700/50">
        <p className="text-slate-600 text-xs text-center">{sessions.length} 件の会話</p>
      </div>
    </aside>
  );
}
