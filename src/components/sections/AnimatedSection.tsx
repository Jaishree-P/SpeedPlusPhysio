"use client";

import { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'left' | 'right' | 'up';
}

export default function AnimatedSection({ children, className, direction = 'up' }: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1, 
      }
    );

    observer.observe(section);

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  const getAnimationClasses = () => {
    if (isVisible) {
      return 'opacity-100 translate-x-0 translate-y-0';
    }
    switch (direction) {
      case 'left':
        return 'opacity-0 -translate-x-20';
      case 'right':
        return 'opacity-0 translate-x-20';
      case 'up':
      default:
        return 'opacity-0 translate-y-10';
    }
  };

  return (
    <div
      ref={sectionRef}
      className={cn(
        'transition-all duration-1000 ease-out',
        getAnimationClasses(),
        className
      )}
    >
      {children}
    </div>
  );
}
