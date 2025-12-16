
"use client";

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from 'react';
import StaggeredCardGroup from './StaggeredCardGroup';

const services = [
  {
    id: 'service-neuro-physio',
    title: 'Neuro Physiotherapy',
    description:
      "Targeted therapy for neurological conditions to improve function and quality of life.",
    details: [
      'Stroke, spinal cord injury',
      'Brain tumor or injury',
      'Nerve injury',
      'Other genetic and degenerative condition',
    ],
  },
  {
    id: 'service-ortho-physio',
    title: 'Ortho Physiotherapy',
    description:
      'Specialized programs for musculoskeletal issues, including joint pain and post-fracture recovery.',
    details: [
        'Bone and joint pain',
        'Cartilage injury',
        'Ligaments and tendon injury',
        'Arthritis and musculoskeletal disease',
        'Orthopaedic trauma and post operative physiotherapy',
        'Joint replacement physiotherapy'
    ]
  },
  {
    id: 'service-womens-health',
    title: "Women's Health Physiotherapy",
    description:
      'Dedicated care for issues like pelvic pain, prenatal and postnatal recovery, and incontinence.',
    details: [
        'Incontinence treatment',
        'Pelvic floor assessment and treatment',
        'Pelvic organ prolapse and treatment',
        'Diastasis recti',
        'Antenatal and postnatal physiotherapy'
    ]
  },
  {
    id: 'service-pain-management',
    title: 'Pain Management Therapy',
    description:
      'Advanced techniques to alleviate chronic pain, reduce inflammation, and improve comfort and mobility.',
    details: [
        'Neck and back pain',
        'Tennis and golfers elbow',
        'Chronic strains and sprains',
        'Sciatic pain',
        'Hip impingement',
        'Spondylitis'
    ]
  },
  {
    id: 'service-pediatric-physio',
    title: 'Pediatric Physiotherapy',
    description:
      'Gentle and effective treatment for developmental delays, injuries, and congenital conditions in children.',
    details: [
        'Cerebral palsy',
        'Developmental delay',
        'Down syndrome',
        'Muscular dystrophy',
        'Walking and balancing issues',
        'Post fracture stiffness'
    ]
  },
];

type Service = (typeof services)[0];

export default function ServicesSection() {
  const whatsappLink =
    "https://wa.me/9955995544?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.%20I%20found%20you%20through%20the%20Speed%20Plus%20Physiotherapy%20website.";

  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Our Specialized Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We offer a comprehensive range of physiotherapy services tailored to
            your individual needs.
          </p>
        </div>

        <Dialog>
          <StaggeredCardGroup className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const image = PlaceHolderImages.find((p) => p.id === service.id);
              const imageFitClass = service.id.includes('physio') ? 'object-contain' : 'object-cover';
              return (
                 <DialogTrigger asChild key={service.id} onClick={() => setSelectedService(service)}>
                    <Card
                      className="flex flex-col overflow-hidden shadow-lg transition-transform hover:scale-105 hover:shadow-xl cursor-pointer"
                    >
                      {image && (
                        <div className="relative aspect-video w-full bg-gray-100">
                          <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            className={imageFitClass}
                            data-ai-hint={image.imageHint}
                            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle className="font-headline">
                          {service.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-grow flex-col">
                        <CardDescription className="flex-grow">{service.description}</CardDescription>
                      </CardContent>
                    </Card>
                 </DialogTrigger>
              );
            })}
          </StaggeredCardGroup>

          {selectedService && (
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">{selectedService.title}</DialogTitle>
                <DialogDescription>
                  {selectedService.description}
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {selectedService.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-primary mt-1 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </DialogContent>
          )}
        </Dialog>

        <div className="mt-12 text-center">
          <Button size="lg" asChild className="rounded-full">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Appointment
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
