# System Architecture

The frontend follows a **feature-sliced modular architecture**:

```text
src/
├── app/          # Root App, Providers, Router, and navigation config
├── components/   # Reusable UI primitives, layouts, car cards, booking & dashboard widgets
├── features/     # Domain modules (auth, home, vehicles, search, bookings, payments, customers, providers, admin, reviews, support)
├── context/      # Cross-cutting global contexts (Theme, Currency, Notifications)
├── hooks/        # Reusable custom hooks
├── services/     # HTTP client abstraction, local storage wrapper, notification helper
├── data/         # Seed data for vehicles, users, bookings, categories, locations, reviews
├── utils/        # Pure formatting, pricing, date, and validation helpers
└── styles/       # Design tokens, reset, typography, animations, and responsive CSS
```

## State & Persistence

- Domain state is managed via React Context (`AuthContext`, `VehicleContext`, `BookingContext`, `ThemeContext`, `CurrencyContext`, `NotificationContext`).
- Seed data hydrates `localStorage` via `storageService` so created vehicles, bookings, reviews, and profile edits persist across browser reloads.
