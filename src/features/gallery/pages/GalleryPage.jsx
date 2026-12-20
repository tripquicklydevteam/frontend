import { useState } from 'react';
import clsx from 'clsx';
import { useLocation, useNavigate } from 'react-router-dom';
import PageBanner from '@/components/common/PageBanner';
import { usePage } from '@/hooks/usePage';
import { useTabs } from '@/hooks/useTabs';
import GalleryCard from '../components/GalleryCard';
import GalleryViewer from '../components/GalleryViewer';
import { ALBUMS, VIDEOS } from '../data/gallery';

const TABS = [
  { id: 'images', label: 'Image Gallery', items: ALBUMS, grid: 'album-grid' },
  { id: 'videos', label: 'Video Gallery', items: VIDEOS, grid: 'video-grid' },
];

export default function GalleryPage() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [viewing, setViewing] = useState(null);
  const { active, tabProps, panelProps } = useTabs(['images', 'videos'], {
    initial: hash === '#videos' ? 'videos' : 'images', // link: /gallery#videos
    onSelect: (id) =>
      navigate(
        { hash: id === 'videos' ? 'videos' : '' },
        { replace: true, preventScrollReset: true },
      ),
  });

  usePage({
    bodyClass: 'inner-page gallery-page',
    title: 'Gallery | Trip Quickly',
    description:
      'Photos and videos from Trip Quickly - office openings, tourist meets and tours.',
  });

  return (
    <>
      <PageBanner title="Gallery" name="gallery" />

      <section className="gallery-head">
        <p>Moments from our office openings, tourist meets and tours.</p>
        <div className="gallery-tabs" role="tablist" aria-label="Gallery type">
          {TABS.map(({ id, label, items }) => (
            <button
              key={id}
              className={clsx(id === active && 'active')}
              {...tabProps(id)}
            >
              {label} <span className="tab-count">{items.length}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="gallery-body">
        {TABS.map(({ id, items, grid }) => (
          <div key={id} className="gallery-panel" {...panelProps(id)}>
            <ul className={`gallery-grid ${grid}`}>
              {items.map((item) => (
                <GalleryCard
                  key={item.title}
                  item={item}
                  onOpen={() => setViewing(item)}
                />
              ))}
            </ul>
          </div>
        ))}
      </section>

      {viewing && <GalleryViewer item={viewing} onClose={() => setViewing(null)} />}
    </>
  );
}
