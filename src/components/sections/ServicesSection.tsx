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

const services = [
  {
    id: 'service-neuro-physio',
    title: 'Neuro Physiotherapy',
    description: "Targeted therapy for neurological conditions like stroke, MS, and Parkinson's to improve function and quality of life.",
  },
  {
    id: 'service-ortho-physio',
    title: 'Ortho Physiotherapy',
    description: 'Specialized programs for musculoskeletal issues, including joint pain, back pain, and post-fracture recovery.',
  },
  {
    id: 'service-womens-health',
    title: "Women's Health Physiotherapy",
    description: 'Dedicated care for issues like pelvic pain, prenatal and postnatal recovery, and incontinence.',
  },
  {
    id: 'service-pain-management',
    title: 'Pain Management Therapy',
    description: 'Advanced techniques to alleviate chronic pain, reduce inflammation, and improve your overall comfort and mobility.',
  },
   {
    id: 'service-pediatric-physio',
    title: 'Pediatric Physiotherapy',
    description: 'Gentle and effective treatment for developmental delays, injuries, and congenital conditions in children.',
  },
];

export default function ServicesSection() {
  const whatsappLink = "https://wa.me/9955995544?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.%20I%20found%20you%20through%20the%20Speed%20Plus%20Physiotherapy%20website.";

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
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
             <a href={whatsappLink} target="_blank" rel="noopener noreferrer">Book Appointment</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
