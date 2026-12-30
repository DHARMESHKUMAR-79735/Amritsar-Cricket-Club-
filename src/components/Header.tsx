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
    <header
      style={{ backgroundColor: 'var(--acc-header-bg)' }}
      className="sticky top-0 z-30 border-b border-[var(--acc-border)] backdrop-blur-md transition-colors duration-300"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:gap-8 md:py-3.5 lg:px-8">
        <a
          href="#top"
          className="min-w-0 truncate font-display text-[15px] font-bold tracking-tight text-[var(--acc-text)] whitespace-nowrap sm:text-lg md:shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc-primary)]"
        >
          {SHOP.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[var(--acc-muted)] md:flex"
        >
          <a
            href="#top-picks"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--acc-text)]"
          >
            Top Picks
          </a>
          <a
            href="#catalog"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--acc-text)]"
          >
            Equipment
          </a>
          <a
            href="#gallery"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--acc-text)]"
          >
            Gallery
          </a>
          <a
            href="#reviews"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--acc-text)]"
          >
            Reviews
          </a>
          <button
            type="button"
            onClick={onToggleAdmin}
            aria-expanded={adminOpen}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[var(--acc-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc-accent)] ${
              adminOpen ? 'text-[var(--acc-accent)]' : 'text-[var(--acc-muted)]'
            }`}
          >
            {adminOpen ? 'Close Admin' : 'Admin'}
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <a
            href={SHOP.telHref}
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--acc-primary)] px-3 py-2 text-xs font-semibold text-[var(--acc-primary-ink)] whitespace-nowrap transition-opacity hover:opacity-90 sm:gap-2 sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc-primary)]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Call Store</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--acc-border-hover)] text-[var(--acc-text)] md:hidden"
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
          className="border-t border-[var(--acc-border)] bg-[var(--acc-card-alt)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {[
              { href: '#top-picks', label: 'Top Picks' },
              { href: '#catalog', label: 'Equipment' },
              { href: '#offers', label: 'Special Offers' },
              { href: '#about', label: 'About Club' },
              { href: '#gallery', label: 'Photo Gallery' },
              { href: '#reviews', label: 'Reviews' },
              { href: '#visit', label: 'Visit Shop' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[var(--acc-text)] hover:bg-[var(--acc-card)]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleAdminClick}
              className="flex min-h-11 items-center rounded-lg px-3 text-left text-sm font-medium text-[var(--acc-accent)] hover:bg-[var(--acc-card)]"
            >
              {adminOpen ? 'Close Admin' : 'Admin Dashboard'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
