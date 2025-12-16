
"use client";

import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export default function SplashScreen({ onAnimationEnd }: { onAnimationEnd: () => void }) {
  const [isVanishing, setIsVanishing] = useState(false);

  useEffect(() => {
    const vanishTimer = setTimeout(() => {
      setIsVanishing(true);
    }, 1000); // Start vanishing before the splash screen is removed

    const endTimer = setTimeout(() => {
      onAnimationEnd();
    }, 1500); // Animation duration + vanish delay

    return () => {
      clearTimeout(vanishTimer);
      clearTimeout(endTimer);
    };
  }, [onAnimationEnd]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500",
        isVanishing ? 'opacity-0' : 'opacity-100'
      )}
    >
      <div className="animate-zoom-in-out flex items-center justify-center">
        <Image
          src="/header-image.png"
          alt="Speed Plus Physiotherapy"
          width={120}
          height={31}
          priority
        />
      </div>
    </div>
  );
}
