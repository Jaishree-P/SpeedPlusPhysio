import Link from 'next/link';
import { Twitter, Facebook, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';
import Image from 'next/image';

export default function Footer() {
  const whatsappLink = "https://wa.me/1234567890";
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start">
            <Link href="/" className="mb-4 flex items-center gap-2" prefetch={false}>
              <Image src="/logo.jpeg" alt="Speed Plus Physiotherapy" width={40} height={40} className="h-10 w-10" />
              <span className="text-xl font-bold font-headline">
                Speed Plus Physiotherapy
              </span>
            </Link>
            <p className="text-muted-foreground">
              Your recovery, accelerated. Expert care for a faster return to life.
            </p>
          </div>
          <div className="md:justify-self-center">
            <h3 className="mb-4 text-lg font-semibold font-headline">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link href="#branches" className="text-muted-foreground hover:text-primary">Our Branches</Link></li>
              <li><Link href="#about-doctor" className="text-muted-foreground hover:text-primary">Our Doctor</Link></li>
              <li><Link href="/book-appointment" className="text-muted-foreground hover:text-primary">Book Appointment</Link></li>
            </ul>
          </div>
          <div className="md:justify-self-end">
            <h3 className="mb-4 text-lg font-semibold font-headline">Contact Us</h3>
            <div className="space-y-2 text-muted-foreground">
              <p>123 Wellness Ave, Health City, 12345</p>
              <p>Email: contact@speedplus.physio</p>
              <p>Phone: (123) 456-7890</p>
            </div>
            <div className="mt-4 flex space-x-2">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" asChild>
                <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" asChild>
                <a href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" asChild>
                <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></a>
              </Button>
               <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary" asChild>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsappIcon className="h-5 w-5" /></a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Speed Plus Physiotherapy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
