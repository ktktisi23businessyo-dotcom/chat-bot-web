import { useState } from 'react';
import { Plus, Trash2, Download, Copy, Check, X, ClipboardList } from 'lucide-react';
import type { TodoItem } from '../hooks/useTodo';
import { copyToClipboard, downloadText } from '../lib/export';

interface Props {
  items: TodoItem[];
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onClearCompleted: () => void;
}

function formatForExport(items: TodoItem[]): string {
  const lines = items.map(item => `${item.completed ? '✅' : '☐'} ${item.text}`);
  return `トレーニングTODOリスト\n${'─'.repeat(24)}\n${lines.join('\n')}`;
}

export function TodoSidebar({ items, onAdd, onToggle, onRemove, onClearCompleted }: Props) {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleAdd = () => {
    if (!input.trim()) return;
    onAdd(input);
    setInput('');
  };

  const handleCopy = async () => {
    if (items.length === 0) return;
    await copyToClipboard(formatForExport(items));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (items.length === 0) return;
    downloadText(formatForExport(items), 'training-todo.txt');
  };

  const completedCount = items.filter(i => i.completed).length;

  return (
    <aside className="w-68 flex-shrink-0 bg-slate-950 border-l border-slate-700/50 flex flex-col" style={{ width: '272px' }}>
      {/* Header */}
      <div className="p-3 border-b border-slate-700/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ClipboardList size={15} className="text-emerald-400" />
            <div>
              <h2 className="text-white text-sm font-bold leading-tight">TODOリスト</h2>
              <p className="text-slate-500 text-xs">{completedCount}/{items.length} 完了</p>
            </div>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              onClick={handleCopy}
              disabled={items.length === 0}
              title="クリップボードにコピー"
              className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-700 rounded-lg transition-all"
            >
              {copied
                ? <Check size={14} className="text-emerald-400" />
                : <Copy size={14} />
              }
            </button>
            <button
              onClick={handleDownload}
              disabled={items.length === 0}
              title=".txtでダウンロード"
              className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-700 rounded-lg transition-all"
            >
              <Download size={14} />
            </button>
            {completedCount > 0 && (
              <button
                onClick={onClearCompleted}
                title="完了済みを削除"
                className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded-lg transition-all"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Add input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="トレーニングを追加..."
            className="flex-1 min-w-0 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
          <button
            onClick={handleAdd}
            disabled={!input.trim()}
            className="flex-shrink-0 w-8 h-8 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-lg flex items-center justify-center text-white transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-0.5">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 mt-8 text-center px-4">
            <ClipboardList size={28} className="text-slate-700" />
            <p className="text-slate-500 text-xs leading-relaxed">
              AIのメニューを見ながら<br />トレーニングを追加しましょう
            </p>
          </div>
        ) : (
          items.map(item => (
            <div
              key={item.id}
              className={`group flex items-start gap-2.5 px-3 py-2.5 rounded-xl transition-all duration-150 ${
                item.completed ? 'opacity-50' : 'hover:bg-slate-800/40'
              }`}
            >
              {/* Checkbox */}
              <button
                onClick={() => onToggle(item.id)}
                className={`flex-shrink-0 w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center transition-all duration-150 ${
                  item.completed
                    ? 'bg-emerald-600 border-emerald-600'
                    : 'border-slate-500 hover:border-emerald-500'
                }`}
              >
                {item.completed && (
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none">
                    <path
                      d="M1.5 5l2.5 2.5 5-5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

              <span className={`flex-1 text-xs leading-relaxed break-words ${
                item.completed ? 'line-through text-slate-500' : 'text-slate-200'
              }`}>
                {item.text}
              </span>

              <button
                onClick={() => onRemove(item.id)}
                className="opacity-0 group-hover:opacity-100 flex-shrink-0 p-0.5 text-slate-500 hover:text-red-400 transition-all duration-150 mt-0.5"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))
        )}
      </div>

      {items.length > 0 && (
        <div className="p-3 border-t border-slate-700/50">
          <div className="w-full bg-slate-800 rounded-full h-1.5">
            <div
              className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${items.length > 0 ? (completedCount / items.length) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}
    </aside>
  );
}
