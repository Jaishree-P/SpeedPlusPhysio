

import ContactForm from "./ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const address = "2nd floor, 33/3, Hennur Main Rd, above Lenskart, opposite SBI Bank, HBR Layout 4th Block, Kalyan Nagar, Bengaluru, Karnataka 560043";
  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            Get In Touch
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We're here to help. Contact us with any questions or to schedule a consultation.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h2 className="font-headline text-3xl font-bold">Contact Information</h2>
            <div className="flex items-start gap-4">
              <Mail className="h-8 w-8 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold text-lg">Email Us</h3>
                <a href="mailto:contact@speedplus.physio" className="text-muted-foreground hover:text-primary">contact@speedplus.physio</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="h-8 w-8 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold text-lg">Call Us</h3>
                <a href="tel:9955995544" className="text-muted-foreground hover:text-primary">9955995544</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="h-8 w-8 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold text-lg">Visit Us</h3>
                <a href={googleMapsLink} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                  {address}
                </a>
              </div>
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
