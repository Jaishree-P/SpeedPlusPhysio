
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function SplashScreen() {
  const [animationClass, setAnimationClass] = useState('animate-zoom-in');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <div className={cn("transition-opacity duration-500", animationClass)}>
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
