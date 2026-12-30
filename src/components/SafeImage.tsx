import React, { useState } from 'react';
import { Shield } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  scale?: number;
  loading?: 'eager' | 'lazy';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  scale = 1,
  loading = 'eager',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#16221F] via-[#101816] to-[#0B1110] p-4 text-center ${className}`}
      >
        <Shield className="h-7 w-7 text-[#E5B95C]/60" aria-hidden="true" />
        <span className="mt-2 line-clamp-2 text-xs font-medium text-[#9AA6A2]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{
        objectPosition,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
      }}
      className={`h-full w-full object-cover transition-transform duration-700 ease-out ${className}`}
    />
  );
};
