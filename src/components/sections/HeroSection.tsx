import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MoveRight } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';

export default function HeroSection() {
  const whatsappLink = "https://wa.me/9955995544?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.%20I%20found%20you%20through%20the%20Speed%20Plus%20Physiotherapy%20website.";

  return (
    <section id="hero" className="relative h-[calc(100vh-5rem)] w-full overflow-hidden">
      {/* Blurred Background Image */}
      <Image
        src="/WhatsApp Image 2025-12-18 at 2.53.42 PM.jpeg"
        alt=""
        fill
        className="object-cover scale-110 blur-lg"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Centered Foreground Image */}
      <div className="relative z-10 h-full w-full flex items-center justify-center">
        <Image
          src="/WhatsApp Image 2025-12-18 at 2.53.42 PM.jpeg"
          alt="Physiotherapist working with a patient"
          fill
          className="object-contain"
          priority
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="relative z-20 flex h-full items-end justify-center text-center text-white">
        <div className="container mx-auto px-4 pb-20 md:px-6">
          <h1 className="mb-4 font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
            Rediscover Movement, Reclaim Your Life
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90 md:text-xl">
            Hands-on therapy for a hands-on life. Your path to recovery starts here.
          </p>
          <div className="flex justify-center items-center gap-4">
            <Button size="lg" asChild className="rounded-full text-lg">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Book Appointment
              </a>
            </Button>
            <Button size="icon" asChild className="rounded-full bg-[#25D366] hover:bg-[#1DA851] text-white">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon className="h-6 w-6" />
                <span className="sr-only">Book on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
