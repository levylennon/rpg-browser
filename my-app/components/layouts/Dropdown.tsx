'use client';

import React, { useEffect, useRef, useState } from 'react';

interface DropdownOption {
  label: string;
  icon?: string;
  onClick: () => void;
  variant?: 'default' | 'danger';
  disabled?: boolean;
}

interface DropdownProps {
  children: React.ReactNode;
  options: DropdownOption[];
  position?: 'left' | 'right' | 'top' | 'bottom';
}

export const Dropdown: React.FC<DropdownProps> = ({
  children,
  options,
  position = 'bottom',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const positionClasses = {
    bottom: 'top-full left-0 mt-1',
    top: 'bottom-full left-0 mb-1',
    right: 'top-0 left-full ml-1',
    left: 'top-0 right-full mr-1',
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)}>
        {children}
      </div>
      
      {isOpen && (
        <div
          className={`absolute ${positionClasses[position]} z-50 min-w-[180px] bg-gray-800 border border-lime-500 rounded-lg shadow-xl overflow-hidden`}
        >
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => {
                if (!option.disabled) {
                  option.onClick();
                  setIsOpen(false);
                }
              }}
              disabled={option.disabled}
              className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 transition-colors ${
                option.disabled
                  ? 'opacity-50 cursor-not-allowed'
                  : option.variant === 'danger'
                  ? 'text-red-400 hover:bg-red-900/20'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              {option.icon && <span>{option.icon}</span>}
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

