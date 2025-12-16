import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MoveRight } from 'lucide-react';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const whatsappLink = "https://wa.me/9955995544?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.%20I%20found%20you%20through%20the%20Speed%20Plus%20Physiotherapy%20website.";

  return (
    <section id="hero" className="relative h-[calc(100vh-5rem)] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="relative z-10 flex h-full items-end justify-center text-center text-white">
        <div className="container mx-auto px-4 pb-20 md:px-6">
          <h1 className="mb-4 font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
            Rediscover Movement, Reclaim Your Life
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90 md:text-xl">
            Hands-on therapy for a hands-on life. Your path to recovery starts here.
          </p>
          <Button size="lg" asChild className="rounded-full text-lg">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Book Appointment
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
