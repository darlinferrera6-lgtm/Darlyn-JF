import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'ORYTHA',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container-low via-light-surface-variant to-light-surface-container text-light-primary p-6 text-center ${className}`}
      >
        <svg
          className="w-10 h-10 text-gold-accent shrink-0"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.25" />
          <path
            d="M20 7C20 15 13 21 13 27C13 30.866 16.134 34 20 34C23.866 34 27 30.866 27 27C27 21 20 15 20 7Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M20 12V32M20 20C22.5 18 24.5 16.5 26 14M20 23C17.5 21 15.5 19.5 14 17"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </svg>
        <span className="font-headline text-sm tracking-widest uppercase text-light-primary">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
