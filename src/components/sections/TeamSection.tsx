import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const teamMembers = [
  {
    id: 'therapist-emily-carter',
    name: 'Dr. Emily Carter',
    title: 'Lead Physiotherapist, DPT',
    bio: 'Specializing in sports medicine and post-operative rehab, Emily is passionate about helping athletes return to peak performance.',
  },
  {
    id: 'therapist-ben-adams',
    name: 'Dr. Ben Adams',
    title: 'Neurological Specialist, DPT',
    bio: 'Ben focuses on neurological conditions, using innovative techniques to improve patient mobility and functional independence.',
  },
  {
    id: 'therapist-sarah-chen',
    name: 'Dr. Sarah Chen',
    title: 'Geriatric & Orthopedic Expert, MScPT',
    bio: 'With a gentle approach, Sarah excels in helping seniors and orthopedic patients regain strength and confidence in their movement.',
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Meet Our Expert Team
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our certified physiotherapists are dedicated to your health and recovery.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => {
            const image = PlaceHolderImages.find((p) => p.id === member.id);
            return (
              <Card key={member.name} className="text-center shadow-lg">
                <CardContent className="flex flex-col items-center pt-8">
                  <Avatar className="h-32 w-32 border-4 border-primary/50">
                    {image && (
                      <AvatarImage
                        src={image.imageUrl}
                        alt={member.name}
                        data-ai-hint={image.imageHint}
                      />
                    )}
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <CardHeader className="p-4">
                    <CardTitle className="font-headline text-2xl">{member.name}</CardTitle>
                    <p className="text-sm font-medium text-primary">{member.title}</p>
                  </CardHeader>
                  <p className="text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
