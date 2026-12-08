import { useState, useEffect } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
}: ResilientImageProps) {
  const [retryCount, setRetryCount] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setRetryCount(0);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (retryCount < 2) {
      window.setTimeout(() => {
        setRetryCount((prev) => prev + 1);
      }, 450 * (retryCount + 1));
    } else {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-asher-navy-deep via-asher-navy to-asher-card text-slate-300 px-6 py-8 text-center ${className}`}
      >
        <Building2 className="h-8 w-8 text-asher-gold/80 mb-3" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium tracking-tight text-slate-200 max-w-[26ch]">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  const resolvedSrc = retryCount > 0 ? `${src}?r=${retryCount}` : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={handleError}
      className={className}
    />
  );
}
