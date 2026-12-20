import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

export default function AccountHead({ title, children }) {
  return (
    <div className="account-head">
      <p className="account-crumb">
        <Link to={ROUTES.home}>Home</Link> / My Account / {title}
      </p>
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}
