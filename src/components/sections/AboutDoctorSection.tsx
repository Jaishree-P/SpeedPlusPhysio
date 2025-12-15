import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, CheckCircle2, Award, Stethoscope } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const doctor = {
  id: 'dr-anil-kumar',
  name: 'Dr. Anil Kumar',
  title: 'Lead Physiotherapist, BPT, MPT (Ortho)',
  bio: 'Dr. Anil Kumar is a highly experienced and dedicated physiotherapist with over 20 years of practice. He specializes in orthopedic and sports-related injuries, utilizing advanced therapeutic techniques to promote rapid recovery and long-term health. His patient-centered approach ensures that each individual receives personalized care tailored to their unique needs and goals. He is passionate about helping patients regain their mobility and live pain-free lives.',
  specialties: [
    'Spine and Joint Mobilization',
    'High-Intensity Laser Therapy',
    'Sports Injury Rehabilitation',
    'Post-operative Care',
  ],
  qualifications: [
    'Bachelor of Physiotherapy (BPT)',
    'Master of Physiotherapy in Orthopedics (MPT)',
  ],
  certifications: [
    'Certified Kinesio Taping Practitioner',
    'Certified in Dry Needling',
    'Advanced Manual Therapy Techniques',
  ]
};

const InfoCard = ({ title, items, icon: Icon }: { title: string; items: string[]; icon: React.ElementType }) => (
  <div className="rounded-lg border bg-card text-card-foreground p-6">
    <div className="flex items-center gap-4 mb-4">
      <div className="bg-primary/10 p-3 rounded-full">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="font-headline text-xl font-semibold text-foreground">
        {title}
      </h3>
    </div>
    <ul className="space-y-2 text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <CheckCircle2 className="h-4 w-4 text-accent mt-1 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);


export default function AboutDoctorSection() {
  const image = PlaceHolderImages.find((p) => p.id === doctor.id);

  return (
    <section id="about-doctor" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          <div className="lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left lg:sticky lg:top-24">
             <Avatar className="h-48 w-48 border-4 border-primary/50 mb-4 shadow-lg">
              {image && (
                <AvatarImage
                  src={image.imageUrl}
                  alt={doctor.name}
                  data-ai-hint={image.imageHint}
                />
              )}
              <AvatarFallback>{doctor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <h2 className="font-headline text-4xl font-bold">{doctor.name}</h2>
            <p className="text-primary font-medium text-lg">{doctor.title}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {doctor.bio}
            </p>
          </div>
          
          <div className="lg:col-span-2 space-y-8">
            <InfoCard title="Specialties" items={doctor.specialties} icon={Stethoscope} />
            <InfoCard title="Qualifications" items={doctor.qualifications} icon={GraduationCap} />
            <InfoCard title="Certifications" items={doctor.certifications} icon={Award} />
          </div>

        </div>
      </div>
    </section>
  );
}
