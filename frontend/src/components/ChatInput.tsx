import { useState, useRef, useEffect } from 'react';
import { Send, Square, Sparkles } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  onCancel: () => void;
}

export function ChatInput({ onSend, isLoading, onCancel }: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;
    onSend(input.trim());
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="border-t border-neutral-800/60 bg-neutral-950/80 backdrop-blur-xl px-5 py-4">
      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-end gap-3 bg-neutral-900/80 border border-neutral-800 rounded-2xl p-2 focus-within:border-neutral-600 focus-within:ring-1 focus-within:ring-neutral-600/50 transition-all duration-200">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe la landing page que quieres crear..."
              rows={1}
              className="flex-1 resize-none bg-transparent px-3 py-3 text-sm text-white placeholder:text-neutral-600 outline-none max-h-[200px]"
              disabled={isLoading}
            />
            
            {isLoading ? (
              <button
                type="button"
                onClick={onCancel}
                className="shrink-0 p-3 bg-neutral-800 text-neutral-400 rounded-xl hover:bg-neutral-700 transition"
              >
                <Square className="w-4 h-4 fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                className="shrink-0 p-3 bg-gradient-to-r from-violet-500 to-indigo-600 text-white rounded-xl hover:from-violet-400 hover:to-indigo-500 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-violet-500/20"
              >
                <Send className="w-4 h-4" />
              </button>
            )}
          </div>
          
          <p className="text-xs text-neutral-600 text-center mt-2 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3" />
            Presiona Enter para enviar, Shift + Enter para nueva línea
          </p>
        </form>
      </div>
    </div>
  );
}
