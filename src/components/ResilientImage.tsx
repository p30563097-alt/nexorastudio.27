import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  label?: string;
  loading?: 'lazy' | 'eager';
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  label,
  loading = 'lazy',
  referrerPolicy = 'no-referrer',
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-midnight-black flex items-center justify-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-80"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, rgba(174,184,194,0.22) 0%, rgba(67,138,134,0.16) 35%, rgba(28,41,42,0.45) 65%, #08090B 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="relative w-3/4 h-3/4 border border-outline-variant/80 flex items-center justify-center"
        >
          <div className="w-2/3 h-2/3 border border-titanium/60 flex items-center justify-center">
            <div className="w-1/2 h-1/2 border border-primary/40" />
          </div>
        </div>
        {label && (
          <span className="absolute bottom-4 left-4 font-label text-[11px] tracking-[1.6px] text-ice-silver uppercase">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy={referrerPolicy}
      onError={handleError}
      className={className}
    />
  );
}
