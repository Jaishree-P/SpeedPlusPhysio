
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Home, Info, Phone, MapPin } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';


export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const whatsappLink = "https://wa.me/9955995544?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.%20I%20found%20you%20through%20the%20Speed%20Plus%20Physiotherapy%20website.";
  const phoneNumber = "9955995544";
  const address = "2nd floor, 33/3, Hennur Main Rd, Kalyan Nagar, Bengaluru";
  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("2nd floor, 33/3, Hennur Main Rd, above Lenskart, opposite SBI Bank, HBR Layout 4th Block, Kalyan Nagar, Bengaluru, Karnataka 560043")}`;


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = (
    <>
      <Link href="/" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
        <Home className="h-4 w-4" />
        <span>Home</span>
      </Link>
      <Link href="#about-doctor" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
        <Info className="h-4 w-4" />
        <span>About Doctor</span>
      </Link>
      <a href={`tel:${phoneNumber}`} className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
        <Phone className="h-4 w-4" />
        <span>{phoneNumber}</span>
      </a>
    </>
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
      )}
    >
       <div className="bg-secondary/50">
        <div className="container mx-auto flex h-10 items-center justify-center px-4 md:px-6">
          <a href={googleMapsLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{address}</span>
          </a>
        </div>
      </div>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex flex-shrink-0 items-center gap-2" prefetch={false}>
           <Image src="/header-image.png" alt="Speed Plus Physiotherapy" width={100} height={26} className="object-contain" />
        </Link>
        
        <div className="hidden md:flex flex-grow items-center justify-center gap-8">
            {navLinks}
        </div>

        <div className="flex items-center gap-2">
            <Button asChild className="rounded-full hidden md:flex">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Book Appointment
                </a>
            </Button>
            <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open Menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right">
                <div className="flex flex-col gap-6 p-6">
                    <Link href="/" className="flex items-center gap-2 mb-4" prefetch={false}>
                        <Image src="/header-image.png" alt="Speed Plus Physiotherapy" width={100} height={26} className="object-contain" />
                    </Link>
                    <nav className="flex flex-col gap-4">
                        {navLinks}
                    </nav>
                    <Button asChild className="rounded-full mt-6">
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                        Book Appointment
                        </a>
                    </Button>
                </div>
                </SheetContent>
            </Sheet>
            </div>
        </div>

      </div>
    </header>
  );
}
