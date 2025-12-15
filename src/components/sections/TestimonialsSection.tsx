"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 'testimonial-john-d',
    name: 'John D.',
    story: "After my ACL surgery, I thought I'd never play soccer again. The team at Speed Plus got me back on the field stronger than ever. I'm incredibly grateful!",
  },
  {
    id: 'testimonial-jane-s',
    name: 'Jane S.',
    story: 'The neurological physio program here has been life-changing. I have regained so much mobility and confidence. The therapists are patient and truly experts.',
  },
  {
    id: 'testimonial-mike-r',
    name: 'Mike R.',
    story: 'As a senior, staying active is important. The geriatric physio team created a safe and effective plan for my arthritis. I feel years younger!',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Patient Success Stories
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear from those who have experienced the Speed Plus Physiotherapy difference.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="mx-auto mt-12 w-full max-w-4xl"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const image = PlaceHolderImages.find((p) => p.id === testimonial.id);
              return (
                <CarouselItem key={testimonial.name} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="flex h-full flex-col justify-between shadow-md">
                      <CardContent className="p-6">
                        <div className="flex text-accent mb-2">
                          {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                        </div>
                        <p className="text-muted-foreground italic">"{testimonial.story}"</p>
                      </CardContent>
                      <div className="flex items-center gap-4 border-t p-4 bg-secondary/50">
                        <Avatar className="h-12 w-12">
                          {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />}
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
