
"use client";

import Image from 'next/image';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <div className="animate-pulse">
        <Image 
          src="/logo.jpeg" 
          alt="Speed Plus Physiotherapy Logo" 
          width={120} 
          height={120} 
          priority
        />
      </div>
    </div>
  );
}
