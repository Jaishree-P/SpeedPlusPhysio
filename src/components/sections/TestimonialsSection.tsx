import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 'testimonial-john-d',
    name: 'John D.',
    role: 'Marathon Runner',
    quote: "Dr. Anil's expertise in sports rehab got me back on track for my marathon. The personalized care and advanced techniques made all the difference. Highly recommended!",
  },
  {
    id: 'testimonial-jane-s',
    name: 'Jane S.',
    role: 'Post-Surgery Patient',
    quote: "After my knee surgery, the post-operative care I received was exceptional. The team was patient, knowledgeable, and genuinely cared about my recovery progress.",
  },
  {
    id: 'testimonial-mike-r',
    name: 'Mike R.',
    role: 'Active Senior',
    quote: "The geriatric physio program has been life-changing. I've regained so much mobility and confidence. It's wonderful to stay active and independent.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-secondary/50 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            What Our Patients Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real stories from people we've helped on their journey to recovery.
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
              const image = PlaceHolderImages.find(p => p.id === testimonial.id);
              return (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-4">
                    <Card className="h-full">
                      <CardContent className="flex h-full flex-col items-center justify-center p-6 text-center">
                        <p className="flex-grow text-muted-foreground italic">
                          "{testimonial.quote}"
                        </p>
                        <div className="mt-6 flex items-center gap-4">
                          {image && (
                             <Avatar className="h-14 w-14 border-2 border-primary">
                              <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />
                              <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                          )}
                          <div>
                            <p className="font-semibold text-foreground">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          </div>
                        </div>
                      </CardContent>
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
