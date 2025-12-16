
"use client";

import Image from 'next/image';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background animate-fade-out animation-delay-1000">
      <div className="animate-zoom-in">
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
