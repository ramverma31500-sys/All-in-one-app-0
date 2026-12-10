import React from 'react';
import { Music } from 'lucide-react';

interface ArtworkThumbProps {
  src?: string;
  title: string;
  sizeClass?: string;
  iconSizeClass?: string;
  roundedClass?: string;
}

export const ArtworkThumb: React.FC<ArtworkThumbProps> = ({
  src,
  title,
  sizeClass = 'h-12 w-12',
  iconSizeClass = 'h-5 w-5',
  roundedClass = 'rounded-2xl',
}) => {
  if (src) {
    return (
      <img
        src={src}
        alt={`${title} artwork`}
        referrerPolicy="no-referrer"
        className={`${sizeClass} ${roundedClass} object-cover shrink-0 shadow-sm bg-[#EFECE6] dark:bg-[#1E221D]`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} ${roundedClass} shrink-0 flex items-center justify-center bg-gradient-to-br from-accent-300 via-accent-500 to-accent-700 text-[#111311] shadow-sm`}
      aria-hidden="true"
    >
      <Music className={iconSizeClass} />
    </div>
  );
};
