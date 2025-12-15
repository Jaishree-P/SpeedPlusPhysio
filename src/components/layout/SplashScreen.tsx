
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function SplashScreen() {
  const [currentSplash, setCurrentSplash] = useState<'header' | 'logo'>('header');
  const [animationClass, setAnimationClass] = useState('animate-zoom-in');

  useEffect(() => {
    const timer = setTimeout(() => {
      // Start fade-out for the header image
      setAnimationClass('animate-fade-out');
      
      // After fade-out, switch to logo and fade-in
      const switchTimer = setTimeout(() => {
        setCurrentSplash('logo');
        setAnimationClass('animate-zoom-in');
      }, 500); // Corresponds to fade-out duration

      return () => clearTimeout(switchTimer);
    }, 1500); // Show header image for 1.5s

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <div className={cn("transition-opacity duration-500", animationClass)}>
        {currentSplash === 'header' ? (
          <Image 
            src="/header-image.png" 
            alt="Speed Plus Physiotherapy" 
            width={120} 
            height={31} 
            priority
          />
        ) : (
          <Image 
            src="/logo.jpeg" 
            alt="Speed Plus Physiotherapy Logo" 
            width={80} 
            height={80} 
            priority
            className="rounded-full"
          />
        )}
      </div>
    </div>
  );
}
