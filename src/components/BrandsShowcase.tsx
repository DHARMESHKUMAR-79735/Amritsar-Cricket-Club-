import React from 'react';
import { STOCKED_BRANDS } from '../data/catalog';

interface BrandsShowcaseProps {
  onSelectBrand: (brandName: string) => void;
}

export const BrandsShowcase: React.FC<BrandsShowcaseProps> = ({ onSelectBrand }) => {
  return (
    <section aria-labelledby="brands-heading" className="border-y border-[var(--acc-border)] py-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="shrink-0">
          <h2 id="brands-heading" className="font-display text-xl font-bold text-[var(--acc-text)]">
            Available Brands
          </h2>
          <p className="mt-0.5 text-xs text-[var(--acc-muted)]">
            Tap any brand to filter equipment below
          </p>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:max-w-3xl lg:grid-cols-5">
          {STOCKED_BRANDS.map((brand) => (
            <button
              key={brand.name}
              type="button"
              onClick={() => onSelectBrand(brand.name)}
              className="group flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-xl border border-[var(--acc-border)] bg-[var(--acc-card)] px-3 py-3 text-center transition-colors hover:border-[var(--acc-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc-accent)]"
            >
              <span className="font-display text-lg font-bold tracking-wide text-[var(--acc-text)] transition-colors group-hover:text-[var(--acc-accent)]">
                {brand.name}
              </span>
              <span className="mt-0.5 text-[11px] text-[var(--acc-muted)]">{brand.note}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
