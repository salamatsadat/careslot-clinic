# CareSlot Clinic – Clinic Appointment Booking Website

Web Engineering Lab Semester Project (Topic 5) – Lahore Garrison University, BSSE Fall 2026

## Run locally

```
npm install
npm run dev
```

Open the link shown in the terminal (usually http://localhost:5173).

## Build for deployment

```
npm run build
```

Upload the `dist` folder to Netlify, Vercel, or publish it with GitHub Pages.
(The site uses HashRouter and `base: './'`, so it works on GitHub Pages without extra setup.)

## Links (fill these in before submitting)

- Git repository: https://github.com/salamatsadat/careslot-clinic
- Live site: https://papaya-blancmange-37e2ec.netlify.app

## Login

No login is needed. Use only dummy data in the booking form (phone format 03001234567).

## Tech used

React 18 (Vite), React Router 6, Context API, Bootstrap 5, fetch + async/await, localStorage.

## Pages (7)

Home, Doctors, Doctor Profile, Book Appointment, My Appointments, Contact, 404.

## Components (12)

Navbar, Footer, PageHeader, Loader, ErrorMessage, EmptyState, Avatar, DoctorCard, SearchBar, SpecialtyFilter, SlotPicker, AppointmentCard.

## Where each requirement is

- Global state (Context): `src/context/AppointmentContext.jsx`
- Custom hook: `src/hooks/useFetch.js` (fetch, loading, error)
- Data: `public/data/doctors.json`
- Controlled form + validation: `src/pages/BookAppointment.jsx`
