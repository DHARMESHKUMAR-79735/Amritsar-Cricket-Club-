import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SHOP } from '../data/catalog';
import { buildWhatsAppLink } from '../utils/store';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={buildWhatsAppLink(
        `Hello ${SHOP.name}, I would like to inquire.`
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Amritsar Cricket Club on WhatsApp"
      className="fixed bottom-4 left-4 z-30 inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] text-[#052E16] shadow-lg shadow-[#25D366]/25 transition-transform duration-200 ease-out hover:scale-105 hover:bg-[#32E275] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399] sm:bottom-5 sm:left-5 sm:h-12 sm:w-auto sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden text-sm font-bold whitespace-nowrap sm:inline">WhatsApp</span>
    </a>
  );
};
