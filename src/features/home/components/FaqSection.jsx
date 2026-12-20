import Accordion from '@/components/ui/Accordion/Accordion';

const supportPhones = (
  <>
    <a href="tel:+919123329000">9123329000</a> /{' '}
    <a href="tel:+918296012010">8296012010</a>
  </>
);

const FAQ = [
  {
    question: 'Why should I book my holiday with Tripquickly.in?',
    answer:
      'As India’s leading online travel company, we combine deep local knowledge with a personal touch. Whether you choose a customized package designed to your specific interests or a fixed departure itinerary, we ensure every trip exceeds your expectations.',
  },
  {
    question: 'What types of holiday packages do you offer?',
    answer:
      'We offer a wide range of packages including Hill Stations, Beach getaways, Offbeat destinations, Honeymoon specials, Pilgrimage tours, and both National and International tours.',
  },
  {
    question: 'Can I customize my tour itinerary?',
    answer:
      'Yes! We believe every traveler is unique. You can choose our dynamic, customized tour packages to design a holiday that perfectly matches your preferences and travel goals.',
  },
  {
    question: 'What is included in your holiday packages?',
    answer:
      'Our packages are comprehensive and typically include accommodation (standard/deluxe), meals, transportation (train/bus/car), and sightseeing. Specific inclusions for each trip are detailed clearly on the individual package page.',
  },
  {
    question: 'How do I book a trip?',
    answer: (
      <>
        You can browse our wide variety of packages on our website. For bookings, you can
        contact us directly at {supportPhones} or use the inquiry features provided on our
        site.
      </>
    ),
  },
  {
    question: 'How can I contact your support team?',
    answer: (
      <>
        You can reach our dedicated support team by calling {supportPhones} or by emailing
        us at <a href="mailto:tripquickly12@gmail.com">tripquickly12@gmail.com</a>.
      </>
    ),
  },
];

export default function FaqSection() {
  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <Accordion items={FAQ} />
    </section>
  );
}
