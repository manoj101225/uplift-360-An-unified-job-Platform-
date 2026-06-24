# 🚀 UpLift 360 — An Unified Job Platform

A full-stack Career & Citizen Empowerment Platform built with **FastAPI** (Python) and **React** (Vite).

---

## 📁 Project Structure

```
UpLift 360/
├── backend/           # FastAPI backend (Python)
│   ├── Dockerfile
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── crud.py
│   ├── database.py
│   ├── security.py
│   ├── routers/       # API route handlers
│   ├── utils/         # Helpers (email, scraper)
│   └── requirements.txt
├── frontend/          # React frontend (Vite)
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── src/
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## 🐳 Docker Setup (Recommended)

### Prerequisites
- [Docker](https://docs.docker.com/get-docker/) & [Docker Compose](https://docs.docker.com/compose/install/)

### Quick Start
```bash
# 1. Clone the repository
git clone https://github.com/manoj101225/uplift-360-An-unified-job-Platform-.git
cd uplift-360-An-unified-job-Platform-

# 2. Create backend environment file
cp backend/.env.example backend/.env
# Edit backend/.env with your actual credentials

# 3. Build and run all services
docker-compose up --build

# 4. Access the app
#    Frontend → http://localhost:3000
#    Backend API → http://localhost:8000
#    API Docs → http://localhost:8000/docs
```

### Stop Services
```bash
docker-compose down           # Stop containers
docker-compose down -v        # Stop & remove volumes (resets data)
```

---

## 💻 Local Development Setup

### 1. Backend (Python/FastAPI)
```bash
cd backend

# Create virtual environment
python -m venv .venv
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Create .env from template
cp .env.example .env
# Edit .env with your credentials

# Start the server
python -m uvicorn main:app --reload --port 8000
```
*Backend: `http://localhost:8000` · API Docs: `http://localhost:8000/docs`*

### 2. Frontend (React/Vite)
```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```
*Frontend: `http://localhost:5173`*

---

## 📧 Email Configuration

If emails fail (Error 535):
1. Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
2. Generate a new **16-character App Password**
3. Update `EMAIL_HOST_PASSWORD` in `backend/.env`
4. Restart the backend server

---

## 📄 Resume AI Analysis

The Resume Analyzer is optimized for FastAPI. Use text-based PDFs for the best matching results.

---

## 🔑 Demo Access

| Role | Username | Password |
|:-----|:---------|:---------|
| **Employer** | `demo_employer` (if seeded) | `demo123` |
| **User** | Register via the app | — |

---

## 🌟 Key Commands

| Action | Command | Directory |
|:-------|:--------|:----------|
| **Docker Start** | `docker-compose up --build` | `/` (root) |
| **Start Backend** | `python -m uvicorn main:app --reload` | `/backend` |
| **Start Frontend** | `npm run dev` | `/frontend` |
| **Install Backend Deps** | `pip install -r requirements.txt` | `/backend` |
| **Install Frontend Deps** | `npm install` | `/frontend` |

---

## 🛠️ Tech Stack

- **Backend**: Python, FastAPI, SQLAlchemy, SQLite, JWT Auth
- **Frontend**: React 19, Vite, React Router, Axios, i18next
- **DevOps**: Docker, Docker Compose, Nginx

---

*Built with ❤️ — Happy applies!*
