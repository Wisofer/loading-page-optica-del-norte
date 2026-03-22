import Image from 'next/image';
import { LOGO_ALT, LOGO_SRC } from '@/lib/business';
import { cn } from '@/lib/utils';

type BrandLogoProps = {
  variant?: 'header' | 'footer';
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant = 'header',
  className,
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src={LOGO_SRC}
      alt={LOGO_ALT}
      width={variant === 'footer' ? 420 : 400}
      height={variant === 'footer' ? 160 : 150}
      priority={priority}
      className={cn(
        'w-auto object-contain object-left',
        variant === 'header' &&
          'h-11 max-h-12 sm:h-[3.25rem] sm:max-h-14 md:h-14 md:max-h-[3.75rem] max-w-[min(100%,260px)] sm:max-w-[300px] md:max-w-[340px]',
        variant === 'footer' &&
          'h-[5.25rem] sm:h-24 md:h-[6.5rem] max-w-[min(100%,360px)] sm:max-w-[400px]',
        className,
      )}
    />
  );
}
