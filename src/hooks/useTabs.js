import { useState } from 'react';

// Accessible tabs: click, arrow keys, Home / End.
// const tabs = useTabs(['search', 'group']);
// <button {...tabs.tabProps('search')}> ... <div {...tabs.panelProps('search')}>
export function useTabs(ids, { initial = ids[0], onSelect } = {}) {
  const [active, setActive] = useState(initial);

  const select = (id) => {
    setActive(id);
    onSelect?.(id);
  };

  const onKeyDown = (event) => {
    const index = ids.indexOf(active);
    const last = ids.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(ids[next]);
    document.getElementById(`tab-btn-${ids[next]}`)?.focus();
  };

  return {
    active,
    select,
    tabProps: (id) => ({
      type: 'button',
      role: 'tab',
      id: `tab-btn-${id}`,
      'aria-controls': `tab-${id}`,
      'aria-selected': id === active,
      tabIndex: id === active ? 0 : -1,
      onClick: () => select(id),
      onKeyDown,
    }),
    panelProps: (id) => ({
      role: 'tabpanel',
      id: `tab-${id}`,
      'aria-labelledby': `tab-btn-${id}`,
      hidden: id !== active,
    }),
  };
}
