
"use client";

import { useRef, useEffect, useState, Children, isValidElement, cloneElement } from 'react';
import { cn } from '@/lib/utils';

interface StaggeredCardGroupProps {
  children: React.ReactNode;
  className?: string;
}

export default function StaggeredCardGroup({ children, className }: StaggeredCardGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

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
        triggerOnce: true,
      }
    );

    observer.observe(container);

    return () => {
      if (container) {
        observer.unobserve(container);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) {
          return child;
        }
        return cloneElement(child as React.ReactElement<any>, {
          className: cn(
            child.props.className,
            'transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          ),
          style: {
            ...child.props.style,
            transitionDelay: isVisible ? `${index * 150}ms` : '0ms',
          },
        });
      })}
    </div>
  );
}
