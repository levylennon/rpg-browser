'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCharacter } from '@/hooks/useCharacter';
import { Chat } from './Chat';

const navigationItems = [
  { href: '/', label: 'Dashboard', icon: '🏠' },
  { href: '/inventory', label: 'Inventário', icon: '🎒' },
  { href: '/equipment', label: 'Equipamentos', icon: '⚔️' },
  { href: '/professions', label: 'Profissões', icon: '🔨' },
  { href: '/craft', label: 'Craft', icon: '⚒️' },
  { href: '/combat', label: 'Combate', icon: '⚔️' },
  { href: '/market', label: 'Mercado', icon: '🛒' },
  { href: '/tools', label: 'Tools (ADM)', icon: '🛠️' },
];

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  const { character } = useCharacter();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMenuExpanded, setIsMenuExpanded] = useState(false);

  return (
    <nav className="bg-gray-800 border-b-2 border-lime-500 relative">
      <div className="max-w-full mx-auto px-2 sm:px-4">
        <div className="flex items-center justify-between h-14">
          {/* Left Section - Chat and Emoticons */}
          <div className="flex items-center gap-2">
            {/* Chat Button */}
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="w-10 h-10 bg-lime-500 hover:bg-lime-600 rounded-lg flex items-center justify-center transition-colors relative"
              title="Chat"
            >
              <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>

             {/* Health (Heart) */}
             <div className="flex items-center gap-2 bg-gray-700 rounded-lg px-3 py-1.5">
              <div className="relative">
                <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-white">{character.health}</span>
                </div>
              </div>
              <div className="text-white font-semibold text-sm">
                {character.health} / {character.maxHealth}
              </div>
              
            </div>

          </div>


          {/* Right Section - Menu Icons */}
          <div className="flex items-center gap-2">
            {/* Menu Icons */}
            <div className={`hidden md:flex items-center gap-2 ${isMenuExpanded ? 'flex' : ''}`}>
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`w-10 h-10 rounded-sm flex items-center justify-center transition-all ${
                      isActive
                        ? 'bg-lime-500 text-gray-900'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                    title={item.label}
                  >
                    <span className="text-lg">{item.icon}</span>
                  </Link>
                );
              })}
            </div>

            {/* Expand/Collapse Button for Small Screens */}
            <button
              onClick={() => setIsMenuExpanded(!isMenuExpanded)}
              className="md:hidden w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors"
              title="Menu"
            >
              <svg
                className={`w-5 h-5 text-lime-400 transition-transform ${isMenuExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Expanded Menu for Small Screens */}
        {isMenuExpanded && (
          <div className="md:hidden border-t border-gray-700 py-2">
            <div className="flex flex-wrap gap-2 px-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuExpanded(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-lime-500 text-gray-900'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Chat Component */}
      <Chat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </nav>
  );
};

