import { Badge } from '@/components/ui/badge';

const modalities = [
  'SWD', 'LWD', 'IRDH', 'UST', 'IFT', 'TENS', 'MST', 'IRR', 'UVR', 'ICT', 'IPT', 
  'WAX THERAPY', 'CPM', 'LASER', 'CRYOTHERAPY'
];

export default function ModalitiesSection() {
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
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {modalities.map((modality) => (
            <Badge key={modality} variant="secondary" className="text-base px-4 py-2 rounded-full">
              {modality}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}