import { useEffect, useRef } from 'react';
import { Dumbbell, RotateCcw, AlertCircle } from 'lucide-react';
import { useChat } from './hooks/useChat';
import { useSessions } from './hooks/useSessions';
import { useTodo } from './hooks/useTodo';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { TypingIndicator } from './components/TypingIndicator';
import { SuggestedPrompts } from './components/SuggestedPrompts';
import { SessionSidebar } from './components/SessionSidebar';
import { TodoSidebar } from './components/TodoSidebar';

function App() {
  const { sessions, activeSession, activeId, setActiveId, createSession, updateSession, deleteSession } = useSessions();
  const { messages, isLoading, error, send, reset } = useChat(activeSession, updateSession);
  const todo = useTodo();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div className="h-screen bg-slate-900 flex overflow-hidden">
      {/* Left Sidebar — Sessions */}
      <SessionSidebar
        sessions={sessions}
        activeId={activeId}
        onSelect={setActiveId}
        onCreate={createSession}
        onDelete={deleteSession}
      />

      {/* Main Chat */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex-shrink-0 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-10">
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Dumbbell size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg leading-tight">MuscleCoach AI</h1>
                <p className="text-slate-400 text-xs">あなたのパーソナル筋トレアドバイザー</p>
              </div>
            </div>
            <button
              onClick={reset}
              className="flex items-center gap-1.5 px-3 py-2 text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-200"
            >
              <RotateCcw size={14} />
              リセット
            </button>
          </div>
        </header>

        {/* Messages */}
        <main ref={scrollRef} className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-6">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
                <div className="w-20 h-20 bg-emerald-600/20 rounded-2xl flex items-center justify-center">
                  <Dumbbell size={40} className="text-emerald-400" />
                </div>
                <div className="text-center">
                  <h2 className="text-white text-xl font-bold mb-2">筋トレメニューを作成しましょう</h2>
                  <p className="text-slate-400 text-sm">下の候補から選ぶか、自由に質問してください</p>
                </div>
                <SuggestedPrompts onSelect={send} />
              </div>
            )}

            {messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}

            {isLoading && <TypingIndicator />}

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-900/30 border border-red-800/50 rounded-xl text-red-300 text-sm">
                <AlertCircle size={16} className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>
        </main>

        {/* Input */}
        <footer className="flex-shrink-0 bg-slate-900/80 backdrop-blur-md">
          <div className="max-w-2xl mx-auto">
            <ChatInput onSend={send} isLoading={isLoading} />
          </div>
        </footer>
      </div>

      {/* Right Sidebar — TODO */}
      <TodoSidebar
        items={todo.items}
        onAdd={todo.add}
        onToggle={todo.toggle}
        onRemove={todo.remove}
        onClearCompleted={todo.clearCompleted}
      />
    </div>
  );
}

export default App;
