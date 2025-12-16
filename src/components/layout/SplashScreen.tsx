
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background animate-fade-out">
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
