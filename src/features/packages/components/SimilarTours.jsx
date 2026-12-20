import Slider from '@/components/ui/Slider/Slider';
import { usePackages } from '../api/packageQueries';
import PackageCard from './PackageCard';

const BREAKPOINTS = [
  [1181, 2],
  [768, 1],
];

export default function SimilarTours({ currentSlug }) {
  const { data } = usePackages({ page: 1, pageSize: 12 });
  const others = (data?.data ?? []).filter(({ slug }) => slug !== currentSlug);
  if (!others.length) return null;

  return (
    <section className="similar-tour">
      <div className="similar-tour-inner">
        <h2>Similar Tour</h2>
        <Slider
          className="similar-slider"
          show={3}
          breakpoints={BREAKPOINTS}
          dotsBelow={768}
          speed={400}
        >
          {others.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </Slider>
      </div>
    </section>
  );
}
