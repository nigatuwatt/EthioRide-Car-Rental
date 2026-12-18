import { FAQAccordion } from '../components/FAQAccordion';

const FAQS = [
  {
    q: 'What documents do I need to rent a vehicle?',
    a: 'A valid driver license held for at least 1 year and a payment card matching the primary renter name.',
  },
  {
    q: 'Can I cancel or modify my reservation?',
    a: 'Yes! Cancel free of charge up to 24 hours before your scheduled pickup time from the My Bookings page.',
  },
  {
    q: 'Is EV charging included in electric vehicle rentals?',
    a: 'Many Tesla and Rivian listings include complimentary Supercharging or pre-paid charging credits—check the vehicle features badge.',
  },
  {
    q: 'How do I become a vehicle provider?',
    a: 'Register a Provider account on the Sign Up page and publish your first vehicle via the Provider Hub.',
  },
];

export function FAQ() {
  return (
    <div className="container section" style={{ maxWidth: 820 }}>
      <h1 style={{ marginBottom: '0.35rem' }}>Frequently Asked Questions</h1>
      <p className="text-muted" style={{ marginBottom: '1.75rem' }}>
        Quick answers on eligibility, insurance, cancellations, and hosting.
      </p>
      <FAQAccordion items={FAQS} />
    </div>
  );
}

export default FAQ;
