import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';

const services = [
  {
    id: 'service-sports-rehab',
    title: 'Sports Injury Rehab',
    description: 'Specialized programs to treat athletic injuries and enhance performance, helping you get back in the game safely.',
  },
  {
    id: 'service-post-op',
    title: 'Post-operative Care',
    description: 'Structured rehabilitation following surgery to restore movement, reduce pain, and ensure a smooth recovery.',
  },
  {
    id: 'service-neuro',
    title: 'Neurological Physio',
    description: 'Targeted therapy for conditions like stroke, MS, and Parkinson\'s to improve function and quality of life.',
  },
  {
    id: 'service-geriatric',
    title: 'Geriatric Physio',
    description: 'Gentle, effective care for seniors to improve mobility, balance, and independence for healthy aging.',
  },
];

export default function ServicesSection() {
  const whatsappLink = "https://wa.me/1234567890";
  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Our Specialized Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We offer a comprehensive range of physiotherapy services tailored to your individual needs.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const image = PlaceHolderImages.find((p) => p.id === service.id);
            return (
              <Card key={service.title} className="overflow-hidden shadow-lg transition-transform hover:scale-105 hover:shadow-xl">
                {image && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Button size="lg" asChild className="rounded-full">
             <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon className="mr-2 h-5 w-5" />
              Book via WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
