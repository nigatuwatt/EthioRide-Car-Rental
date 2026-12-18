import {
  Bell,
  Calendar,
  Car,
  CreditCard,
  DollarSign,
  Heart,
  LayoutDashboard,
  MessageSquare,
  PlusCircle,
  Settings,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { ROUTES } from './routeConfig';

export const mainNavigation = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Vehicles', path: ROUTES.VEHICLES },
  { label: 'Search', path: ROUTES.SEARCH },
  { label: 'My Bookings', path: ROUTES.MY_BOOKINGS },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Help', path: ROUTES.HELP },
];

export const customerNavigation = [
  { label: 'Overview', path: ROUTES.CUSTOMER_DASHBOARD, icon: LayoutDashboard },
  { label: 'My Bookings', path: ROUTES.MY_BOOKINGS, icon: Calendar },
  { label: 'Favorites', path: ROUTES.CUSTOMER_FAVORITES, icon: Heart },
  { label: 'Notifications', path: ROUTES.CUSTOMER_NOTIFICATIONS, icon: Bell },
  { label: 'Payment History', path: ROUTES.PAYMENT_HISTORY, icon: CreditCard },
  { label: 'Profile', path: ROUTES.CUSTOMER_PROFILE, icon: User },
];

export const providerNavigation = [
  { label: 'Dashboard', path: ROUTES.PROVIDER_DASHBOARD, icon: LayoutDashboard },
  { label: 'My Fleet', path: ROUTES.PROVIDER_VEHICLES, icon: Car },
  { label: 'Add Vehicle', path: ROUTES.VEHICLE_ADD, icon: PlusCircle },
  { label: 'Booking Requests', path: ROUTES.PROVIDER_BOOKINGS, icon: Calendar },
  { label: 'Earnings', path: ROUTES.PROVIDER_EARNINGS, icon: DollarSign },
  { label: 'Provider Profile', path: ROUTES.PROVIDER_PROFILE, icon: User },
];

export const adminNavigation = [
  { label: 'Overview', path: ROUTES.ADMIN_DASHBOARD, icon: LayoutDashboard },
  { label: 'Manage Users', path: ROUTES.ADMIN_USERS, icon: Users },
  { label: 'Manage Providers', path: ROUTES.ADMIN_PROVIDERS, icon: ShieldCheck },
  { label: 'Manage Vehicles', path: ROUTES.ADMIN_VEHICLES, icon: Car },
  { label: 'Manage Bookings', path: ROUTES.ADMIN_BOOKINGS, icon: Calendar },
  { label: 'Manage Reviews', path: ROUTES.ADMIN_REVIEWS, icon: MessageSquare },
  { label: 'System Settings', path: ROUTES.ADMIN_SETTINGS, icon: Settings },
];

export function getRoleNavigation(role) {
  switch (role) {
    case 'admin':
      return { title: 'Admin Console', items: adminNavigation };
    case 'provider':
      return { title: 'Provider Hub', items: providerNavigation };
    default:
      return { title: 'Customer Portal', items: customerNavigation };
  }
}

export function getDashboardPath(role) {
  switch (role) {
    case 'admin':
      return ROUTES.ADMIN_DASHBOARD;
    case 'provider':
      return ROUTES.PROVIDER_DASHBOARD;
    default:
      return ROUTES.CUSTOMER_DASHBOARD;
  }
}
