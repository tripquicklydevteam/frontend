import { lazy } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import HomeLayout from '@/layouts/HomeLayout/HomeLayout';
import MainLayout from '@/layouts/MainLayout/MainLayout';
import RootLayout from '@/layouts/RootLayout/RootLayout';
import ErrorPage from './ErrorPage';
import ProtectedRoute from './ProtectedRoute';

const HomePage = lazy(() => import('@/features/home/pages/HomePage'));
const HotelsPage = lazy(() => import('@/features/hotels/pages/HotelsPage'));
const HotelListPage = lazy(() => import('@/features/hotels/pages/HotelListPage'));
const HotelDetailPage = lazy(() => import('@/features/hotels/pages/HotelDetailPage'));
const HomestaysPage = lazy(() => import('@/features/homestays/pages/HomestaysPage'));
const EnquiryPage = lazy(() => import('@/features/enquiry/pages/EnquiryPage'));
const PackageListingPage = lazy(
  () => import('@/features/packages/pages/PackageListingPage'),
);
const PackageDetailsPage = lazy(
  () => import('@/features/packages/pages/PackageDetailsPage'),
);
const AboutPage = lazy(() => import('@/features/about/pages/AboutPage'));
const GalleryPage = lazy(() => import('@/features/gallery/pages/GalleryPage'));
const ContactPage = lazy(() => import('@/features/contact/pages/ContactPage'));
const BookingPage = lazy(() => import('@/features/bookings/pages/BookingPage'));
const StayBookingPage = lazy(() => import('@/features/bookings/pages/StayBookingPage'));
const BookedPage = lazy(() => import('@/features/bookings/pages/BookedPage'));
const AccountLayout = lazy(() => import('@/features/account/components/AccountLayout'));
const ProfilePage = lazy(() => import('@/features/account/pages/ProfilePage'));
const TripsPage = lazy(() => import('@/features/account/pages/TripsPage'));
const CoinPage = lazy(() => import('@/features/account/pages/CoinPage'));
const ReferPage = lazy(() => import('@/features/account/pages/ReferPage'));
const NotFoundPage = lazy(() => import('@/features/home/pages/NotFoundPage'));

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <HomeLayout />,
        children: [
          { path: ROUTES.home, element: <HomePage /> },
          { path: ROUTES.hotels, element: <HotelsPage /> },
          { path: ROUTES.homestays, element: <HomestaysPage /> },
          { path: ROUTES.enquiry, element: <EnquiryPage /> },
        ],
      },
      {
        element: <MainLayout />,
        children: [
          { path: ROUTES.packages, element: <PackageListingPage /> },
          { path: ROUTES.package(':slug'), element: <PackageDetailsPage /> },
          { path: ROUTES.hotelSearch, element: <HotelListPage /> },
          { path: ROUTES.hotel(':slug'), element: <HotelDetailPage /> },
          { path: ROUTES.about, element: <AboutPage /> },
          { path: ROUTES.gallery, element: <GalleryPage /> },
          { path: ROUTES.contact, element: <ContactPage /> },
          {
            element: <ProtectedRoute />,
            children: [
              { path: '/my-account', element: <Navigate to={ROUTES.profile} replace /> },
              // asks for the login first, see ProtectedRoute
              { path: '/login', element: <Navigate to={ROUTES.profile} replace /> },
              { path: ROUTES.book(':slug'), element: <BookingPage /> },
              { path: ROUTES.hotelBook(':slug'), element: <StayBookingPage /> },
              { path: ROUTES.booked, element: <BookedPage /> },
              {
                element: <AccountLayout />,
                children: [
                  { path: ROUTES.profile, element: <ProfilePage /> },
                  { path: ROUTES.trips, element: <TripsPage /> },
                  { path: ROUTES.coins, element: <CoinPage /> },
                  { path: ROUTES.refer, element: <ReferPage /> },
                ],
              },
            ],
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
