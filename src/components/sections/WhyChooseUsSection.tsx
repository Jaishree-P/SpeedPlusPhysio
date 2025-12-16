import { Award, BrainCircuit, HeartHandshake } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import StaggeredCardGroup from './StaggeredCardGroup';

const features = [
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: 'Expert Care',
    description: 'Our certified physiotherapists use evidence-based practices to ensure the highest quality of care.',
  },
  {
    icon: <HeartHandshake className="h-10 w-10 text-primary" />,
    title: 'Personalized Plans',
    description: 'We create tailored treatment plans that address your specific needs and recovery goals.',
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Advanced Technology',
    description: 'We leverage modern equipment and techniques like High-Intensity Laser for faster, more effective results.',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Why Choose Speed Plus?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Experience the difference that dedicated, one-on-one physiotherapy makes.
          </p>
        </div>
        <StaggeredCardGroup className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center shadow-lg transition-transform hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </StaggeredCardGroup>
      </div>
    </section>
  );
}
