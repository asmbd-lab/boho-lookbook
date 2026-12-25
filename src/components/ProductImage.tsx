import { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  skuCode?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  vignette?: 'none' | 'subtle' | 'editorial';
}

export function ProductImage({
  src,
  alt,
  skuCode,
  className = '',
  imgClassName = '',
  eager = false,
  vignette = 'subtle',
}: ProductImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#161513] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-all duration-700 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#181512] p-6 text-center">
          <div className="mb-3 h-10 w-10 rounded-full border border-[#D8C3A5]/25 flex items-center justify-center">
            <span className="font-serif text-lg text-[#D8C3A5]/70">B</span>
          </div>
          <p className="font-serif text-base italic text-[#D8C3A5]/80">{alt}</p>
          {skuCode && (
            <span className="mt-1 font-sans text-[10px] uppercase tracking-[0.22em] text-[#9E988E]">
              {skuCode}
            </span>
          )}
        </div>
      )}

      {/* Subtle loading shimmer frame */}
      {!loaded && !failed && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#161513] via-[#1E1B18] to-[#161513] animate-pulse"
          aria-hidden="true"
        />
      )}

      {vignette === 'subtle' && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F11]/45 via-transparent to-transparent"
          aria-hidden="true"
        />
      )}
      {vignette === 'editorial' && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F11]/85 via-[#0F0F11]/25 to-[#0F0F11]/45"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
