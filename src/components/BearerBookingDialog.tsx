import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';

interface BearerBookingDialogProps {
  service: string;
  onClose: () => void;
}

export function BearerBookingDialog({ service, onClose }: BearerBookingDialogProps) {
  const [openedWhatsApp, setOpenedWhatsApp] = useState(false);
  const isPriceSmart = service === 'Weekly PriceSmart pick-ups';
  const detailsLabel = service === 'Food delivery'
    ? 'Which restaurant and what would you like to order?'
    : service === 'Errands & more'
      ? 'What errands do you need us to handle?'
      : isPriceSmart
        ? 'What items or order should we collect?'
        : 'What are we collecting? Include quantity, size and weight.';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    // Native required validation accepts spaces; reject blank answers as well.
    for (const field of Array.from(form.elements)) {
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.setCustomValidity(field.required && !field.value.trim() ? 'Please fill in this field.' : '');
      }
    }
    if (!form.reportValidity()) return;

    const answer = (name: string) => String(data.get(name) || '').trim();
    const message = [
      'Hi Source Sevens! I would like to request a bearer service.',
      '',
      `Service: ${service}`,
      `Name: ${answer('name')}`,
      `Phone: ${answer('phone')}`,
      `Pick-up location: ${answer('pickup')}`,
      `Drop-off location: ${answer('dropoff')}`,
      `Preferred date: ${answer('date')}`,
      `Preferred time: ${answer('time') || 'Flexible / please confirm'}`,
      `Request details: ${answer('details')}`,
      ...(answer('notes') ? [`Additional instructions: ${answer('notes')}`] : []),
      '',
      ...(isPriceSmart ? ['I understand weekly PriceSmart pick-ups are based on demand.'] : []),
      'Please confirm availability and pricing. Thank you!',
    ].join('\n');
    setOpenedWhatsApp(true);
    window.open(`https://wa.me/18765298787?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="bearer-booking-dialog">
        <DialogHeader>
          <DialogTitle>Book {service.toLowerCase()}</DialogTitle>
          <DialogDescription>Tell us what you need. We’ll prepare your request for WhatsApp so our team can confirm availability and pricing.</DialogDescription>
        </DialogHeader>
        <form className="bearer-booking-form" onSubmit={handleSubmit} onInput={(event) => {
          const field = event.target;
          if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity('');
          setOpenedWhatsApp(false);
        }}>
          <p className="bearer-form-hint">Fields marked * are required.</p>
          <div className="bearer-form-row">
            <label htmlFor="bearer-name">Your name *<input id="bearer-name" name="name" autoComplete="name" required maxLength={100} /></label>
            <label htmlFor="bearer-phone">Contact number *<input id="bearer-phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} /></label>
          </div>
          <label htmlFor="bearer-pickup">Where should we collect it? *<input id="bearer-pickup" name="pickup" required maxLength={300} defaultValue={isPriceSmart ? 'PriceSmart, Kingston' : ''} placeholder="Business name and full pick-up address" /></label>
          <label htmlFor="bearer-dropoff">Where should we deliver it? *<input id="bearer-dropoff" name="dropoff" required maxLength={300} placeholder="Full delivery address in Ocho Rios, St. Ann" /></label>
          <div className="bearer-form-row">
            <label htmlFor="bearer-date">Preferred date *<input id="bearer-date" name="date" type="date" required /></label>
            <label htmlFor="bearer-time">Preferred time (optional)<input id="bearer-time" name="time" type="time" /></label>
          </div>
          <label htmlFor="bearer-details">{detailsLabel} *<textarea id="bearer-details" name="details" required rows={3} maxLength={1500} /></label>
          <label htmlFor="bearer-notes">Additional instructions (optional)<textarea id="bearer-notes" name="notes" rows={2} maxLength={500} placeholder="Recipient contact, access instructions or anything else we should know" /></label>
          {isPriceSmart && <p className="bearer-form-hint">Weekly PriceSmart trips from Kingston to Ocho Rios are based on demand. Your preferred date is subject to confirmation.</p>}
          <p className="bearer-form-hint bearer-whatsapp-text">WhatsApp will open with your answers. Tap Send there to share your request with (876) 529-8787. Your booking is confirmed only after our team replies.</p>
          <button type="submit" className="bearer-book"><MessageCircle size={20} aria-hidden="true" />Continue to WhatsApp</button>
          {openedWhatsApp && <p role="status" className="bearer-form-hint bearer-whatsapp-text">Your WhatsApp message is ready. If it didn’t open, allow pop-ups and try again. Remember to tap Send in WhatsApp.</p>}
        </form>
      </DialogContent>
    </Dialog>
  );
}
