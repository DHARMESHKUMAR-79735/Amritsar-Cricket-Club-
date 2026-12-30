import React, { useEffect } from 'react';
import { SHOP } from '../data/catalog';

interface IntroSplashProps {
  visible: boolean;
  onDismiss: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ visible, onDismiss }) => {
  useEffect(() => {
    if (!visible) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onDismiss();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [visible, onDismiss]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome greeting"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1110] px-6 text-center transition-opacity duration-500"
    >
      <div className="h-12 w-12 rounded-full border-2 border-[#E5B95C]/40 border-t-[#10B981] animate-spin" />
      <p className="mt-6 font-display text-3xl font-bold tracking-tight text-[#E5B95C] sm:text-4xl">
        Sat Sri Akal Ji
      </p>
      <p className="mt-2 text-sm text-[#9AA6A2]">
        Welcome to {SHOP.name}
      </p>
      <button
        type="button"
        onClick={onDismiss}
        className="mt-8 rounded-lg border border-[#2A3834] px-5 py-2 text-xs font-medium text-[#D6DBD8] transition-colors hover:border-[#10B981] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
      >
        Enter Store
      </button>
    </div>
  );
};
