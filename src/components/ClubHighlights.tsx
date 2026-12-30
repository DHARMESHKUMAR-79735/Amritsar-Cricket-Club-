import React from 'react';
import { Award, Handshake, Tag } from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'Top Quality Bats',
    description:
      'Match-ready, power-packed cricket bats and full equipment tested for performance.',
    icon: Award,
  },
  {
    title: 'Genuine Prices',
    description:
      'Honest and best-in-market rates on all cricket bats and gear with zero compromise.',
    icon: Tag,
  },
  {
    title: 'Best Service',
    description:
      'Friendly guidance and trusted customer support to help you pick the right gear.',
    icon: Handshake,
  },
] as const;

export const ClubHighlights: React.FC = () => {
  return (
    <section id="why-choose-us" aria-labelledby="why-choose-heading">
      <div className="mb-6 border-b border-[#1E2926] pb-4">
        <h2
          id="why-choose-heading"
          className="font-display text-2xl font-bold text-[#F4F2EC] sm:text-3xl"
        >
          Why Choose <span className="text-[#34D399]">Us</span>
        </h2>
        <p className="mt-1 text-sm text-[#9AA6A2]">
          Premium cricket bats, authentic sports equipment, and genuine prices trusted across Amritsar.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {HIGHLIGHTS.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="rounded-xl border border-[#22302C] bg-[#131C1A] p-6"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1A2623] text-[#E5B95C]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-[#F4F2EC]">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A9B4B0]">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
