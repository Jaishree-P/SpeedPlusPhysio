
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const modalities = [
  'SWD', 'LWD', 'IRDH', 'UST', 'IFT', 'TENS', 'MST', 'IRR', 'UVR', 'ICT', 'IPT', 
  'WAX THERAPY', 'CPM', 'LASER', 'CRYOTHERAPY'
];

export default function ModalitiesSection() {
  const extendedModalities = [...modalities, ...modalities];

  return (
    <section id="modalities" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Modalities Available
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We utilize a wide range of state-of-the-art therapeutic modalities to accelerate your recovery.
          </p>
        </div>
      </div>
      <div className="mt-12 w-full overflow-hidden">
        <div className="flex animate-[marquee_15s_linear_infinite] hover:[animation-play-state:paused]">
          {extendedModalities.map((modality, index) => (
            <Badge 
              key={`${modality}-${index}`} 
              variant="secondary" 
              className="text-base px-6 py-2 rounded-full mx-4 flex-shrink-0"
            >
              {modality}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
