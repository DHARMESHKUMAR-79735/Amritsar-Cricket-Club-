import React from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import { GALLERY_PHOTOS, SHOP } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const InstagramSection: React.FC = () => {
  return (
    <section
      id="instagram"
      aria-labelledby="instagram-heading"
      className="rounded-2xl border border-[#22302C] bg-[#111917] p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#1E2926] pb-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="instagram-heading"
            className="font-display text-2xl font-bold text-[#F4F2EC] sm:text-3xl"
          >
            On Instagram
          </h2>
          <p className="mt-1 text-sm text-[#9AA6A2]">
            Daily stock arrivals, bat knocking reels &amp; match gear from{' '}
            <span className="font-medium text-[#E5B95C]">{SHOP.instagramHandle}</span>
          </p>
        </div>

        <a
          href={SHOP.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E5B95C]/50 px-4 py-2 text-xs font-semibold text-[#E5B95C] transition-colors hover:bg-[#E5B95C] hover:text-[#14120B]"
        >
          <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Follow {SHOP.instagramHandle}</span>
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {GALLERY_PHOTOS.map((post) => (
          <a
            key={post.id}
            href={SHOP.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${post.title} on Instagram`}
            className="group relative aspect-square overflow-hidden rounded-xl border border-[#22302C] bg-[#0B1110]"
          >
            <SafeImage
              src={post.src}
              alt={post.title}
              className="transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#0B1110]/0 opacity-0 transition-all duration-300 group-hover:bg-[#0B1110]/55 group-hover:opacity-100">
              <ExternalLink className="h-5 w-5 text-[#F4F2EC]" aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
