import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

// Whole-page message: not found, error ...
export default function PageMessage({ title, children, role, action }) {
  return (
    <section className="page-message" role={role}>
      <h1>{title}</h1>
      {children}
      <div>
        {action ?? (
          <Link className="tq-btn" to={ROUTES.home}>
            Go to the home page
          </Link>
        )}
      </div>
    </section>
  );
}
