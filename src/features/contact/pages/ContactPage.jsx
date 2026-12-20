import clsx from 'clsx';
import PageBanner from '@/components/common/PageBanner';
import { EnquiryForm } from '@/features/enquiry';
import { usePage } from '@/hooks/usePage';
import OfficeCard from '../components/OfficeCard';
import { BRANCH_OFFICES, INTERNATIONAL_OFFICES, NATIONAL_OFFICES } from '../data/offices';

const GROUPS = [
  {
    title: 'National Office',
    offices: NATIONAL_OFFICES,
    grid: 'office-grid-main',
    icon: 'building',
  },
  { title: 'Branch Office', offices: BRANCH_OFFICES },
  {
    title: 'International Office',
    offices: INTERNATIONAL_OFFICES,
    grid: 'office-grid-single',
    icon: 'globe',
  },
];

export default function ContactPage() {
  usePage({
    bodyClass: 'inner-page contact-page',
    title: 'Contact Us | Trip Quickly',
    description:
      'Contact Trip Quickly - send an enquiry or visit one of our offices in West Bengal and Bangladesh.',
  });

  return (
    <>
      <PageBanner title="Contact Us" name="contact" />

      <section className="contact-form-section">
        <div className="contact-form-card">
          <div className="contact-form-head">
            <h2>Send Us an Enquiry</h2>
            <p>Fill in the form and our travel expert will call you back.</p>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <section className="contact-offices">
        {GROUPS.map(({ title, offices, grid, icon }) => [
          <h2 className="contact-title" key={title}>
            {title}
          </h2>,
          <ul className={clsx('office-grid', grid)} key={`${title}-list`}>
            {offices.map((office) => (
              <OfficeCard key={office.name} office={office} tagIcon={icon} />
            ))}
          </ul>,
        ])}
      </section>
    </>
  );
}
