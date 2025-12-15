"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);
  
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
          <Image src="/logo.jpeg" alt="Speed Plus Physiotherapy" width={40} height={40} className="h-10 w-10" />
          <span className="text-xl font-bold font-headline text-foreground">
            Speed Plus Physiotherapy
          </span>
        </Link>

        <div className="flex-1 flex justify-center">
            <div className="hidden md:block">
            <Image src="/header-image.png" alt="Header Image" width={100} height={26} className="object-contain" />
            </div>
        </div>
        
        <div className="flex flex-shrink-0 items-center gap-4">
          <Button asChild className="hidden md:inline-flex rounded-full">
            <Link href="/book-appointment">
              Book Appointment
            </Link>
          </Button>
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 p-6">
                <Link href="/" className="flex items-center gap-2" onClick={closeMobileMenu}>
                  <Image src="/logo.jpeg" alt="Speed Plus Physiotherapy" width={40} height={40} className="h-10 w-10" />
                  <span className="text-xl font-bold font-headline">
                    Speed Plus Physiotherapy
                  </span>
                </Link>
                <div className="my-4">
                  <Image src="/header-image.png" alt="Header Image" width={120} height={32} className="mx-auto object-contain" />
                </div>
                <Button asChild size="lg" className="rounded-full">
                  <Link href="/book-appointment" onClick={closeMobileMenu}>
                    Book Appointment
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
