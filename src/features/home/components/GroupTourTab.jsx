import { useTabs } from '@/hooks/useTabs';
import { EDUCATION_TOURS, FAMILY_TOURS } from '../data/home';
import TileList from './TileList';

const TABS = [
  { id: 'family', lines: ['Family', 'Group Tour'], tours: FAMILY_TOURS },
  { id: 'education', lines: ['Education', 'Excursions'], tours: EDUCATION_TOURS },
];

export default function GroupTourTab() {
  const { tabProps, panelProps } = useTabs(TABS.map(({ id }) => id));

  return (
    <>
      <ul className="sub-tab" role="tablist" aria-label="Group tour type">
        {TABS.map(({ id, lines }) => (
          <li key={id} role="presentation">
            <button className="tab-menu-2" {...tabProps(id)}>
              <span>
                {lines[0]} <br />
                {lines[1]}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="tabs-content-2">
        {TABS.map(({ id, tours }) => (
          <div key={id} className="tab-content-2" {...panelProps(id)}>
            <TileList tiles={tours} />
          </div>
        ))}
      </div>
    </>
  );
}
