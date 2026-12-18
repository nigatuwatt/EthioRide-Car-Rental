export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  VEHICLES: '/vehicles',
  VEHICLE_DETAILS: '/vehicles/:id',
  VEHICLE_ADD: '/vehicles/add',
  VEHICLE_EDIT: '/vehicles/edit/:id',
  VEHICLE_MY: '/vehicles/my',

  SEARCH: '/search',

  CREATE_BOOKING: '/booking/new/:vehicleId',
  BOOKING_CONFIRMATION: '/bookings/confirmation/:bookingId',
  MY_BOOKINGS: '/bookings',
  BOOKING_DETAILS: '/bookings/:id',

  PAYMENT: '/payment/:bookingId',
  PAYMENT_SUCCESS: '/payment/success/:bookingId',
  PAYMENT_HISTORY: '/payments/history',

  CUSTOMER_DASHBOARD: '/customer/dashboard',
  CUSTOMER_PROFILE: '/customer/profile',
  CUSTOMER_FAVORITES: '/customer/favorites',
  CUSTOMER_NOTIFICATIONS: '/customer/notifications',

  PROVIDER_DASHBOARD: '/provider/dashboard',
  PROVIDER_PROFILE: '/provider/profile',
  PROVIDER_BOOKINGS: '/provider/bookings',
  PROVIDER_VEHICLES: '/provider/vehicles',
  PROVIDER_EARNINGS: '/provider/earnings',

  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_PROVIDERS: '/admin/providers',
  ADMIN_VEHICLES: '/admin/vehicles',
  ADMIN_BOOKINGS: '/admin/bookings',
  ADMIN_REVIEWS: '/admin/reviews',
  ADMIN_SETTINGS: '/admin/settings',

  ABOUT: '/about',
  CONTACT: '/contact',
  FAQ: '/faq',
  HELP: '/help',
};
