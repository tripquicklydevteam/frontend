import PageMessage from '@/components/common/PageMessage';
import { usePage } from '@/hooks/usePage';

// Shown when a page crashes (or its file can't be loaded)
export default function ErrorPage() {
  usePage({ bodyClass: 'inner-page', title: 'Something went wrong | Trip Quickly' });
  return (
    <PageMessage
      title="Something went wrong"
      role="alert"
      action={
        <button type="button" className="tq-btn" onClick={() => window.location.reload()}>
          Reload the page
        </button>
      }
    >
      <p>Please try again. If it keeps happening, call us and we will help you.</p>
    </PageMessage>
  );
}
