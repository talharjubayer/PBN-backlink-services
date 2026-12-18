import { useState } from 'react';
import { Globe } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClassName?: string;
  darkFallback?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  darkFallback = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-xl border p-8 text-center ${
          darkFallback
            ? 'border-slate-700 bg-slate-800/80 text-slate-300'
            : 'border-slate-200 bg-slate-100 text-slate-600'
        } ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Globe className="mb-3 h-7 w-7 opacity-60" aria-hidden="true" />
        <p className="max-w-xs text-sm font-medium">{caption || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block w-full object-cover ${className}`}
    />
  );
}
