import Icon from '@/components/ui/Icon/Icon';

// color: green | orange | red | grey
export default function Badge({ color, check, children }) {
  return (
    <span className={`badge badge-${color}`}>
      {check && <Icon name="check" />}
      {children}
    </span>
  );
}
