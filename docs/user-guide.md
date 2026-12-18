# User Guide

## Renters (Customers)

1. Browse featured vehicles on `/` or open **Vehicles** (`/vehicles`) and **Search** (`/search`).
2. Filter by category, transmission, fuel type, seats, or maximum daily rate.
3. Open a vehicle card to inspect specifications, features, availability, and reviews.
4. Select pickup/return dates and locations, then click **Book Now** to proceed to checkout (`/booking/new/:vehicleId` -> `/payment/:bookingId`).
5. Track bookings, favorites, and notifications in your **Customer Dashboard** (`/customer/dashboard`).

## Fleet Owners (Providers)

1. Sign in with a provider account (`elena.vance@example.com` / `password123`).
2. View fleet KPIs and monthly earnings on `/provider/dashboard`.
3. Add new vehicles (`/vehicles/add`), edit details (`/vehicles/edit/:id`), and approve or decline incoming booking requests (`/provider/bookings`).

## Administrators

1. Sign in with the admin account (`admin@driveease.com` / `password123`).
2. Manage users, providers, vehicles, bookings, reviews, and global platform fees under `/admin/*`.
