import { Dumbbell, Target, Clock, Zap } from 'lucide-react';

interface Props {
  onSelect: (prompt: string) => void;
}

const suggestions = [
  { icon: Dumbbell, label: '初心者向け\nフルボディメニュー', prompt: '筋トレ初心者です。週3回できるフルボディの筋トレメニューを作成してください。' },
  { icon: Target, label: '部位別\nトレーニング', prompt: '胸と腕を中心とした筋トレメニューを教えてください。' },
  { icon: Clock, label: '短時間\n効率トレーニング', prompt: '30分でできる効率的な筋トレメニューを提案してください。' },
  { icon: Zap, label: '上級者向け\n強度アップ', prompt: '中級者から上級者向けの筋トレメニューを作成してください。筋肥大を目指しています。' },
];

export function SuggestedPrompts({ onSelect }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
      {suggestions.map(({ icon: Icon, label, prompt }) => (
        <button
          key={prompt}
          onClick={() => onSelect(prompt)}
          className="flex flex-col items-center gap-2 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/50 hover:border-emerald-600/50 rounded-xl text-center transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Icon size={24} className="text-emerald-400" />
          <span className="text-xs text-slate-300 whitespace-pre-line leading-tight">{label}</span>
        </button>
      ))}
    </div>
  );
}
