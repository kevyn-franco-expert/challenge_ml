import { useState, useCallback, useRef, useEffect } from 'react';
import type { Message, Conversation } from '../types';
import { getMockResponse } from '../lib/mockResponses';

const STORAGE_KEY = 'codechat-conversations';
const STORAGE_ACTIVE_KEY = 'codechat-active-conversation';

const generateId = () => Math.random().toString(36).substring(2, 15);

const createWelcomeMessage = (): Message => ({
  id: generateId(),
  role: 'assistant',
  content: '¡Hola! Soy tu asistente para crear landing pages. Describe qué tipo de página necesitas y generaré el código React con Tailwind CSS conectado al backend.\n\n**Ejemplos de prompts:**\n- "Landing page para un SaaS de analytics"\n- "Página de precios con 3 planes"\n- "Portfolio personal minimalista"\n- "Formulario de contacto elegante"',
  timestamp: new Date(),
});

const loadConversationsFromStorage = (): Conversation[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((c: any) => ({
        ...c,
        createdAt: new Date(c.createdAt),
        updatedAt: new Date(c.updatedAt),
        messages: c.messages.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp),
        })),
      }));
    }
  } catch {
    // ignore parse errors
  }
  return [
    {
      id: 'default',
      title: 'Nueva conversación',
      messages: [createWelcomeMessage()],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
};

const saveConversationsToStorage = (conversations: Conversation[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  } catch {
    // ignore storage errors (e.g. quota exceeded)
  }
};

const loadActiveConversationFromStorage = (): string => {
  try {
    return localStorage.getItem(STORAGE_ACTIVE_KEY) || 'default';
  } catch {
    return 'default';
  }
};

const saveActiveConversationToStorage = (id: string) => {
  try {
    localStorage.setItem(STORAGE_ACTIVE_KEY, id);
  } catch {
    // ignore
  }
};

export const useChat = () => {
  const [conversations, setConversations] = useState<Conversation[]>(loadConversationsFromStorage);
  const [activeConversationId, setActiveConversationId] = useState(loadActiveConversationFromStorage);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0];

  // Persist to localStorage on changes
  useEffect(() => {
    saveConversationsToStorage(conversations);
  }, [conversations]);

  useEffect(() => {
    saveActiveConversationToStorage(activeConversationId);
  }, [activeConversationId]);

  const sendMessage = useCallback(async (content: string, regenerate?: boolean) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setError(null);

    // If regenerating, remove the last assistant message
    setConversations(prev => prev.map(c => {
      if (c.id !== activeConversationId) return c;
      const msgs = regenerate
        ? c.messages.filter((m, idx) => !(m.role === 'assistant' && idx === c.messages.length - 1))
        : c.messages;
      return {
        ...c,
        messages: [...msgs, userMessage],
        updatedAt: new Date(),
      };
    }));

    setIsLoading(true);
    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch('/api/generate-ui', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: content,
          style: 'modern neutral',
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (!data.code) {
        throw new Error('La IA no devolvió código válido');
      }

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: `He generado el código para: "${data.prompt || content}". ${data.metadata ? `(Generado en ${data.metadata.generationTimeMs}ms via ${data.metadata.provider} - ${data.metadata.model})` : ''}`,
        timestamp: new Date(),
        code: data.code,
        preview: true,
      };

      setConversations(prev => prev.map(c =>
        c.id === activeConversationId
          ? { ...c, messages: [...c.messages, assistantMessage], updatedAt: new Date() }
          : c
      ));
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;

      const errorMsg = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMsg);

      // Fallback a mock para no dejar al usuario sin respuesta
      const demo = getMockResponse(content);

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: demo.message + `\n\n⚠️ *Error del backend: ${errorMsg}. Usando modo demo local.*`,
        timestamp: new Date(),
        code: demo.code,
        preview: true,
      };

      setConversations(prev => prev.map(c =>
        c.id === activeConversationId
          ? { ...c, messages: [...c.messages, assistantMessage], updatedAt: new Date() }
          : c
      ));
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [activeConversationId]);

  const regenerateLastMessage = useCallback(() => {
    const messages = activeConversation.messages;
    // Find last user message before the last assistant message
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'assistant') {
        for (let j = i - 1; j >= 0; j--) {
          if (messages[j].role === 'user') {
            sendMessage(messages[j].content, true);
            return;
          }
        }
        break;
      }
    }
  }, [activeConversation.messages, sendMessage]);

  const createNewConversation = useCallback(() => {
    const newConversation: Conversation = {
      id: generateId(),
      title: 'Nueva conversación',
      messages: [createWelcomeMessage()],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
    setError(null);
  }, []);

  const selectConversation = useCallback((id: string) => {
    setActiveConversationId(id);
    setError(null);
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations(prev => {
      const filtered = prev.filter(c => c.id !== id);
      if (filtered.length === 0) {
        const newConv: Conversation = {
          id: generateId(),
          title: 'Nueva conversación',
          messages: [createWelcomeMessage()],
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        setActiveConversationId(newConv.id);
        return [newConv];
      }
      if (activeConversationId === id) {
        setActiveConversationId(filtered[0].id);
      }
      return filtered;
    });
  }, [activeConversationId]);

  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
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
  };
};
