
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MoveRight } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';

export default function HeroSection() {
  const whatsappLink = "https://wa.me/9955995544?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.%20I%20found%20you%20through%20the%20Speed%20Plus%20Physiotherapy%20website.";

  return (
    <section id="hero" className="relative w-full h-[85vh] bg-background text-white">
      <Image
        src="/home-bg(2).jpeg"
        alt="Physiotherapist working with a patient"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative h-full flex flex-col items-center justify-center text-center container mx-auto px-4 md:px-6">
        <h1 className="mb-4 font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Rediscover Movement, Reclaim Your Life
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg md:text-xl text-gray-200">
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
    </section>
  );
}
