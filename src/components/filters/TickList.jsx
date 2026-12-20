// options: [[value, label]]. type "checkbox": value is an array, "radio": a single value
export default function TickList({ type = 'checkbox', name, options, value, onChange }) {
  const many = type === 'checkbox';
  const toggle = (item) => {
    if (!many) onChange(item);
    else
      onChange(value.includes(item) ? value.filter((v) => v !== item) : [...value, item]);
  };

  return (
    <ul className="tik-list">
      {options.map(([item, label]) => (
        <li key={item}>
          <label>
            <input
              type={type}
              name={name}
              checked={many ? value.includes(item) : value === item}
              onChange={() => toggle(item)}
            />
            <span>{label}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
