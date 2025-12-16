
"use client";

import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useState, useEffect } from 'react';
import SplashScreen from '@/components/layout/SplashScreen';
import { Button } from '@/components/ui/button';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loading, setLoading] = useState(true);
  const whatsappLink = "https://wa.me/9955995544?text=Hello!%20I'd%20like%20to%20book%20an%20appointment.%20I%20found%20you%20through%20the%20Speed%20Plus%20Physiotherapy%20website.";

  useEffect(() => {
    document.documentElement.style.scrollPadding = '0';
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); 

    return () => {
      document.documentElement.style.scrollPadding = '';
      clearTimeout(timer);
    };
  }, []);

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Alegreya:wght@400;700&family=Inter:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body text-foreground antialiased'
        )}
      >
        {loading && <SplashScreen />}
        <div className={cn(loading ? 'opacity-0' : 'opacity-100 transition-opacity duration-500')}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster />
           <Button
            asChild
            className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl z-50"
            aria-label="Chat on WhatsApp"
            size="icon"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon className="h-8 w-8" />
            </a>
          </Button>
        </div>
      </body>
    </html>
  );
}
