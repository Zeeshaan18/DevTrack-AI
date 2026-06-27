# ⚡ DevTrack AI - Developer Career & Portfolio Operating System

DevTrack AI is a production-ready, modern full-stack MERN (MongoDB, Express, React 19, Node.js) web application designed for developers to manage their software projects, simulate AI-driven mock technical interviews, upload and preview resumes, track job applications, and showcase their developer portfolios.

![DevTrack AI Banner](https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80)

## 🚀 Key Features

- **🛡️ Authentication & Security**: JWT authentication in HTTP-only cookies, password hashing with bcryptjs, Express validator, Helmet, CORS, and rate-limiting.
- **📊 Developer Overview Dashboard**: High-impact metric cards (Total Projects, Portfolio Views, Resumes Uploaded, Interview Scores) with interactive Recharts activity graphs.
- **📁 Projects Showcase Module**: Full CRUD operations for developer builds with technology stack filters, GitHub & live demo links, and screenshot management.
- **📄 Resume & Skill Parser**: PDF drag-and-drop file uploader with embedded PDF preview modal and automated skill extraction highlights.
- **🤖 AI Mock Technical Interview Simulator**: Role-specific question generator (Frontend, Backend, Fullstack, DevOps) with timed interactive quizzes, live AI feedback, and historic performance logs.
- **💼 Placement & Job Tracker**: Application status tracking (Applied, Screening, Interview, Offer, Rejected) with salary ranges, location tags, and recruiter notes.
- **🌐 Portfolio Profile Showcase**: Tabbed personal brand editor managing skills, work experience, education, certifications, and social media handles.
- **👑 Admin Panel**: Comprehensive platform analytics and user governance tables for account administration.
- **🎨 Modern Aesthetics**: Built with Tailwind CSS, dark mode toggling, glassmorphism UI cards, Google Fonts (Outfit & Inter), and fluid Framer Motion animations.

---

## 🛠️ Tech Stack & Dependencies

### Frontend (`client/`)
- **Core**: React 19, Vite
- **Styling & UI**: Tailwind CSS, Lucide React Icons, Framer Motion animations
- **Routing & State**: React Router DOM v6, Context API (`AuthContext`, `ThemeContext`)
- **Data & Charts**: Axios, Recharts, React Hook Form, React Hot Toast

### Backend (`server/`)
- **Core**: Node.js, Express.js (MVC architecture)
- **Database**: MongoDB Atlas with Mongoose schemas
- **Auth & Security**: JWT (`jsonwebtoken`), `bcryptjs`, `cookie-parser`, `helmet`, `cors`, `express-rate-limit`
- **Uploads & Tools**: `multer`, `cloudinary`, `express-validator`, `dotenv`

---

## 📦 Quick Start Guide

### 1. Installation
Run `npm install` at the root directory of the project. This will automatically install all dependencies for both `server` and `client` concurrently via `postinstall` hook.

```bash
npm install
```

### 2. Environment Setup
Create a `.env` file in the root or `server/` directory based on `.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/devtrack_ai
JWT_SECRET=devtrack_super_secret_jwt_key_2026_production
```

> *Note: If MongoDB Atlas or Cloudinary credentials are not provided, DevTrack AI seamlessly operates with built-in memory fallback mocks, ensuring zero-crash setup out of the box!*

### 3. Run Application
Spin up both backend API server and frontend Vite development environment simultaneously using a single command:

```bash
npm run dev
```

The application will be accessible at:
- **Frontend Client**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000/api`
