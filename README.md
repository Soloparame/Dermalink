# DermaLink MVP Frontend

This is a functional MVP frontend for **DermaLink**, a digital dermatology platform designed for accessibility. It demonstrates the core user flow including landing page, authentication, AI skin assessment simulation, consultation booking, and user dashboard.

## Tech Stack
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: React Router DOM

## Features
- **Landing Page**: Modern hero section, feature breakdown, and testimonials.
- **Authentication**: Simulated Login/Signup with "Guest Mode".
- **Skin Assessment**: Upload functionality with realistic loading states and mock AI results.
- **Consultation Request**: Form with validation and success feedback.
- **Dashboard**: User overview with mock data for recent assessments and routines.

## Project Structure
```
src/
├── components/     # Reusable UI components (Navbar, Footer, etc.)
├── layout/         # Main layout wrapper
├── pages/          # Application views
│   ├── Auth/       # Login/Signup
│   ├── Assessment  # AI Assessment Flow
│   ├── Consultation# Request Form
│   ├── Dashboard   # User Dashboard
│   └── LandingPage # Home
├── App.tsx         # Routing configuration
├── index.css       # Tailwind entry and global styles
└── main.tsx        # Entry point
```

## Running the Project

1. **Install Dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:5173` (or the URL shown in terminal).

## Backend Integration Guide (Future Steps)
To make this a fully functional full-stack application:

1. **Authentication**: Connect the Login form to Firebase Auth or a custom Node.js/Express `POST /api/login` endpoint.
2. **AI Analysis**: Replace the `setTimeout` in `Assessment.tsx` with a request to a Python/TensorFlow backend (e.g., sending the image via `FormData`).
3. **Database**: Store user profiles and assessment history in PostgreSQL or MongoDB.
4. **Payments**: Integrate Chapa or Telebirr API in the Dashboard payment placeholder.

## License
MIT License - DermaLink Demo
