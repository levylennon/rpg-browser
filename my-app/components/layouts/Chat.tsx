'use client';

import React, { useState } from 'react';
import { Button } from '@/components/layouts/Button';

interface ChatProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Chat: React.FC<ChatProps> = ({ isOpen, onClose }) => {
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-0 mt-2 w-80 bg-gray-800 border-2 border-lime-400 rounded-lg shadow-xl z-50">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lime-400 font-semibold">Chat</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-lime-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Chat messages area */}
        <div className="bg-gray-900 rounded-lg p-3 h-64 mb-3 overflow-y-auto">
          <div className="text-sm text-gray-400 text-center py-8">
            Nenhuma mensagem ainda
          </div>
        </div>

        {/* Input area */}
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Digite sua mensagem..."
            className="flex-1 px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-lime-400"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && message.trim()) {
                // TODO: Implementar envio de mensagem
                setMessage('');
              }
            }}
          />
          <Button
            onClick={() => {
              if (message.trim()) {
                // TODO: Implementar envio de mensagem
                setMessage('');
              }
            }}
            size="sm"
            className="bg-lime-500 hover:bg-lime-600"
          >
            Enviar
          </Button>
        </div>
      </div>
    </div>
  );
};

