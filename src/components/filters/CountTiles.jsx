import clsx from 'clsx';

// Square buttons with a count. tiles: [{ key, label, count }], value: selected keys
export default function CountTiles({ tiles, value, onChange, className }) {
  return (
    <ul className={clsx('count-tile', className)}>
      {tiles.map(({ key, label, count }) => {
        const active = value.includes(key);
        return (
          <li key={key}>
            <button
              type="button"
              className={clsx(active && 'active')}
              aria-pressed={active}
              onClick={() =>
                onChange(active ? value.filter((v) => v !== key) : [...value, key])
              }
            >
              <strong>
                <i>{label}</i>
              </strong>
              <span>{count}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
