import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function MediaImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle,
}: MediaImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#241812] via-[#3A271D] to-[#11100F] text-[#D9D0C3] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Coffee className="w-6 h-6 text-[#C5A77D] mb-3 opacity-80" strokeWidth={1.25} />
        <span className="font-serif italic text-lg text-[#F4F0E8]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#241812]/10 ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0 bg-[#D9D0C3]/25"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover transition-opacity duration-700 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
