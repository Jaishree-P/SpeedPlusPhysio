import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import Link from 'next/link';

const branches = [
  {
    name: 'Health City Main',
    address: '123 Wellness Ave, Health City, 12345',
    mapLink: '#',
  },
  {
    name: 'Downtown Clinic',
    address: '456 Fitness St, Metro Core, 12346',
    mapLink: '#',
  },
  {
    name: 'Suburb Wellness',
    address: '789 Recovery Rd, Pleasantville, 12347',
    mapLink: '#',
  },
   {
    name: 'Lakeside Rehab',
    address: '101 Lake View, Waterside, 12348',
    mapLink: '#',
  },
];

export default function BranchesSection() {
  return (
    <section id="branches" className="bg-secondary/50 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Our Branches
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Find a clinic near you. We are conveniently located in several areas to serve you better.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {branches.map((branch) => (
            <Card key={branch.name} className="flex flex-col text-center shadow-lg transition-transform hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex-grow">
                <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                   <MapPin className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline mt-4">{branch.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{branch.address}</p>
                 <Link href={branch.mapLink} className="text-primary font-semibold mt-4 inline-block hover:underline" prefetch={false}>
                  View on Map
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
