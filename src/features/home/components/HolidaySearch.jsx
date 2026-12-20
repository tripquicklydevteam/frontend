import { useTabs } from '@/hooks/useTabs';
import CustomTourTab from './CustomTourTab';
import GroupTourTab from './GroupTourTab';
import HoneymoonTab from './HoneymoonTab';
import SearchTab from './SearchTab';

const TABS = [
  { id: 'search', label: 'Search', className: 'search-tab', Panel: SearchTab },
  { id: 'group', label: 'Group Tour', className: 'second-tab', Panel: GroupTourTab },
  {
    id: 'custom',
    label: 'Customized Tour',
    className: 'search-tab custom-tour',
    Panel: CustomTourTab,
  },
  {
    id: 'honeymoon',
    label: 'Honeymoon Tour',
    className: 'honeymoon-tab',
    Panel: HoneymoonTab,
  },
];

// White search panel on the home page
export default function HolidaySearch() {
  const { tabProps, panelProps } = useTabs(TABS.map(({ id }) => id));

  return (
    <div className="sub-nav-box">
      <ul className="tab" role="tablist" aria-label="Holiday search">
        {TABS.map(({ id, label }) => (
          <li key={id} role="presentation">
            <button className="tab-menu" {...tabProps(id)}>
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="tabs-content">
        {TABS.map((tab) => (
          <div
            key={tab.id}
            className={`tab-content ${tab.className}`}
            {...panelProps(tab.id)}
          >
            <tab.Panel />
          </div>
        ))}
      </div>
    </div>
  );
}
