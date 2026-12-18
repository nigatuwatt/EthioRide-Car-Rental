# Functional & Non-Functional Requirements

## Functional Requirements

- **Authentication & Role Access**: Sign up, sign in, password recovery, and role-aware dashboards (`customer`, `provider`, `admin`).
- **Vehicle Catalog & Search**: Keyword search, category filter, transmission/fuel/seats filters, date availability, and sorting.
- **Booking Lifecycle**: Date/location selection, price breakdown (daily rate, insurance, tax, service fee), cancellation, and timeline status tracking.
- **Payments & Invoicing**: Card/wallet/bank transfer checkout simulation, payment receipt, and downloadable/printable invoice view.
- **Reviews & Ratings**: Verified renters can rate vehicles and inspect community feedback.
- **Provider & Admin Portals**: CRUD operations on vehicles, booking approval/rejection, user/provider status toggling, and platform settings.

## Non-Functional Requirements

- Responsive layout across mobile, tablet, and desktop breakpoints.
- Light and Dark theme support with persisted user preferences.
- Multi-currency display (`USD`, `EUR`, `GBP`, `JPY`).
- Clean feature-based modular architecture ready to connect to a REST API backend.
