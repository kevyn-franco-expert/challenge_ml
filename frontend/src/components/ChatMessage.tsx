import { User, Bot, AlertCircle } from 'lucide-react';
import type { Message } from '../types';
import { CodePreview } from './CodePreview';

interface ChatMessageProps {
  message: Message;
  onRegenerate?: () => void;
}

export function ChatMessage({ message, onRegenerate }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const isError = message.content.includes('Error') || message.content.includes('⚠️');

  return (
    <div className="py-6 px-5">
      <div className="max-w-3xl mx-auto flex gap-4">
        {/* Avatar */}
        <div className="shrink-0 mt-1">
          <div className={`
            w-8 h-8 rounded-xl flex items-center justify-center
            ${isUser
              ? 'bg-neutral-800 border border-neutral-700'
              : isError
                ? 'bg-red-500/20 border border-red-500/30'
                : 'bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/20'}
          `}>
            {isUser ? (
              <User className="w-4 h-4 text-neutral-400" />
            ) : isError ? (
              <AlertCircle className="w-4 h-4 text-red-400" />
            ) : (
              <Bot className="w-4 h-4 text-white" />
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-sm font-semibold ${isError ? 'text-red-400' : 'text-white'}`}>
              {isUser ? 'Tú' : isError ? 'Error' : 'Asistente'}
            </span>
            <span className="text-xs text-neutral-600">
              {message.timestamp.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div className={`text-sm leading-relaxed whitespace-pre-wrap ${isError ? 'text-red-400/90' : 'text-neutral-300'}`}>
            {message.content}
          </div>

          {message.code && (
            <CodePreview
              code={message.code}
              messageId={message.id}
              onRegenerate={!isUser ? onRegenerate : undefined}
            />
          )}
        </div>
      </div>
    </div>
  );
}
