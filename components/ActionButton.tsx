
import React from 'react';

interface ActionButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
  title?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ onClick, children, disabled = false, className = '', title }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`flex items-center justify-center gap-2 px-4 py-2 bg-stone-700 text-amber-50 rounded-md shadow-md hover:bg-stone-800 transition-colors duration-200 disabled:bg-stone-400 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
};

export default ActionButton;
