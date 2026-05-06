# Visa Campus — Educational Consultancy Website

A full-stack MERN (MongoDB, Express, React, Node.js) website for **Visa Campus Educational Consultancy**.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS 4 |
| Backend | Node.js, Express 4 |
| Database | MongoDB, Mongoose |
| Auth | JWT (JSON Web Tokens) |
| Animations | Framer Motion, Swiper |
| Icons | React Icons (Heroicons) |
| HTTP | Axios |
| Notifications | React Hot Toast |

## 📁 Project Structure

```
Project-2/
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable components (ProtectedRoute)
│   │   ├── context/            # AuthContext
│   │   ├── layouts/            # Navbar, Footer, PublicLayout, AdminLayout
│   │   ├── pages/
│   │   │   ├── public/         # Home, About, Services, Universities, Contact, FAQ
│   │   │   └── admin/          # Dashboard, ManageUniversities, etc.
│   │   ├── services/           # Axios API layer
│   │   ├── App.jsx             # Router
│   │   ├── main.jsx            # Entry
│   │   └── index.css           # Design system
│   ├── index.html
│   ├── vite.config.js          # Vite + Tailwind + API proxy
│   └── package.json
├── server/                     # Express Backend
│   ├── config/                 # DB connection
│   ├── controllers/            # Route handlers (6 controllers)
│   ├── middleware/              # Auth (JWT) + Upload (Multer)
│   ├── models/                 # Mongoose schemas (6 models)
│   ├── routes/                 # API routes (6 route files)
│   ├── seeds/                  # Seed data script
│   ├── uploads/                # Uploaded images
│   ├── server.js               # Express entry point
│   └── package.json
├── .env.example
└── README.md
```

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally (or MongoDB Atlas URI)

### 1. Clone & Setup

```bash
cd Project-2
```

### 2. Start Backend

```bash
cd server
npm install
# Edit .env with your MongoDB URI if needed
npm run seed    # Seeds sample data (12 universities, admin user, etc.)
npm run dev     # Starts server on port 5000
```

### 3. Start Frontend

```bash
cd client
npm install
npm run dev     # Starts Vite dev server on port 5173
```

### 4. Open in Browser

- **Website**: http://localhost:5173
- **Admin Panel**: http://localhost:5173/admin/login

### Admin Credentials
```
Email:    admin@visacampus.com
Password: admin123
```

## 🔑 API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/login` | Public | Admin login |
| POST | `/api/auth/register` | Public | Register admin |
| GET | `/api/auth/me` | Private | Get current user |
| GET | `/api/universities` | Public | Search universities (with filters) |
| GET | `/api/universities/:id` | Public | University details |
| GET | `/api/universities/countries/list` | Public | List unique countries |
| POST/PUT/DELETE | `/api/universities` | Admin | CRUD operations |
| POST | `/api/contacts` | Public | Submit inquiry |
| GET | `/api/contacts` | Admin | View inquiries |
| GET | `/api/testimonials` | Public | Get testimonials |
| POST/PUT/DELETE | `/api/testimonials` | Admin | CRUD operations |
| GET | `/api/carousels` | Public | Get hero slides |
| POST/PUT/DELETE | `/api/carousels` | Admin | CRUD operations |
| POST | `/api/newsletters` | Public | Subscribe |
| GET | `/api/newsletters` | Admin | View subscribers |
| GET | `/api/dashboard/stats` | Admin | Dashboard statistics |

## 🎨 Design

- **Primary Color**: Orange (#F97316) 
- **Secondary Color**: Navy (#1E3A5F)
- **Font**: Inter + Playfair Display
- **Style**: Modern, responsive, with animations

## 🌱 Sample Data

The seed script (`npm run seed`) creates:
- 1 admin user
- 12 universities across 8 countries
- 5 student testimonials
- 3 hero carousel slides

## 📦 Build for Production

```bash
cd client
npm run build   # Creates dist/ folder
```

Serve the `client/dist` folder with any static server, and run the Express backend separately.
