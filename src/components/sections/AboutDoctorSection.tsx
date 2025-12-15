import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, CheckCircle2, Award } from 'lucide-react';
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

const InfoSection = ({ title, items, icon: Icon }: { title: string; items: string[]; icon: React.ElementType }) => (
  <div>
    <h3 className="flex items-center gap-2 font-headline text-xl font-semibold text-destructive mb-3">
      <Icon className="h-6 w-6" />
      {title}
    </h3>
    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);


export default function AboutDoctorSection() {
  const image = PlaceHolderImages.find((p) => p.id === doctor.id);

  return (
    <section id="about-doctor" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-destructive sm:text-5xl">
            About Dr. Anil Kumar
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our Commitment to Your Health and Recovery
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div className="flex flex-col items-center text-center md:col-span-1">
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
            <h3 className="font-headline text-3xl font-bold">{doctor.name}</h3>
            <p className="text-primary font-medium">{doctor.title}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {doctor.specialties.map((spec) => (
                <Badge key={spec} variant="destructive" className="bg-destructive text-destructive-foreground">{spec}</Badge>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {doctor.bio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
               <InfoSection title="Qualifications" items={doctor.qualifications} icon={GraduationCap} />
               <InfoSection title="Specializations" items={doctor.specialties} icon={CheckCircle2} />
               <InfoSection title="Certifications" items={doctor.certifications} icon={Award} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}