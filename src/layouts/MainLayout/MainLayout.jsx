import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';
import InnerHeader from '../components/InnerHeader';

// Inner pages: white header with the 4-item menu
export default function MainLayout() {
  return (
    <>
      <InnerHeader />
      <Suspense fallback={<div className="page-loading">Loading Trip Quickly...</div>}>
        <Outlet />
      </Suspense>
      <Footer />
    </>
  );
}
