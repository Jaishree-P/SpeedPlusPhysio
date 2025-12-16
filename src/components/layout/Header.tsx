
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const whatsappLink = "https://wa.me/9955995544?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.%20I%20found%20you%20through%20the%20Speed%20Plus%20Physiotherapy%20website.";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex flex-shrink-0 items-center gap-2" prefetch={false}>
           <Image src="/header-image.png" alt="Speed Plus Physiotherapy" width={100} height={26} className="object-contain" />
        </Link>

        <div className="flex-1 flex justify-center">
            <div className="hidden md:block">
            </div>
        </div>
        
        <div className="flex flex-shrink-0 items-center gap-4">
          <Button asChild className="rounded-full">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Book Appointment
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
