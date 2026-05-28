import React from 'react';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Services } from '../components/Services';
import type { ServiceItem } from '../components/Services';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';

interface HomeProps {
  onNavigateToServices: () => void;
  onOpenBooking: (serviceId?: string) => void;
  onSelectService: (service: ServiceItem) => void;
}

export const Home: React.FC<HomeProps> = ({
  onNavigateToServices,
  onOpenBooking,
  onSelectService
}) => {
  return (
    <>
      {/* Drifting Glow Sculpture for Hero backdrop */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="glow-sculpture glow-sculpture-1" />
        <Hero 
          onNavigateToServices={onNavigateToServices}
          onOpenBooking={() => onOpenBooking()}
        />
      </div>

      <div className="reveal">
        <About />
      </div>

      <div className="reveal" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="glow-sculpture glow-sculpture-2" />
        <Services onSelectService={onSelectService} />
      </div>

      <div className="reveal">
        <Testimonials />
      </div>

      <div className="reveal">
        <Contact />
      </div>
    </>
  );
};
