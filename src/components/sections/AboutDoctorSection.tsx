import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { GraduationCap, CheckCircle2, Award, Stethoscope } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const doctor = {
  id: 'dr-anil-kumar',
  name: 'Dr. Anil Kumar',
  title: 'Lead Physiotherapist, BPT, MPT (Ortho)',
  bio: 'With 20+ years of experience, Dr. Anil Kumar specializes in orthopedic and sports injuries, using a patient-centered approach for rapid recovery and long-term health.',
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
    'Advanced Manual Therapy',
  ]
};

const InfoCard = ({ title, items, icon: Icon }: { title: string; items: string[]; icon: React.ElementType }) => (
  <div className="rounded-lg border bg-card text-card-foreground p-4 h-full">
    <div className="flex items-center gap-3 mb-3">
      <div className="bg-primary/10 p-2 rounded-full">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h3 className="font-headline text-lg font-semibold text-foreground">
        {title}
      </h3>
    </div>
    <ul className="space-y-1.5 text-sm text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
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
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          <div className="lg:w-1/3 flex flex-col items-center lg:items-start text-center lg:text-left lg:sticky lg:top-24">
             <Avatar className="h-40 w-40 border-4 border-primary/50 mb-4 shadow-lg">
              {image && (
                <AvatarImage
                  src={image.imageUrl}
                  alt={doctor.name}
                  data-ai-hint={image.imageHint}
                />
              )}
              <AvatarFallback>{doctor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <h2 className="font-headline text-3xl font-bold">{doctor.name}</h2>
            <p className="text-primary font-medium text-md">{doctor.title}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed text-sm">
              {doctor.bio}
            </p>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
            <InfoCard title="Specialties" items={doctor.specialties} icon={Stethoscope} />
            <InfoCard title="Qualifications" items={doctor.qualifications} icon={GraduationCap} />
            <InfoCard title="Certifications" items={doctor.certifications} icon={Award} />
          </div>

        </div>
      </div>
    </section>
  );
}
