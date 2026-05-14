import { useEffect, useRef } from 'react';
import { Menu, AlertCircle, X, Sparkles } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { Sidebar } from './Sidebar';
import { useState } from 'react';

export function ChatInterface() {
  const {
    conversations,
    activeConversation,
    isLoading,
    error,
    sendMessage,
    regenerateLastMessage,
    createNewConversation,
    selectConversation,
    deleteConversation,
    cancelRequest,
    clearError,
  } = useChat();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation.messages, error]);

  return (
    <div className="flex h-screen w-screen bg-neutral-950 overflow-hidden">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversation.id}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewConversation={createNewConversation}
        onSelectConversation={(id) => {
          selectConversation(id);
          setSidebarOpen(false);
        }}
        onDeleteConversation={deleteConversation}
      />

      <main className="flex-1 flex flex-col min-w-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
        {/* Header */}
        <header className="shrink-0 h-16 flex items-center px-5 border-b border-neutral-800/60 bg-neutral-950/80 backdrop-blur-xl">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden mr-3 p-2 rounded-xl hover:bg-neutral-800/80 transition"
          >
            <Menu className="w-5 h-5 text-neutral-400" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-semibold text-sm text-white">
                {activeConversation.title}
              </span>
              {isLoading && (
                <span className="flex items-center gap-1.5 text-xs text-neutral-500 ml-2">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  Generando...
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Messages */}
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto scrollbar-thin"
        >
          {/* Error banner */}
          {error && (
            <div className="px-5 py-3 bg-red-500/10 border-b border-red-500/20">
              <div className="max-w-3xl mx-auto flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-300">Error del backend</p>
                  <p className="text-sm text-red-400/80 mt-0.5">{error}</p>
                  <p className="text-xs text-red-400/60 mt-1">Se usó el modo demo local como respaldo.</p>
                </div>
                <button
                  onClick={clearError}
                  className="p-1 hover:bg-red-500/20 rounded-lg transition"
                >
                  <X className="w-4 h-4 text-red-400" />
                </button>
              </div>
            </div>
          )}

          {activeConversation.messages.length <= 1 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center px-4 max-w-xl">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-500/20 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-violet-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  ¿Qué vamos a construir hoy?
                </h3>
                <p className="text-neutral-400 mb-8 leading-relaxed">
                  Describe la landing page o sitio web que necesitas. La IA generará el código React con Tailwind CSS y lo renderizará en tiempo real.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Landing page SaaS',
                    'Página de precios',
                    'Portfolio personal',
                    'Formulario de contacto',
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => sendMessage(`Crea una ${suggestion.toLowerCase()}`)}
                      className="px-4 py-3 text-sm font-medium text-neutral-300 
                                 bg-neutral-900/60 border border-neutral-800 
                                 rounded-xl hover:bg-neutral-800 hover:border-neutral-700 
                                 transition-all duration-200 text-left"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {activeConversation.messages.map((message, index) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  onRegenerate={
                    message.role === 'assistant' && index === activeConversation.messages.length - 1 && !isLoading
                      ? regenerateLastMessage
                      : undefined
                  }
                />
              ))}

              {isLoading && (
                <div className="py-8 px-5">
                  <div className="max-w-3xl mx-auto flex gap-4">
                    <div className="shrink-0">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white animate-pulse" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input */}
        <ChatInput
          onSend={sendMessage}
          isLoading={isLoading}
          onCancel={cancelRequest}
        />
      </main>
    </div>
  );
}
