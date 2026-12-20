import clsx from 'clsx';

// Icon tabs of the tour and hotel pages. tabs: [{ id, icon, label, content }], control = useTabs()
export default function DetailTabs({ tabs, control }) {
  const { active, tabProps, panelProps } = control;
  return (
    <>
      <ul className="detail-tab" role="tablist">
        {tabs.map(({ id, icon, label }) => (
          <li key={id} role="presentation" className={clsx(id === active && 'active')}>
            <button className={clsx(id === active && 'active')} {...tabProps(id)}>
              <img src={icon} alt="" />
              <span className="tab-name">{label}</span>
            </button>
          </li>
        ))}
      </ul>
      {tabs.map(({ id, content }) => (
        <div
          key={id}
          className={clsx('tab-panel', id === active && 'active')}
          {...panelProps(id)}
        >
          {content}
        </div>
      ))}
    </>
  );
}
