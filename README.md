# Medical Appointment Booking

(StayHealthy)

StayHealthy is a healthcare platform that connects patients with doctors
anytime, anywhere, built for remote and underserved communities.

This repository contains the complete StayHealthy React application
(IBM Front-End Developer capstone), built on top of the course starter code
(`Landing_Page/`).

## Project name

**StayHealthy** - a patient/doctor platform with appointment booking,
authentication, doctor search, reviews and profile management.

## Setup instructions

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Start the small back-end API (registration, login, doctors, appointments):

   ```bash
   node server/api.cjs     # http://127.0.0.1:4000
   ```

3. Start the React front-end:

   ```bash
   npm run dev             # http://127.0.0.1:5173
   ```

4. Open http://127.0.0.1:5173 and create an account from **Sign Up**.

## Production build

```bash
npm run build             # output in dist/
```

## Structure

```
src/
├── App.jsx                 # Navbar + application-wide Notification + routes
├── AppRoutes.jsx
├── api.js
├── components/             # Navbar, EventCard-style UI pieces:
│   ├── Navbar.jsx          # Appointments / Login / Sign Up / Logout
│   ├── Notification.jsx
│   ├── FindDoctorSearch.jsx
│   ├── AppointmentFormIC.jsx
│   ├── AppointmentForm.jsx
│   ├── DoctorCard.jsx
│   ├── GiveReviews.jsx
│   └── ProfileCard.jsx
├── context/AuthContext.jsx # session state
└── pages/                  # Home, Login, Sign_Up, Appointments, Profile
server/api.cjs              # Node API used by the front-end
screenshots/                # submission screenshots
docs/                       # build output, curl evidence, patient report
Landing_Page/               # original starter-code landing page
```
