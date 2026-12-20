import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';

// Home, Hotels, Homestays and Enquiry: the page starts with the full-screen <Hero>
export default function HomeLayout() {
  return (
    <>
      <Suspense fallback={<div className="page-loading">Loading Trip Quickly...</div>}>
        <Outlet />
      </Suspense>
      <Footer />
    </>
  );
}
