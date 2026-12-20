import { usePage } from '@/hooks/usePage';
import Hero from '@/layouts/components/Hero';
import EnquiryForm from '../components/EnquiryForm';

export default function EnquiryPage() {
  usePage({
    bodyClass: 'home-page hotel-page enquiry-page',
    title: 'Enquiry | Trip Quickly',
    description:
      'Send an enquiry to Trip Quickly for a tour, a hotel stay or anything else. Our travel expert will call you back.',
  });

  return (
    <Hero>
      <div className="sub-nav-box hotel-search-box enquiry-box">
        <h1 className="hotel-search-title">Send Us an Enquiry</h1>
        <EnquiryForm />
      </div>
    </Hero>
  );
}
