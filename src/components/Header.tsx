import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SHOP } from '../data/catalog';

interface HeaderProps {
  adminOpen: boolean;
  onToggleAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ adminOpen, onToggleAdmin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAdminClick = () => {
    setMobileMenuOpen(false);
    onToggleAdmin();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#1E2926] bg-[#0B1110]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:gap-8 md:py-3.5 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="min-w-0 truncate font-display text-[15px] font-bold tracking-tight text-[#F4F2EC] whitespace-nowrap sm:text-lg md:shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
        >
          {SHOP.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#B8C2BE] md:flex"
        >
          <a
            href="#top-picks"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F2EC]"
          >
            Top Picks
          </a>
          <a
            href="#catalog"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F2EC]"
          >
            Equipment
          </a>
          <a
            href="#gallery"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F2EC]"
          >
            Gallery
          </a>
          <a
            href="#reviews"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F2EC]"
          >
            Reviews
          </a>
          <button
            type="button"
            onClick={onToggleAdmin}
            aria-expanded={adminOpen}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#E5B95C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B95C] ${
              adminOpen ? 'text-[#E5B95C]' : 'text-[#B8C2BE]'
            }`}
          >
            {adminOpen ? 'Close Admin' : 'Admin'}
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <a
            href={SHOP.telHref}
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#10B981] px-3 py-2 text-xs font-semibold text-[#061A14] whitespace-nowrap transition-colors hover:bg-[#34D399] sm:gap-2 sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Call Store</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#24322E] text-[#D6DBD8] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#1E2926] bg-[#0F1615] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#top-picks"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#D6DBD8] hover:bg-[#16201E]"
            >
              Top Picks
            </a>
            <a
              href="#catalog"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#D6DBD8] hover:bg-[#16201E]"
            >
              Equipment
            </a>
            <a
              href="#offers"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#D6DBD8] hover:bg-[#16201E]"
            >
              Special Offers
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#D6DBD8] hover:bg-[#16201E]"
            >
              About Club
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#D6DBD8] hover:bg-[#16201E]"
            >
              Photo Gallery
            </a>
            <a
              href="#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#D6DBD8] hover:bg-[#16201E]"
            >
              Reviews
            </a>
            <a
              href="#visit"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#D6DBD8] hover:bg-[#16201E]"
            >
              Visit Shop
            </a>
            <button
              type="button"
              onClick={handleAdminClick}
              className="flex min-h-11 items-center rounded-lg px-3 text-left text-sm font-medium text-[#E5B95C] hover:bg-[#16201E]"
            >
              {adminOpen ? 'Close Admin' : 'Admin Dashboard'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
