import { ICONS } from './iconPaths';

// <Icon name="pin" /> - sizes and colours come from the page CSS (.ic)
export default function Icon({ name, className = 'ic', ...props }) {
  const icon = ICONS[name];
  return (
    <svg className={className} viewBox={icon.viewBox} aria-hidden="true" {...props}>
      {icon.body}
    </svg>
  );
}
