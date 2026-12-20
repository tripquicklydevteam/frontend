import PageMessage from '@/components/common/PageMessage';
import { usePage } from '@/hooks/usePage';

export default function NotFoundPage() {
  usePage({ bodyClass: 'inner-page', title: 'Page not found | Trip Quickly' });
  return (
    <PageMessage title="Page not found">
      <p>The page you are looking for may have moved or is not ready yet.</p>
    </PageMessage>
  );
}
