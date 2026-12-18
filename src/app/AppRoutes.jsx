import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ROUTES } from './routeConfig';
import { useAuth } from '@/hooks/useAuth';

import { MainLayout } from '@/components/layout/MainLayout';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { DashboardLayout } from '@/components/layout/DashboardLayout';

import { Home } from '@/features/home/pages/Home';
import { Login } from '@/features/authentication/pages/Login';
import { Register } from '@/features/authentication/pages/Register';
import { ForgotPassword } from '@/features/authentication/pages/ForgotPassword';
import { ResetPassword } from '@/features/authentication/pages/ResetPassword';

import { VehicleListing } from '@/features/vehicles/pages/VehicleListing';
import { VehicleDetails } from '@/features/vehicles/pages/VehicleDetails';
import { AddVehicle } from '@/features/vehicles/pages/AddVehicle';
import { EditVehicle } from '@/features/vehicles/pages/EditVehicle';
import { MyVehicles } from '@/features/vehicles/pages/MyVehicles';

import { SearchResults } from '@/features/search/pages/SearchResults';

import { CreateBooking } from '@/features/bookings/pages/CreateBooking';
import { BookingConfirmation } from '@/features/bookings/pages/BookingConfirmation';
import { MyBookings } from '@/features/bookings/pages/MyBookings';
import { BookingDetails } from '@/features/bookings/pages/BookingDetails';

import { Payment } from '@/features/payments/pages/Payment';
import { PaymentSuccess } from '@/features/payments/pages/PaymentSuccess';
import { PaymentHistory } from '@/features/payments/pages/PaymentHistory';

import { CustomerDashboard } from '@/features/customers/pages/CustomerDashboard';
import { CustomerProfile } from '@/features/customers/pages/CustomerProfile';
import { Favorites } from '@/features/customers/pages/Favorites';
import { Notifications } from '@/features/customers/pages/Notifications';

import { ProviderDashboard } from '@/features/providers/pages/ProviderDashboard';
import { ProviderProfile } from '@/features/providers/pages/ProviderProfile';
import { ProviderBookings } from '@/features/providers/pages/ProviderBookings';
import { ProviderVehicles } from '@/features/providers/pages/ProviderVehicles';
import { ProviderEarnings } from '@/features/providers/pages/ProviderEarnings';

import { AdminDashboard } from '@/features/admin/pages/AdminDashboard';
import { ManageUsers } from '@/features/admin/pages/ManageUsers';
import { ManageProviders } from '@/features/admin/pages/ManageProviders';
import { ManageVehicles } from '@/features/admin/pages/ManageVehicles';
import { ManageBookings } from '@/features/admin/pages/ManageBookings';
import { ManageReviews } from '@/features/admin/pages/ManageReviews';
import { SystemSettings } from '@/features/admin/pages/SystemSettings';

import { About } from '@/features/support/pages/About';
import { Contact } from '@/features/support/pages/Contact';
import { FAQ } from '@/features/support/pages/FAQ';
import { HelpCenter } from '@/features/support/pages/HelpCenter';
import { EmptyState } from '@/components/common/EmptyState';

function ProtectedRoute({ children, roles }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname }} />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return children;
}

export function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public Marketplace Routes */}
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.VEHICLES} element={<VehicleListing />} />
        <Route path={ROUTES.VEHICLE_DETAILS} element={<VehicleDetails />} />
        <Route path={ROUTES.SEARCH} element={<SearchResults />} />

        <Route path={ROUTES.CREATE_BOOKING} element={<CreateBooking />} />
        <Route path={ROUTES.BOOKING_CONFIRMATION} element={<BookingConfirmation />} />
        <Route path={ROUTES.MY_BOOKINGS} element={<MyBookings />} />
        <Route path={ROUTES.BOOKING_DETAILS} element={<BookingDetails />} />

        <Route path={ROUTES.PAYMENT} element={<Payment />} />
        <Route path={ROUTES.PAYMENT_SUCCESS} element={<PaymentSuccess />} />
        <Route path={ROUTES.PAYMENT_HISTORY} element={<PaymentHistory />} />

        <Route path={ROUTES.ABOUT} element={<About />} />
        <Route path={ROUTES.CONTACT} element={<Contact />} />
        <Route path={ROUTES.FAQ} element={<FAQ />} />
        <Route path={ROUTES.HELP} element={<HelpCenter />} />
      </Route>

      {/* Authentication Routes */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.REGISTER} element={<Register />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
        <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />
      </Route>

      {/* Customer Portal */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout role="customer" />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.CUSTOMER_DASHBOARD} element={<CustomerDashboard />} />
        <Route path={ROUTES.CUSTOMER_PROFILE} element={<CustomerProfile />} />
        <Route path={ROUTES.CUSTOMER_FAVORITES} element={<Favorites />} />
        <Route path={ROUTES.CUSTOMER_NOTIFICATIONS} element={<Notifications />} />
      </Route>

      {/* Provider Portal & Vehicle CRUD */}
      <Route
        element={
          <ProtectedRoute roles={['provider', 'admin']}>
            <DashboardLayout role={user?.role === 'admin' ? 'admin' : 'provider'} />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.PROVIDER_DASHBOARD} element={<ProviderDashboard />} />
        <Route path={ROUTES.PROVIDER_PROFILE} element={<ProviderProfile />} />
        <Route path={ROUTES.PROVIDER_BOOKINGS} element={<ProviderBookings />} />
        <Route path={ROUTES.PROVIDER_VEHICLES} element={<ProviderVehicles />} />
        <Route path={ROUTES.PROVIDER_EARNINGS} element={<ProviderEarnings />} />
        <Route path={ROUTES.VEHICLE_ADD} element={<AddVehicle />} />
        <Route path={ROUTES.VEHICLE_EDIT} element={<EditVehicle />} />
        <Route path={ROUTES.VEHICLE_MY} element={<MyVehicles />} />
      </Route>

      {/* Admin Portal */}
      <Route
        element={
          <ProtectedRoute roles={['admin']}>
            <DashboardLayout role="admin" />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboard />} />
        <Route path={ROUTES.ADMIN_USERS} element={<ManageUsers />} />
        <Route path={ROUTES.ADMIN_PROVIDERS} element={<ManageProviders />} />
        <Route path={ROUTES.ADMIN_VEHICLES} element={<ManageVehicles />} />
        <Route path={ROUTES.ADMIN_BOOKINGS} element={<ManageBookings />} />
        <Route path={ROUTES.ADMIN_REVIEWS} element={<ManageReviews />} />
        <Route path={ROUTES.ADMIN_SETTINGS} element={<SystemSettings />} />
      </Route>

      {/* 404 Fallback */}
      <Route
        path="*"
        element={
          <MainLayout>
            <div className="container section">
              <EmptyState
                title="Page not found"
                description="The page you are looking for does not exist."
                action={
                  <Link to={ROUTES.HOME} className="btn btn-primary">
                    Return Home
                  </Link>
                }
              />
            </div>
          </MainLayout>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
