# TripSphere

Travel Search, Hotel Inventory & Reservation Platform — local CRUD prototype.

## Run
1. Extract the ZIP.
2. Open the project folder containing package.json in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Modules
Dashboard, Properties, Room Types, Availability, Rate Plans, Inventory Holds, Reservations, Guests, Payments, Cancellations, Refunds, Itinerary and Notifications.

## API
- GET/POST `/api/{module}`
- GET/PUT/DELETE `/api/{module}/{id}`
- GET `/api/dashboard`

Module keys: properties, rooms, availability, rates, holds, reservations, guests, payments, cancellations, refunds, itinerary, notifications.

## Limitations
This is a starter prototype using in-memory sample data. Data resets when the server restarts. No PostgreSQL, authentication/RBAC, real payment or refund gateway, hotel-provider integration, live availability, inventory concurrency locking, Python pricing/search service, automated test suite, Docker, CI/CD or production deployment is included. Use synthetic data only.
# Tripsphere
# Tripsphere
