import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { GraduationCap, CheckCircle2, Award, Stethoscope } from 'lucide-react';

const doctor = {
  id: 'dr-anil-kumar',
  name: 'Dr. Anil Kumar',
  title: 'Lead Physiotherapist, BPT, MPT (Ortho)',
  bio: 'With 20+ years of experience, Dr. Anil Kumar uses a patient-centered approach for rapid recovery and long-term health, specializing in orthopedic and sports injuries.',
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
  <div className="rounded-lg border bg-card text-card-foreground p-4 h-full shadow-sm">
    <div className="flex items-center gap-3 mb-3">
      <div className="bg-primary/10 p-2 rounded-full">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h3 className="font-headline text-lg font-semibold text-card-foreground">
        {title}
      </h3>
    </div>
    <ul className="space-y-1.5 text-sm text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);


export default function AboutDoctorSection() {
  return (
    <section id="about-doctor" className="bg-secondary/50 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          <div className="lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left lg:sticky lg:top-24">
             <Avatar className="h-40 w-40 border-4 border-primary/20 mb-4 shadow-lg">
                <AvatarImage
                  src="/photo.jpeg"
                  alt={doctor.name}
                />
              <AvatarFallback>{doctor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <h2 className="font-headline text-3xl font-bold text-foreground">{doctor.name}</h2>
            <p className="text-primary font-medium text-md">{doctor.title}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {doctor.bio}
            </p>
          </div>
          
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            <InfoCard title="Specialties" items={doctor.specialties} icon={Stethoscope} />
            <InfoCard title="Qualifications" items={doctor.qualifications} icon={GraduationCap} />
            <InfoCard title="Certifications" items={doctor.certifications} icon={Award} />
          </div>

        </div>
      </div>
    </section>
  );
}
