
"use client";

import Image from 'next/image';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <div className="animate-zoom-in-out">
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
