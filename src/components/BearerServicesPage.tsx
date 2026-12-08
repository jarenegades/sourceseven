import { ArrowRight, Building2, Car, MapPin, Package, Phone, ShoppingBasket, UtensilsCrossed, Zap } from 'lucide-react';
import './BearerServicesPage.css';
import { useState } from 'react';
import { BearerBookingDialog } from './BearerBookingDialog';

const services = [
  {
    title: 'Packages', icon: Package,
    description: 'Fast and secure delivery of packages across Ocho Rios, St. Ann.',
    action: 'Book a delivery',
  },
  {
    title: 'Knutsford / Zipmail delivery', icon: Building2,
    description: 'Skip the trip. We collect and drop off your packages at Knutsford Express or Zipmail for your convenience.',
    action: 'Book Knutsford / Zipmail',
  },
  {
    title: 'Car service', icon: Car,
    description: 'Too big or heavy for a bike? We deliver by car. Ideal for large, heavy or multiple packages across Ocho Rios, St. Ann.',
    action: 'Book car service',
  },
  {
    title: 'Express service', icon: Zap,
    description: 'Need it there fast? Our express deliveries get it there in 30 minutes to 1 hour, guaranteed.',
    action: 'Book express delivery',
  },
  {
    title: 'Food delivery', icon: UtensilsCrossed,
    description: 'Your favorite meals, delivered hot and fresh to your door.',
    action: 'Request food delivery',
  },
  {
    title: 'Errands & more', icon: ShoppingBasket,
    description: 'We handle your errands so you can focus on what matters.',
    details: 'Personal shopping, grocery runs, pharmacy pick-ups, document drop-offs, store pick-ups, bill payments and drop-offs, personal errands and business errands.',
    action: 'Book an errand',
  },
  {
    title: 'Weekly PriceSmart pick-ups', icon: ShoppingBasket,
    description: 'Weekly PriceSmart pick-ups from Kingston to Ocho Rios, based on demand.',
    details: 'Contact us to request a pick-up and confirm the next available trip.',
    action: 'Request a PriceSmart pick-up',
  },
];

export function BearerServicesPage() {
  const [bookingService, setBookingService] = useState<string | null>(null);
  return (
    <div className="bearer-services">
      <section className="bearer-hero" aria-labelledby="bearer-title">
        <div>
          <h1 id="bearer-title">Bearer Services</h1>
          <p className="bearer-headline">We deliver <span>more</span> than packages.</p>
          <p className="bearer-intro">From a package across town to your everyday errands, let Source Sevens take care of the trip.</p>
          <p className="bearer-coverage"><MapPin size={18} aria-hidden="true" /> Ocho Rios, St. Ann</p>
        </div>
        <img className="bearer-hero-image" src="/source-sevens-van-motorcycle.png" alt="Source Sevens branded delivery van and motorcycle" width={1672} height={941} fetchPriority="high" />
      </section>

      <section className="bearer-grid" aria-label="Available bearer services">
        {services.map(({ title, icon: Icon, description, details, action }) => (
          <article className="bearer-card" key={title}>
            <div className="bearer-service-icon"><Icon size={30} strokeWidth={1.7} aria-hidden="true" /></div>
            <h2>{title}</h2>
            <p>{description}</p>
            {details && <p className="bearer-details">{details}</p>}
            <button type="button" className="bearer-book" onClick={() => setBookingService(title)} aria-haspopup="dialog">{action}<ArrowRight size={18} aria-hidden="true" /></button>
          </article>
        ))}
      </section>

      <section className="bearer-contact" aria-labelledby="bearer-contact-title">
        <div>
          <h2 id="bearer-contact-title">Tell us what needs to get there.</h2>
          <p>Choose a service to book through WhatsApp, or call us to arrange your delivery.</p>
        </div>
        <a href="tel:+18765776682"><Phone size={20} aria-hidden="true" />(876) 577-6682</a>
      </section>
      {bookingService && <BearerBookingDialog key={bookingService} service={bookingService} onClose={() => setBookingService(null)} />}
    </div>
  );
}
