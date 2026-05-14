import { Plus, MessageSquare, Trash2, X, Sparkles } from 'lucide-react';
import type { Conversation } from '../types';

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string;
  isOpen: boolean;
  onClose: () => void;
  onNewConversation: () => void;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
}

export function Sidebar({
  conversations,
  activeConversationId,
  isOpen,
  onClose,
  onNewConversation,
  onSelectConversation,
  onDeleteConversation,
}: SidebarProps) {
  return (
    <>
      {/* Overlay móvil */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-72 bg-neutral-950 border-r border-neutral-800/60
        flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="p-4 border-b border-neutral-800/60">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white text-sm tracking-tight">CodeChat</span>
            </div>
            <button 
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg hover:bg-neutral-800 transition"
            >
              <X className="w-5 h-5 text-neutral-500" />
            </button>
          </div>
          
          <button
            onClick={onNewConversation}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 
                       bg-gradient-to-r from-violet-500/10 to-indigo-500/10
                       border border-violet-500/20
                       rounded-xl text-sm font-medium text-violet-300
                       hover:from-violet-500/20 hover:to-indigo-500/20 hover:border-violet-500/30
                       transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            Nueva conversación
          </button>
        </div>

        {/* Conversations list */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin">
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`
                group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer
                transition-all duration-200
                ${activeConversationId === conversation.id 
                  ? 'bg-neutral-800/80 border border-neutral-700/50' 
                  : 'hover:bg-neutral-900 border border-transparent'}
              `}
              onClick={() => onSelectConversation(conversation.id)}
            >
              <MessageSquare className="w-4 h-4 text-neutral-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-300 truncate">
                  {conversation.title}
                </p>
                <p className="text-xs text-neutral-600 truncate">
                  {conversation.messages.length} mensajes
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteConversation(conversation.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition text-neutral-600"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-800/60">
          <p className="text-xs text-neutral-700 text-center">
            CodeChat v1.0 · AI UI Generator
          </p>
        </div>
      </aside>
    </>
  );
}
