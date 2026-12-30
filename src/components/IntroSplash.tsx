import React, { useEffect } from 'react';
import { SHOP } from '../data/catalog';
import { CricketBallIcon } from './CricketBallIcon';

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
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1110] px-6 text-center"
    >
      <div className="relative flex flex-col items-center">
        <div className="animate-acc-ball-bounce">
          <div className="animate-acc-ball-spin rounded-full shadow-[0_18px_40px_rgba(185,28,28,0.28)]">
            <CricketBallIcon className="h-16 w-16 sm:h-20 sm:w-20" />
          </div>
        </div>
        <div
          className="mt-2 h-1.5 w-14 rounded-full bg-black/50 blur-[2px]"
          aria-hidden="true"
        />
      </div>

      <p
        className="animate-acc-fade-up mt-7 font-display text-3xl font-bold tracking-tight text-[#E5B95C] sm:text-5xl"
        style={{ animationDelay: '120ms' }}
      >
        Sat Sri Akal Ji
      </p>

      <p
        className="animate-acc-fade-up mt-2.5 text-sm font-medium text-[#D6DBD8] sm:text-base"
        style={{ animationDelay: '260ms' }}
      >
        Welcome to {SHOP.name}
      </p>

      <p
        className="animate-acc-fade-up mt-1 text-xs text-[#8A9894]"
        style={{ animationDelay: '360ms' }}
      >
        {SHOP.city} · {SHOP.hoursShort}
      </p>

      <div
        className="mt-7 h-1 w-44 overflow-hidden rounded-full bg-[#1B2623]"
        aria-hidden="true"
      >
        <div className="animate-acc-loader-sweep h-full w-full rounded-full bg-gradient-to-r from-[#10B981] to-[#E5B95C]" />
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className="mt-7 cursor-pointer rounded-lg border border-[#2A3834] px-5 py-2 text-xs font-semibold text-[#D6DBD8] transition-colors hover:border-[#10B981] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
      >
        Enter Store
      </button>
    </div>
  );
};
