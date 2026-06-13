# AI & Robotics Summer Workshop - Children's Learning Landing Page

A modern, high-fidelity, responsive landing page for an educational platform, built using React (Vite) and Tailwind CSS v4, integrated with a secure Node.js/Express.js backend for enquiry validation and registrations.

---

## 🌟 Features

* **Kidrove-Inspired Aesthetics**: Playful layout, vibrant educational theme, custom Google Fonts (Fredoka, Outfit, Plus Jakarta Sans), smooth micro-animations, and rounded cards.
* **Sticky Navigation**: Smooth scroll links (`Details`, `Outcomes`, `Why Choose Us`, `FAQs`, `Enroll Now`).
* **Responsive Layout**: Designed mobile-first, rendering beautifully on smartphones, tablets, and high-res desktops.
* **Client-Side Form Validation**: Real-time error messages powered by `react-hook-form`.
* **API Integration**: Connected to Express backend via Axios client.
* **Celebration success modal**: Fired with `canvas-confetti` when a registration is successfully processed.
* **Graceful Database Fallback**: Express server connects to MongoDB, falling back seamlessly to an in-memory array if a connection string is not defined.

---

## 📂 Project Structure

```
Workshop/
├── frontend/               # React (Vite) App
│   ├── public/             # Static Assets (favicon, generated hero image)
│   ├── src/
│   │   ├── components/     # UI Parts (Navbar, Hero, Outcomes, FAQ, Form, SuccessModal)
│   │   ├── pages/          # Page layouts (Home.jsx)
│   │   ├── services/       # API interface (api.js)
│   │   ├── index.css       # Custom styling (Tailwind CSS v4 config)
│   │   └── App.jsx
│   └── vite.config.js
└── backend/                # Node.js/Express Server
    ├── config/             # DB Connection configuration
    ├── controllers/        # Business logic & field validations
    ├── models/             # Mongoose schemas
    ├── routes/             # Endpoint routing definitions
    └── server.js
```

---

## 🚀 Running Locally

### Prerequisites

* Node.js (v18 or above recommended)
* MongoDB (Optional. The server will run using a robust in-memory database simulation if MongoDB is not present).

---

### Step 1: Set Up and Run the Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables. Create a `.env` file (copying from `.env.example`):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/workshop_db
   NODE_ENV=development
   ```
   *Note: If you leave `MONGODB_URI` empty, the server will log a warning and run in **In-Memory Simulation Mode**.*

4. Launch the server in development mode:
   ```bash
   npm run dev
   ```
   The API will listen at `http://localhost:5000`.

---

### Step 2: Set Up and Run the Frontend

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch Vite development server:
   ```bash
   npm run dev
   ```
   The site will load at `http://localhost:5173/`.

---

## 📡 API Endpoints

### `POST /api/enquiry`

Submit a registration request.

* **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Enquiry submitted successfully",
    "data": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "createdAt": "2026-06-13T16:13:51.450Z"
    }
  }
  ```
* **Error Response (400 Bad Request)**:
  ```json
  {
    "success": false,
    "message": "Validation failed: Phone number must contain at least 10 digits"
  }
  ```

### `GET /api/enquiry`

Retrieve submitted registrations.

* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "count": 1,
    "data": [
      {
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "9876543210",
        "createdAt": "2026-06-13T16:13:51.450Z"
      }
    ]
  }
  ```

---

## ☁️ Deployment Instructions

### Frontend (Vercel)

Vite projects deploy seamlessly to Vercel. 

1. Install Vercel CLI globally or use the Vercel dashboard:
   ```bash
   npm i -g vercel
   vercel
   ```
2. Choose **Vite** default options.
3. Configure the environment variable in the Vercel Dashboard:
   - `VITE_API_URL`: Your deployed backend URL (e.g. `https://your-backend.onrender.com/api`).
4. Set Build command: `npm run build` and Output directory: `dist`.

### Backend (Render / Railway)

Express backends can be deployed to Render or Railway.

#### Render Deployment:
1. Create a new **Web Service** on Render connected to your Git repository.
2. Select root directory as `backend`.
3. Set **Build Command**: `npm install`
4. Set **Start Command**: `npm start`
5. Under Environment variables, configure:
   - `PORT`: `5000`
   - `MONGODB_URI`: Connect to a hosted database (e.g. MongoDB Atlas).
   - `NODE_ENV`: `production`

#### Railway Deployment:
1. Connect your repo to Railway.
2. Railway automatically detects `server.js` or `package.json` configurations.
3. Add environment variables `MONGODB_URI` and `PORT` in the dashboard.
