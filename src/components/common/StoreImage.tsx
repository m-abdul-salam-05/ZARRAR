import { useState } from 'react';
import { Package } from 'lucide-react';
import type { ImageCrop } from '../../data/products';
import { cn } from '../../utils/format';

interface StoreImageProps {
  image: ImageCrop;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  hoverZoom?: boolean;
}

export function StoreImage({
  image,
  alt,
  className,
  imgClassName,
  loading = 'lazy',
  hoverZoom = false,
}: StoreImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-[#EFECE6] text-[#706A61] p-6 text-center',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Package className="w-6 h-6 stroke-[1.25] opacity-60" />
        <span className="text-xs tracking-wide">{alt}</span>
      </div>
    );
  }

  const baseScale = image.scale ?? 1;

  return (
    <div className={cn('relative overflow-hidden bg-[#EFECE6]', className)}>
      <img
        src={image.src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{
          objectPosition: image.objectPosition ?? '50% 50%',
          transformOrigin: image.origin ?? '50% 50%',
          transform: baseScale !== 1 ? `scale(${baseScale})` : undefined,
        }}
        className={cn(
          'w-full h-full object-cover transition-transform duration-500 ease-out',
          hoverZoom && baseScale === 1 && 'group-hover:scale-[1.035]',
          image.filterClass,
          imgClassName
        )}
      />
    </div>
  );
}
