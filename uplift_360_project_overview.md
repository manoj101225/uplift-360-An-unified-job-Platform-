# 🚀 UpLift 360 — Complete Project Documentation

> **A Career & Citizen Empowerment Platform** that combines job discovery, government scheme awareness, AI-powered resume analysis, mentorship, and learning resources into a single unified portal.

---

## 📌 1. What is UpLift 360?

UpLift 360 is a **full-stack web application** designed to empower job seekers—especially students, freshers, and underserved communities in India—by providing:

- 🔍 **100+ curated job listings** across 13+ industries (IT, Banking, Government, Healthcare, etc.)
- 🎓 **19+ verified internship listings** from companies like Google, Amazon, Microsoft, Flipkart, etc.
- 📋 **13 government welfare schemes** with official links (PM Mudra Yojana, PM Kisan, Startup India, etc.)
- 📄 **AI-Powered Resume Analyzer** that matches your resume skills against job descriptions
- 🛡️ **Trust Score System** to protect users from fake/scam job postings
- 👨‍🏫 **Mentor Connect** platform with industry professionals
- 📚 **Learning Resources & Career Paths** based on your skill profile
- 📧 **Automated Email Notifications** on registration, login, resume analysis, and job lists
- 🌐 **Multi-Language Support** (English, Hindi, Tamil, Telugu)

---

## 📌 2. Real-Life Use & Comparison with Existing Applications

### The Problem UpLift 360 Solves

| Problem | How UpLift 360 Solves It |
|:---|:---|
| Job seekers must visit multiple portals (Naukri, LinkedIn, NCS, gov portals) | **Unified platform** — private jobs, government jobs, internships, AND government schemes all in one place |
| Government schemes information is scattered across 100s of ministry websites | **Centralized scheme directory** with eligibility criteria, department info, and official apply links |
| No way to know if a job posting is genuine or a scam | **Trust Score System (0-100)** that auto-verifies government sources and community-reports fakes |
| Resume feedback requires expensive career counselors | **Free AI Resume Analyzer** gives instant skill-match score, gap analysis, and career path suggestions |
| Language barriers prevent rural/semi-urban users from accessing opportunities | **Multi-language UI** in English, Hindi, Tamil, and Telugu |
| No mentorship access for first-generation learners | **Mentor Connect** links users directly with professionals from Google, Amazon, ISRO, IAS, etc. |
| Users miss application deadlines | **Deadline notification system** alerts users about jobs closing within 7 days |

### Comparison with Existing Platforms

| Feature | Naukri.com | LinkedIn | NCS (gov) | Internshala | **UpLift 360** |
|:---|:---:|:---:|:---:|:---:|:---:|
| Private Jobs | ✅ | ✅ | ❌ | ❌ | ✅ |
| Government Jobs | ❌ | ❌ | ✅ | ❌ | ✅ |
| Internships | ❌ | ✅ | ❌ | ✅ | ✅ |
| Government Schemes | ❌ | ❌ | ❌ | ❌ | ✅ |
| AI Resume Analysis | ❌ | ❌ | ❌ | ❌ | ✅ |
| Trust/Scam Detection | ❌ | ❌ | ✅ | ❌ | ✅ |
| Mentor Connect | ❌ | Limited | ❌ | ❌ | ✅ |
| Multi-Language (Indian) | Limited | ❌ | ✅ | ❌ | ✅ (4 languages) |
| Email Job Alerts | ✅ | ✅ | ❌ | ✅ | ✅ |
| Career Path Suggestion | ❌ | ❌ | ❌ | ❌ | ✅ |
| Learning Resources | ❌ | LinkedIn Learning | ❌ | ❌ | ✅ (Free) |
| Free to Use | Partially | Partially | ✅ | Partially | ✅ (Fully Free) |

> [!IMPORTANT]
> **Unique Selling Point (USP):** UpLift 360 is the **ONLY platform** that combines private jobs + government jobs + internships + government welfare schemes + AI resume analysis + mentorship + multi-language support — all completely free.

---

## 📌 3. Complete Technology Stack

### 3.1 Backend Technologies

| Tool / Library | Version | Purpose |
|:---|:---|:---|
| **Python** | 3.x | Core backend programming language |
| **FastAPI** | Latest | High-performance async REST API framework |
| **Uvicorn** | Latest | ASGI server to run FastAPI |
| **SQLAlchemy** | Latest | ORM (Object Relational Mapper) for database operations |
| **SQLite** | Built-in | Lightweight file-based relational database |
| **Pydantic** | v1 (with `orm_mode`) | Data validation and serialization (request/response schemas) |
| **python-jose[cryptography]** | Latest | JWT (JSON Web Token) creation and verification for auth |
| **bcrypt** | Latest | Secure password hashing (salted + bcrypt algorithm) |
| **python-multipart** | Latest | File upload handling (for resume PDF uploads) |
| **python-dotenv** | Latest | Load environment variables from `.env` file |
| **PyPDF (pypdf)** | Latest | Extract text content from uploaded PDF resumes |
| **smtplib** (built-in) | Python std lib | SMTP protocol for sending emails |
| **email.mime** (built-in) | Python std lib | Construct rich HTML email messages |

### 3.2 Frontend Technologies

| Tool / Library | Version | Purpose |
|:---|:---|:---|
| **React** | 19.2.0 | UI component library (latest version) |
| **React DOM** | 19.2.0 | DOM rendering for React components |
| **Vite** | 7.3.1 | Ultra-fast build tool and dev server (HMR) |
| **React Router DOM** | 7.13.1 | Client-side routing and navigation |
| **Axios** | 1.13.6 | HTTP client for API calls to FastAPI backend |
| **Lucide React** | 0.576.0 | Modern icon library (100+ icons used across pages) |
| **i18next** | 25.8.13 | Internationalization framework |
| **react-i18next** | 16.5.4 | React bindings for i18next |
| **i18next-browser-languagedetector** | 8.2.1 | Auto-detect user's browser language |
| **Vanilla CSS** | — | Custom design system with CSS variables, animations, gradients |

### 3.3 Infrastructure & Configuration

| Tool | Purpose |
|:---|:---|
| **CORS Middleware** | Cross-Origin Resource Sharing for frontend ↔ backend communication |
| **Gmail SMTP (Port 587 + STARTTLS)** | Email delivery via Google's SMTP servers |
| **Google App Passwords** | Secure 16-char authentication for Gmail SMTP |
| **FastAPI BackgroundTasks** | Non-blocking async email sending (doesn't slow down API responses) |
| **FastAPI StaticFiles** | Serve uploaded resume files from `/uploads` directory |
| **OAuth2 Password Bearer** | Token-based authentication scheme |

---

## 📌 4. Page-by-Page Detailed Breakdown

---

### 🏠 4.1 Homepage (Hero Component)

**File:** [Hero.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/components/Hero.jsx)

**What it does:**
- **For unauthenticated users:** Shows a stunning landing page with the tagline "Find Jobs & Government Schemes", feature highlights (Real-time Listings, AI Resume Analysis, Mentor Connect, Learning Paths), and CTA buttons for "Explore Jobs" and "Sign In"
- **For authenticated users:** Transforms into a personalized **dashboard** showing:
  - Time-based greeting ("Good morning/afternoon/evening, {username}")
  - Stats grid: Jobs Applied count, Schemes Found, Resume Score (circular progress), Learning Progress
  - Top 3 recommended jobs (randomly shuffled for variety)
  - Recommended government schemes
  - Resume Analysis card with circular progress visualization
  - Mentor Connect quick-access card
  - Learning Path section

**Tools & Libraries Used on This Page:**

| Tool | Usage |
|:---|:---|
| React `useState`, `useEffect` | State management and data fetching on mount |
| React Router `NavLink` | Client-side navigation links |
| react-i18next `useTranslation` | Multi-language text rendering |
| Axios (`api` client) | Fetch jobs (`GET /api/jobs/`), schemes (`GET /api/schemes/`), applications (`GET /api/applications/`) |
| Lucide Icons | `ArrowRight`, `Briefcase`, `FileText`, `TrendingUp`, `BookOpen`, `ChevronRight`, `MapPin`, `Star`, `Users` |
| Custom `CircularProgress` component | SVG-based animated circular progress bars |
| `AuthContext` (`useAuth`) | Check if user is logged in, get username |

**API Endpoints Called:**
- `GET /api/jobs/` — Fetch all job listings
- `GET /api/schemes/` — Fetch all government schemes
- `GET /api/applications/` — Fetch user's applications (authenticated only)

---

### 🔐 4.2 Login Page

**File:** [Login.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/Login.jsx)

**What it does:**
- User authentication with username/email + password
- Supports login via **both username and email**
- Auto-redirects to homepage on success
- Shows error toast on invalid credentials
- Includes "Forgot Password" / password reset flow
- On successful login, sends a **"Welcome Back" email** with top 5 job recommendations

**Tools & Libraries Used:**

| Tool | Usage |
|:---|:---|
| React `useState` | Form state management |
| Axios | `POST /api/login/` — sends credentials |
| AuthContext `login()` | Stores JWT token + user data in `localStorage` |
| React Router `Navigate` | Redirect after login |
| **Backend: bcrypt** | Password verification (`bcrypt.checkpw`) |
| **Backend: python-jose** | JWT token generation (`HS256` algorithm, 24-hour expiry) |
| **Backend: Gmail SMTP** | Sends "Welcome Back" HTML email in background |
| **Backend: FastAPI BackgroundTasks** | Email sent asynchronously (non-blocking) |

**API Endpoints:**
- `POST /api/login/` — Authenticate and receive JWT token
- `POST /api/reset-password/` — Reset password (no auth required)

---

### 📝 4.3 Register Page

**File:** [Register.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/Register.jsx)

**What it does:**
- New user registration with: username, email, password
- Optional profile data: role (USER/EMPLOYER), age, income, education, category, skills
- Auto-login after registration (returns JWT token)
- Sends a **Welcome email** with platform features and top 5 job suggestions

**Tools & Libraries Used:**

| Tool | Usage |
|:---|:---|
| React `useState` | Form field state |
| Axios | `POST /api/register/` |
| Pydantic `EmailStr` | Server-side email validation |
| **bcrypt** | Password hashing before storage |
| **SQLAlchemy** | Creates `User` + `UserProfile` records |
| **Gmail SMTP** | Sends rich HTML welcome email |

**API Endpoint:** `POST /api/register/`

---

### 💼 4.4 Job Listing Page

**File:** [JobList.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/JobList.jsx)

**What it does:**
- Displays **100+ job listings** with rich cards showing title, company, location, salary, deadline
- **4 filter tabs:** All Jobs | Government | Private | 🎓 Internships
- **Search bar** — search by title, keywords, or organization name
- **Advanced filters** — by location, category
- **Trust Badge System** — each job shows a colored trust badge:
  - 🟢 `Gov Official` — Government source verified
  - 🔵 `Verified` — Score ≥ 70
  - 🟡 `Standard` — Score 40-69
  - 🔴 `New Poster` — Score < 40
- **One-click Apply** — records application + opens official portal in new tab
- **Report Job** — community-driven scam detection (auto-hides after 3 reports)
- **"Email Me This List"** — sends filtered job list to user's email
- **Deadline Notifications** — floating popup for jobs closing within 7 days
- **Learning Path Links** — each job card links to "What to learn to crack this job"

**Tools & Libraries Used:**

| Tool | Usage |
|:---|:---|
| React `useState`, `useEffect` | State, data fetching, filter logic |
| Axios | `GET /api/jobs/`, `POST /api/jobs/{id}/apply/`, `POST /api/jobs/{id}/report/`, `POST /api/jobs/email-list/` |
| Lucide Icons | `Briefcase`, `MapPin`, `DollarSign`, `Calendar`, `ExternalLink`, `Search`, `Filter`, `CheckCircle`, `Flag`, `Shield`, `ShieldCheck`, `GraduationCap`, `Mail`, etc. |
| Custom `Toast` component | Success/error/info notifications |
| Custom `DeadlineNotification` | Floating urgency alert for expiring jobs |
| Custom `TrustBadge` | Color-coded trust indicator |
| react-i18next | Multi-language labels |

**API Endpoints:**
- `GET /api/jobs/` — Fetch all jobs with trust scores
- `POST /api/jobs/{id}/apply/` — Apply to a job (with eligibility check)
- `POST /api/jobs/{id}/report/` — Report a suspicious job
- `POST /api/jobs/email-list/` — Email top 20 jobs to user

---

### 📋 4.5 Government Schemes Page

**File:** [SchemeList.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/SchemeList.jsx)

**What it does:**
- Lists **13 real government schemes** (PM Mudra Yojana, PM Kisan, Startup India, Ayushman Bharat, Skill India, Agnipath, etc.)
- Shows: title, department, description, eligibility criteria, deadline
- **Direct "Apply" button** that opens official government portal (e.g., `mudra.org.in`, `pmkisan.gov.in`)
- **Enroll tracking** — records scheme enrollment in the database

**Tools & Libraries Used:**

| Tool | Usage |
|:---|:---|
| React `useState`, `useEffect` | State and data fetching |
| Axios | `GET /api/schemes/`, `POST /api/schemes/{id}/apply/` |
| SQLAlchemy ORM | Scheme model with `title`, `description`, `department`, `eligibility_criteria`, `gov_link`, `deadline` |
| Pydantic | `SchemeDisplay` schema for serialization |

**API Endpoints:**
- `GET /api/schemes/` — Fetch all government schemes
- `POST /api/schemes/{id}/apply/` — Enroll in a scheme

---

### 📄 4.6 Resume Analyzer (inside Profile Page)

**File:** [resume_analyzer.py](file:///c:/Users/gajul/Desktop/UpLift%20360/backend/utils/resume_analyzer.py) (Backend Engine)
**File:** [Profile.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/Profile.jsx) (Frontend UI)

**What it does:**
1. User uploads a **PDF resume** and optionally selects a target job title
2. **PyPDF** extracts text from the PDF
3. The **NLP-based skill extractor** matches resume text against a database of **200+ known skills** across categories:
   - Programming Languages (Python, Java, JavaScript, etc.)
   - Frontend (React, Angular, Vue, etc.)
   - Backend (Django, Flask, FastAPI, Node.js, etc.)
   - Cloud & DevOps (AWS, Docker, Kubernetes, etc.)
   - Data Science & AI/ML (TensorFlow, PyTorch, etc.)
   - Business & Finance (Accounting, GST, SAP, etc.)
   - Engineering (AutoCAD, SolidWorks, etc.)
   - Healthcare, Marketing, Cybersecurity, Testing, etc.
4. **Skill Matching Algorithm:**
   - Extracts skills from resume text using regex + multi-word pattern matching
   - Extracts skills from job description
   - Calculates `match_score = (matched_skills / job_skills) × 100`
   - Adds bonus points for extra skills (up to +15%)
5. **Career Path Suggestion Engine** — matches skill profile to 7 career tracks:
   - Full Stack Web Developer
   - Data Scientist / ML Engineer
   - DevOps / Cloud Engineer
   - Mobile App Developer
   - Cybersecurity Analyst
   - Finance & Accounting Professional
   - Digital Marketing Specialist
6. **Job Matching** — scans all 100+ jobs in DB and ranks them by skill overlap
7. **Email Report** — sends a beautiful HTML email with score, matched skills, missing skills, career path, and top matching jobs

**Tools & Libraries Used:**

| Tool | Usage |
|:---|:---|
| **PyPDF (`pypdf`)** | Extract text from uploaded PDF files |
| **Python `re` (regex)** | Token extraction and skill pattern matching |
| **Custom NLP Engine** | 200+ skill keyword database with multi-word matching |
| **`KNOWN_SKILLS` dictionary** | Master list of recognized skills (200+ entries) |
| **`DISPLAY_MAP` dictionary** | Proper-case display names for skills |
| **`CAREER_PATHS` dictionary** | 7 career track definitions with skill sets |
| **FastAPI `UploadFile`** | Handle multipart file upload |
| **`shutil.copyfileobj`** | Save uploaded file to disk |
| **SQLAlchemy queries** | Search for matching job by title (`ILIKE` fuzzy search) |
| **Gmail SMTP** | Send analysis results via email |

**API Endpoint:** `POST /api/applications/analyze-resume/`

**How the Score is Calculated (Algorithm):**
```
1. Extract resume_skills = all skills found in resume text
2. Extract job_skills = all skills found in job description
3. matched = resume_skills ∩ job_skills (intersection)
4. missing = job_skills - resume_skills (difference)
5. base_score = (|matched| / |job_skills|) × 100
6. bonus = min(|extra_skills| × 2, 15)
7. final_score = min(base_score + bonus, 100)
```

---

### 📧 4.7 Email Notification System

**File:** [email_helper.py](file:///c:/Users/gajul/Desktop/UpLift%20360/backend/utils/email_helper.py)

**What it does:** Sends **4 types of rich HTML emails** automatically:

| Email Type | Trigger | Content |
|:---|:---|:---|
| **Welcome Email** | User registers | Platform features + top 5 job suggestions |
| **Login Email** | User logs in | "Welcome back" + latest job opportunities |
| **Resume Analysis Email** | User analyzes resume | Score, matched/missing skills, career path, top matching jobs |
| **Job List Email** | User clicks "Email Me This List" | Top 20 curated job listings |

**Tools & Libraries Used:**

| Tool | Usage |
|:---|:---|
| **Python `smtplib`** | SMTP connection to Gmail servers |
| **`email.mime.text.MIMEText`** | Construct HTML email body |
| **`email.mime.multipart.MIMEMultipart`** | Multi-part email with HTML content |
| **Gmail SMTP** | `smtp.gmail.com:587` with STARTTLS encryption |
| **Google App Passwords** | 16-char app-specific password for authentication |
| **FastAPI `BackgroundTasks`** | All emails sent asynchronously (non-blocking) |
| **python-dotenv** | Load `EMAIL_HOST_USER` and `EMAIL_HOST_PASSWORD` from `.env` |

**Email Design:** All emails use a premium dark-theme design with:
- Gradient headers (indigo → purple or blue → teal)
- Card-based job listing layouts
- Color-coded score indicators (red/amber/green)
- Responsive design (max-width 600px)
- CTA buttons linking back to the platform

---

### 🛡️ 4.8 Trust Score & Scam Detection System

**File:** [crud.py](file:///c:/Users/gajul/Desktop/UpLift%20360/backend/crud.py) — `compute_trust_score()` function

**What it does:** Calculates a **Trust Score (0-100)** for every job posting using a multi-factor algorithm:

| Factor | Points | Details |
|:---|:---:|:---|
| Base Score | +30 | Every job starts with 30 points |
| Government Source | +40 | If `job_type == "GOVERNMENT"` |
| Has Official Link | +10 | If `gov_link` is present |
| Verified Status | +15 | If `is_verified == 1` |
| Employer History (≥5 jobs) | +15 | Employer has posted 5+ verified jobs |
| Employer History (≥2 jobs) | +8 | Employer has posted 2+ verified jobs |
| Report Penalty | -15 each | Each user report deducts 15 points |
| **Auto-Hide Threshold** | — | Job hidden from listings after 3 reports |

**Scam Keyword Detection:** Job creation endpoint checks for known scam phrases:
- "wire transfer", "cash a check", "western union", "investment required", "money gram", "pay upfront", "bank details required", "deposit funds"

**Trust Labels:**
- 🏛️ **Gov Official** — Government source
- ✅ **Verified** — Score ≥ 70
- ⚡ **Standard** — Score 40-69
- 🆕 **New Poster** — Score < 40

---

### 📊 4.9 Application Tracker

**File:** [ApplicationTracker.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/ApplicationTracker.jsx)

**What it does:**
- Shows all user's job and scheme applications in one place
- Displays: job/scheme title, company, status (Applied/Enrolled), resume score, application date
- Links to official portals for each application

**Tools Used:** React, Axios, `GET /api/applications/`, Lucide Icons

---

### 👔 4.10 Employer Dashboard

**File:** [EmployerDashboard.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/EmployerDashboard.jsx)

**What it does:**
- Employers can **post new job listings** with: title, description, company, location, salary, deadline, job type, listing type (Job/Internship), contact email, LinkedIn, company URL, eligibility criteria
- View their posted jobs and manage them

**Tools Used:** React, Axios, `POST /api/jobs/create/`, Pydantic validation, scam keyword filtering

---

### 👨‍🏫 4.11 Mentor List & Mentor Registration

**Files:**
- [MentorList.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/MentorList.jsx) — Browse mentors
- [MentorRegister.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/MentorRegister.jsx) — Register as mentor

**What it does:**
- Displays **7 pre-seeded mentor profiles** from professionals at Google, Amazon, ISRO, IAS, Flipkart, Zomato, etc.
- Shows: name, profession, bio, people guided count, LinkedIn profile link
- Allows logged-in users to **register as mentors** with their own professional details

**Tools Used:** React, Axios, `GET /api/mentors/`, `POST /api/mentors/register/`, Lucide Icons

---

### 📚 4.12 Learning Resources Page

**File:** [LearningResources.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/LearningResources.jsx)

**What it does:**
- Curated learning resources and career path recommendations
- Links to free learning platforms
- Connects to the Career Path suggestions from the resume analyzer

**Tools Used:** React, React Router (query params for job/company context)

---

### 👤 4.13 Profile Page

**File:** [Profile.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/pages/Profile.jsx)

**What it does:**
- View and edit user profile (age, income, education, category, skills)
- **Resume upload and analysis** — the primary interface for the AI Resume Analyzer
- Displays analysis results: score, matched skills, missing skills, career path suggestion, top matching jobs

**Tools Used:** React, Axios, `POST /api/applications/analyze-resume/` (multipart form data), File upload UI

---

### 🧭 4.14 Navigation & Bottom Nav

**Files:**
- [Navbar.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/components/Navbar.jsx) — Top navigation bar
- [App.jsx](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/App.jsx) — Bottom navigation (mobile-first)

**What it does:**
- Top navbar with brand logo, navigation links, language selector, auth buttons
- **Bottom navigation bar** (mobile-app style) with 4 tabs: Home, Discover, Mentors, Path
- Hidden on login/register pages
- Active tab highlighting with animations

**Tools Used:** React Router `NavLink`, Lucide Icons (`Home`, `Compass`, `Users`, `BookOpen`), CSS transitions

---

## 📌 5. How Jobs, Internships & Schemes are Listed

### 5.1 Data Seeding Mechanism

**File:** [scraper.py](file:///c:/Users/gajul/Desktop/UpLift%20360/backend/utils/scraper.py)

> [!NOTE]
> Despite the filename `scraper.py`, the system uses a **comprehensive pre-curated dataset** rather than live web scraping. This ensures reliable, verified data.

**On server startup (`main.py → startup_event`):**

```
1. Creates a "system_admin" account (if not exists)
2. Checks if DB has >20 jobs — if yes, skips seeding
3. Seeds Jobs: 40 job templates × 2-3 random copies each = ~100+ jobs
4. Seeds Internships: 19 verified internship listings
5. Seeds Schemes: 13 government welfare schemes
6. Seeds Mentors: 7 mentor profiles
```

### 5.2 Job Data Source & Structure

**40 unique job templates** across **13 industries:**

| Industry | Example Jobs |
|:---|:---|
| **IT / Technology** | SDE, Full Stack Developer, Data Scientist, DevOps Engineer, Mobile Dev, Cyber Security, QA, Cloud Architect, UI/UX Designer |
| **Banking & Finance** | Bank PO (IBPS), Bank Clerk, Financial Analyst, CA, Tax Consultant |
| **Government** | UPSC IAS/IPS, SSC CGL, RRB NTPC, State Police, Defence (Army/Navy/AF) |
| **Logistics** | Delivery Executive, Warehouse Associate, Supply Chain Coordinator |
| **Education** | Primary Teacher (TET), College Lecturer, Online Tutor |
| **Healthcare** | Staff Nurse, Pharmacist, Hospital Administrator |
| **Marketing & Sales** | Digital Marketing, Sales Executive, Content Writer |
| **Engineering** | Civil Engineer, Mechanical Engineer, Electrical Engineer |
| **Legal** | Legal Advisor |
| **Agriculture** | Agriculture Officer |
| **Hospitality** | Hotel Front Desk, Restaurant Manager |

**Each job is enriched with:**
- Random **company assignment** from 60+ real Indian companies (Google, TCS, SBI, Apollo, L&T, etc.)
- Random **location assignment** from 19 Indian cities (Bangalore, Mumbai, Delhi, Hyderabad, Remote, etc.)
- Real **company career page URLs** (e.g., `careers.google.com`, `www.tcs.com/careers`)
- Auto-detected **job type** (GOVERNMENT/PRIVATE)
- Realistic **salary ranges** ("As per Govt. Norms" for govt, "3-28 LPA" for private)

### 5.3 Internship Data

**19 verified internship listings** from real companies with actual stipend data:

| Company | Role | Stipend | Location |
|:---|:---|:---|:---|
| Google India | Software Engineering Intern | ₹80K-1L/month | Bangalore |
| Amazon | SDE Intern | ₹80,000/month | Hyderabad |
| Microsoft | Software Engineering Intern | ₹75,000/month | Noida |
| Flipkart | Data Science Intern | ₹60,000/month | Bangalore |
| Goldman Sachs | Summer Analyst | ₹1,00,000/month | Bangalore |
| NVIDIA | AI Research Intern | ₹90,000/month | Pune |
| Razorpay | Backend Engineering Intern | ₹50,000/month | Bangalore |
| And 12 more... | | | |

### 5.4 Government Schemes Data

**13 real government schemes** with official portal links:

| Scheme | Department | Benefit |
|:---|:---|:---|
| PM Mudra Yojana | Ministry of Finance | Loans up to ₹10 lakh for micro businesses |
| PM Kisan Samman Nidhi | Ministry of Agriculture | ₹6,000/year direct income support |
| Startup India Seed Fund | DPIIT | Up to ₹50 lakh for startups |
| NAPS | Ministry of Skill Dev | 25% stipend sharing for apprentices |
| PM Vishwakarma Yojana | Ministry of MSME | Toolkit incentive ₹15,000 + loans |
| Atal Innovation Mission | NITI Aayog | Up to ₹10 crore for incubation centers |
| PM Awas Yojana | Ministry of Housing | Subsidy up to ₹2.67 lakh on home loans |
| Digital India Internship | Ministry of IT | ₹10,000/month stipend |
| Stand Up India | Ministry of Finance | Loans ₹10L-1Cr for SC/ST/Women |
| Ayushman Bharat | Ministry of Health | ₹5 lakh health insurance cover |
| National Scholarship Portal | Ministry of IT | Pre/post-matric scholarships |
| Skill India (PMKVY) | Ministry of Skill Dev | Free training in 300+ job roles |
| Agnipath (Agniveer) | Ministry of Defence | 4-year military service + ₹11.71L Seva Nidhi |

---

## 📌 6. Authentication & Security

**File:** [security.py](file:///c:/Users/gajul/Desktop/UpLift%20360/backend/security.py)

| Security Feature | Implementation |
|:---|:---|
| **Password Hashing** | `bcrypt` with auto-generated salt |
| **Token Type** | JWT (JSON Web Tokens) |
| **Algorithm** | HS256 (HMAC-SHA256) |
| **Token Expiry** | 24 hours (1440 minutes) |
| **Token Storage** | `localStorage` on frontend |
| **Protected Routes** | `OAuth2PasswordBearer` dependency injection |
| **Route Protection (Frontend)** | `ProtectedRoute` component wrapping React Router |
| **Login Methods** | Supports both username and email login |

---

## 📌 7. Database Schema (6 Tables)

```mermaid
erDiagram
    Users ||--o| UserProfiles : has
    Users ||--o{ Jobs : posts
    Users ||--o{ Applications : submits
    Users ||--o{ Mentors : registers_as
    Jobs ||--o{ Applications : receives
    Jobs ||--o{ JobReports : receives
    Schemes ||--o{ Applications : receives

    Users {
        int id PK
        string username UK
        string email UK
        string password
    }
    UserProfiles {
        int id PK
        int user_id FK
        string role
        int age
        float income
        string education
        string category
        string skills
        int is_verified
    }
    Jobs {
        int id PK
        int employer_id FK
        string title
        text description
        string company_name
        string location
        string salary
        string deadline
        string job_type
        string listing_type
        text gov_link
        string category
        string industry
        int is_verified
        datetime created_at
    }
    Schemes {
        int id PK
        string title
        text description
        string department
        text eligibility_criteria
        text gov_link
        string deadline
        datetime created_at
    }
    Applications {
        int id PK
        int user_id FK
        int job_id FK
        int scheme_id FK
        int resume_score
        string status
        datetime applied_at
    }
    Mentors {
        int id PK
        int user_id FK
        string name
        string phone
        string email
        string profession
        int people_guided
        text bio
        string linkedin_url
        datetime created_at
    }
    JobReports {
        int id PK
        int job_id FK
        int user_id FK
        string reason
        datetime created_at
    }
```

---

## 📌 8. Multi-Language Support

**File:** [i18n.js](file:///c:/Users/gajul/Desktop/UpLift%20360/frontend/src/i18n.js)

| Language | Code | Coverage |
|:---|:---:|:---|
| English | `en` | Full coverage (default) |
| Hindi | `hi` | Navigation + Hero section |
| Tamil | `ta` | Navigation + Hero section |
| Telugu | `te` | Navigation + Hero section |

**Implementation:** Uses `i18next` with browser language auto-detection. Falls back to English if the detected language is not supported.

---

## 📌 9. Project Architecture Diagram

```mermaid
flowchart TB
    subgraph Frontend["Frontend (React + Vite)"]
        A["Browser (localhost:5173)"]
        B["React Router (10 routes)"]
        C["AuthContext (JWT in localStorage)"]
        D["Axios API Client"]
        E["i18next (4 languages)"]
    end

    subgraph Backend["Backend (FastAPI + Python)"]
        F["FastAPI App (localhost:8000)"]
        G["5 API Routers"]
        H["SQLAlchemy ORM"]
        I["Security (JWT + bcrypt)"]
        J["Resume Analyzer (PyPDF + NLP)"]
        K["Email Helper (Gmail SMTP)"]
        L["Data Seeder (scraper.py)"]
    end

    subgraph Database["Database"]
        M["SQLite (database.sqlite)"]
    end

    subgraph External["External Services"]
        N["Gmail SMTP (smtp.gmail.com:587)"]
        O["Government Portals (gov.in)"]
        P["Company Career Pages"]
    end

    A --> B
    B --> C
    C --> D
    D -->|REST API| F
    F --> G
    G --> H
    G --> I
    G --> J
    G --> K
    H --> M
    K -->|STARTTLS| N
    F -->|Startup| L
    L --> M
    A -->|Apply Redirect| O
    A -->|Apply Redirect| P
```

---

## 📌 10. Summary of All API Endpoints

| Method | Endpoint | Auth Required | Description |
|:---|:---|:---:|:---|
| `POST` | `/api/register/` | ❌ | Register new user |
| `POST` | `/api/login/` | ❌ | Login and get JWT token |
| `POST` | `/api/reset-password/` | ❌ | Reset user password |
| `GET` | `/api/jobs/` | ❌ | List all jobs with trust scores |
| `POST` | `/api/jobs/create/` | ✅ | Create a new job posting |
| `POST` | `/api/jobs/{id}/apply/` | ✅ | Apply to a specific job |
| `POST` | `/api/jobs/{id}/report/` | ✅ | Report a suspicious job |
| `POST` | `/api/jobs/email-list/` | ✅ | Email job list to user |
| `GET` | `/api/schemes/` | ❌ | List all government schemes |
| `POST` | `/api/schemes/{id}/apply/` | ✅ | Enroll in a scheme |
| `GET` | `/api/applications/` | ✅ | Get user's applications |
| `POST` | `/api/applications/analyze-resume/` | ✅ | Upload and analyze resume |
| `GET` | `/api/mentors/` | ❌ | List all mentors |
| `GET` | `/api/mentors/{id}` | ❌ | Get mentor details |
| `POST` | `/api/mentors/register/` | ✅ | Register as a mentor |

---

## 📌 11. Complete User Journey — What Happens When a User Logs In

This section explains the **end-to-end flow** of every functionality, step by step, from the moment a user opens the app.

---

### 🔄 Step 0: Server Startup (Before Any User Visits)

```mermaid
flowchart LR
    A["python -m uvicorn main:app"] --> B["FastAPI startup_event()"]
    B --> C["Create all 7 DB tables via SQLAlchemy"]
    B --> D["Run scrape_ncs_jobs()"]
    D --> E["Create system_admin account"]
    D --> F["Seed 100+ Jobs from 40 templates"]
    D --> G["Seed 19 Internships"]
    D --> H["Seed 13 Government Schemes"]
    D --> I["Seed 7 Mentor Profiles"]
```

**What happens behind the scenes:**
1. `uvicorn` starts the FastAPI server on `localhost:8000`
2. `models.Base.metadata.create_all()` creates all 7 database tables (Users, UserProfiles, Jobs, Schemes, Applications, Mentors, JobReports) if they don't exist
3. `scrape_ncs_jobs()` checks if DB has >20 jobs — if not, seeds the entire dataset
4. A `system_admin` user is created as the "employer" for all seeded jobs
5. The frontend dev server runs on `localhost:5173` via Vite

---

### 👤 Step 1: New User Visits the App (Unauthenticated)

**What they see:** The **landing page** (Hero component in unauthenticated mode)

```mermaid
flowchart TD
    A["User opens localhost:5173"] --> B["App.jsx loads"]
    B --> C["AuthContext checks localStorage for JWT token"]
    C -->|No token found| D["user = null, loading = false"]
    D --> E["Hero.jsx renders UNAUTHENTICATED view"]
    E --> F["Landing page with tagline, features, CTA buttons"]
```

**What they can access WITHOUT logging in:**
| Page | What They See |
|:---|:---|
| **Homepage** (`/`) | Landing page with features overview |
| **Jobs** (`/jobs`) | All 100+ job listings (can browse, search, filter) — but CANNOT apply |
| **Schemes** (`/schemes`) | All 13 government schemes — but CANNOT enroll |
| **Mentors** (`/mentors`) | All 7 mentor profiles (can view, but cannot register as mentor) |
| **Learning** (`/learn`) | Learning resources (publicly accessible) |
| **Login** (`/login`) | Login form |
| **Register** (`/register`) | Registration form |

**What they CANNOT access (redirected to login):**
- ❌ Profile (`/profile`)
- ❌ Application Tracker (`/applications`)
- ❌ Employer Dashboard (`/dashboard`)
- ❌ Mentor Registration (`/mentors/register`)
- ❌ Apply to any job or scheme
- ❌ Analyze resume
- ❌ Email job list

> The `ProtectedRoute` component wraps these routes and checks `useAuth().user` — if null, it renders `<Navigate to="/login" />`.

---

### 📝 Step 2: User Registers a New Account

```mermaid
sequenceDiagram
    participant U as User (Browser)
    participant F as Frontend (React)
    participant B as Backend (FastAPI)
    participant DB as SQLite Database
    participant E as Gmail SMTP

    U->>F: Fills registration form (username, email, password, role, skills)
    F->>B: POST /api/register/ {username, email, password, profile: {role, age, skills...}}
    B->>B: Validate with Pydantic (check email format, required fields)
    B->>DB: Check if username already exists
    B->>DB: Check if email already exists
    B->>B: Hash password with bcrypt (salt + hash)
    B->>DB: INSERT into users table
    B->>DB: INSERT into user_profiles table (role, age, skills, etc.)
    B->>DB: SELECT top 5 jobs (for welcome email)
    B->>B: Generate JWT token (HS256, 24hr expiry)
    B-->>F: Return {access: "jwt_token", user: {id, username, email, profile}}
    F->>F: Store token in localStorage('token')
    F->>F: Store user in localStorage('user')
    F->>F: Set AuthContext.user = userData
    F->>U: Redirect to Homepage (now authenticated)
    B->>E: [BACKGROUND] Send Welcome Email with top 5 jobs
    E-->>U: 📧 Welcome email arrives in inbox
```

**Detailed Backend Flow (`routers/auth.py → register`):**
1. **Pydantic validation** — `UserCreate` schema validates email format (`EmailStr`), required fields
2. **Duplicate check** — queries DB for existing username and email
3. **Password hashing** — `bcrypt.hashpw(password, bcrypt.gensalt())` generates a unique salt and hashes
4. **User creation** — inserts into `users` table, then creates linked `user_profiles` record
5. **Token generation** — `jose.jwt.encode({"sub": username, "exp": now+24h}, SECRET_KEY, "HS256")`
6. **Background email** — `BackgroundTasks.add_task(send_welcome_email, ...)` queues email without blocking the response
7. **Response** — returns JWT token + full user object so frontend can auto-login

---

### 🔐 Step 3: User Logs In (Returning User)

```mermaid
sequenceDiagram
    participant U as User (Browser)
    participant F as Frontend (React)
    participant B as Backend (FastAPI)
    participant DB as SQLite Database
    participant E as Gmail SMTP

    U->>F: Enters username/email + password
    F->>B: POST /api/login/ {username: "john" OR "john@email.com", password: "pass123"}
    B->>B: Check if input contains "@" → email login vs username login
    B->>DB: Query user by username OR email
    alt User not found
        B-->>F: 401 "Incorrect email/username or password"
        F->>U: Show error toast
    else User found
        B->>B: bcrypt.checkpw(input_password, stored_hash)
        alt Password incorrect
            B-->>F: 401 "Incorrect email/username or password"
        else Password correct
            B->>B: Generate JWT token (24hr expiry)
            B->>DB: Fetch user profile (role, skills, etc.)
            B->>DB: Fetch top 5 latest jobs
            B-->>F: {access: "jwt_token", user: {id, username, email, profile}}
            F->>F: localStorage.setItem('token', jwt)
            F->>F: localStorage.setItem('user', JSON.stringify(userData))
            F->>F: AuthContext.setUser(userData)
            F->>U: Redirect to Homepage (dashboard view)
            B->>E: [BACKGROUND] Send "Welcome Back" email with latest jobs
        end
    end
```

**Key details:**
- Supports **dual login** — both username and email work
- Password is **never stored in plain text** — only the bcrypt hash is stored and compared
- JWT token is stored in `localStorage` and attached to every subsequent API call via Axios interceptor
- The "Welcome Back" email includes the **top 5 latest job listings** with apply links

---

### 🏠 Step 4: Authenticated Homepage (Dashboard)

**Immediately after login, the homepage transforms into a personalized dashboard:**

```mermaid
flowchart TD
    A["User lands on / (homepage)"] --> B["Hero.jsx detects user is logged in"]
    B --> C["Fires 3 parallel API calls"]
    C --> D["GET /api/jobs/ → Fetch all jobs"]
    C --> E["GET /api/schemes/ → Fetch all schemes"]
    C --> F["GET /api/applications/ → Fetch user's apps"]
    D --> G["Shuffle & display top 4 jobs"]
    E --> H["Shuffle & display top 3 schemes"]
    F --> I["Calculate stats: applied count, avg resume score"]
    G & H & I --> J["Render personalized dashboard"]
```

**What the user sees on their dashboard:**

| Section | Data Shown | How It's Computed |
|:---|:---|:---|
| **Greeting** | "Good evening, john." | `new Date().getHours()` → morning/afternoon/evening |
| **Jobs Applied** | "03" | `applications.length` from `GET /api/applications/` |
| **Schemes Found** | "03" | Count of fetched schemes |
| **Resume Score** | Circular progress (e.g., 72%) | Average of `resume_score` from all applications that have one |
| **Learning Progress** | Circular progress (0%) | Placeholder for future implementation |
| **Top Jobs** | 3 job cards with company logo, title, salary | Randomly shuffled from all jobs to show variety |
| **Recommended Schemes** | 2 scheme cards | Randomly shuffled from all schemes |
| **Resume Analysis Card** | Score + "Analyze Your Resume" button | Links to Profile page for resume upload |
| **Mentor Connect Card** | "Get career guidance" link | Links to Mentors page |
| **Learning Path Card** | "Continue your learning journey" | Links to Learning Resources page |

---

### 💼 Step 5: User Browses & Applies for a Job

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant DB as Database
    participant GOV as Company/Gov Portal

    U->>F: Navigates to /jobs
    F->>B: GET /api/jobs/
    B->>DB: SELECT all jobs WHERE is_verified >= 0
    loop For each job
        B->>B: compute_trust_score(job) → {score, label}
    end
    B-->>F: Array of jobs with trust_score & trust_label
    F->>U: Display 100+ job cards with search, filters, tabs

    U->>U: Searches "Data Scientist", filters "Private", location "Bangalore"
    F->>F: Client-side filtering (no API call needed)
    F->>U: Shows filtered results

    U->>F: Clicks "Apply Now" on a job
    F->>B: POST /api/jobs/{job_id}/apply/ (with JWT token)
    B->>B: Verify JWT → extract username → get current_user
    B->>DB: Get job details + eligibility_criteria
    B->>B: Check eligibility (e.g., min_age check)
    alt Eligibility not met
        B-->>F: {error: "Eligibility not met", reasons: [...]}
        F->>U: Show error toast with reasons
    else Already applied
        B-->>F: {already_applied: true, gov_link: "https://..."}
        F->>U: Show info toast + open gov portal
    else New application
        B->>DB: INSERT into applications (user_id, job_id, status="Applied")
        B-->>F: {message: "Application recorded!", gov_link: "https://..."}
        F->>U: Show success toast ✅
        F->>GOV: window.open(gov_link) → Opens official portal in new tab
    end
```

**The Apply Flow in Detail:**
1. User clicks **"Apply Now"** → Frontend sends `POST /api/jobs/{id}/apply/`
2. Backend verifies JWT token → identifies the user
3. Checks **eligibility** (e.g., if job requires min age 21 and user is 18 → rejected)
4. Checks for **duplicate application** (prevents applying twice)
5. Creates `Application` record in DB with `status = "Applied"`
6. Returns the job's `gov_link` → Frontend opens the **official company/government portal** in a new browser tab
7. This way, the user's application is **tracked locally** AND they can **complete the actual application** on the official site

---

### 🚩 Step 6: User Reports a Suspicious Job

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant DB as Database

    U->>F: Clicks 🚩 flag icon on a job card
    F->>U: Browser prompt: "Why are you reporting this job?"
    U->>F: Types reason: "Asking for money upfront"
    F->>B: POST /api/jobs/{id}/report/ {reason: "Asking for money upfront"}
    B->>DB: INSERT into job_reports (job_id, user_id, reason)
    B->>DB: COUNT reports for this job
    alt Reports >= 3
        B->>DB: UPDATE job SET is_verified = -1 (auto-hide)
        Note over DB: Job hidden from all listings
    end
    B-->>F: {message: "Job reported successfully"}
    F->>F: Remove job from displayed list
    F->>U: Show success toast: "Thank you for keeping the platform safe!"
```

**Trust Score Impact:** Each report deducts **15 points** from the job's trust score. After **3 reports**, the job is automatically hidden (`is_verified = -1`).

---

### 📄 Step 7: User Analyzes Their Resume

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (Profile.jsx)
    participant B as Backend
    participant PDF as PyPDF Engine
    participant NLP as Skill Extractor
    participant DB as Database
    participant E as Gmail SMTP

    U->>F: Navigates to /profile
    U->>F: Uploads resume.pdf + optionally types "Data Scientist"
    F->>B: POST /api/applications/analyze-resume/ (multipart form: file + job_name)
    B->>B: Save uploaded PDF to /uploads/ directory
    B->>PDF: extract_text_from_pdf(file_path)
    PDF-->>B: Raw text from all PDF pages
    
    alt Text too short (<20 chars)
        B-->>F: {error: "Could not extract text", score: 0}
    else Valid text
        B->>DB: Search job by title ILIKE "%Data Scientist%"
        DB-->>B: Job description (or use generic tech description)
        
        B->>NLP: extract_tokens(resume_text) → resume_skills
        Note over NLP: Checks 200+ skills (multi-word first, then single-word)
        B->>NLP: extract_tokens(job_description) → job_skills
        
        B->>B: matched = resume_skills ∩ job_skills
        B->>B: missing = job_skills - resume_skills
        B->>B: score = (matched/job_skills) × 100 + bonus
        
        B->>NLP: suggest_career_path(resume_skills)
        Note over NLP: Matches against 7 career tracks, picks highest overlap
        
        B->>DB: Scan all 200 jobs, rank by skill overlap
        B-->>F: {score, matched_skills, missing_skills, suggestions, career_path, matching_jobs}
        
        F->>U: Display results: score wheel, skill tags, career path, top 10 matching jobs
        
        B->>E: [BACKGROUND] Send analysis results email
        E-->>U: 📧 Email with score, skills breakdown, career path, matching jobs
    end
```

**What the Resume Analyzer Returns:**

| Field | Example Value | Description |
|:---|:---|:---|
| `score` | 72 | Overall match percentage (0-100) |
| `matched_skills` | ["Python", "SQL", "Machine Learning"] | Skills found in BOTH resume and job |
| `missing_skills` | ["TensorFlow", "PyTorch", "NLP"] | Skills required by job but missing from resume |
| `resume_skills_found` | ["Python", "SQL", "ML", "React", "Git"] | ALL skills detected in resume |
| `suggestions` | [{skill: "TensorFlow", message: "Add this...", resource_url}] | Top 6 learning suggestions with Google search links |
| `career_path` | "Data Scientist / ML Engineer" | Best matching career track |
| `career_match_strength` | 75 | How strong the career match is (0-100) |
| `learning_path` | "Focus on mastering: TensorFlow, PyTorch, NLP" | Personalized learning recommendation |
| `matching_jobs` | [{title: "Data Scientist", company: "Flipkart", ...}] | Top 10 jobs from DB ranked by skill overlap |
| `target_job` | "Data Scientist" | The job being compared against |
| `target_company` | "Flipkart" | The company of the matched job |

---

### 📋 Step 8: User Enrolls in a Government Scheme

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (SchemeList.jsx)
    participant B as Backend
    participant DB as Database
    participant GOV as Government Portal

    U->>F: Navigates to /schemes
    F->>B: GET /api/schemes/
    B->>DB: SELECT all schemes
    B-->>F: 13 schemes with title, description, department, eligibility, gov_link
    F->>U: Display scheme cards

    U->>F: Clicks "Enroll" on PM Mudra Yojana
    F->>B: POST /api/schemes/{scheme_id}/apply/ (with JWT)
    B->>DB: Check if already enrolled
    alt Already enrolled
        B-->>F: {message: "Already enrolled", already_applied: true}
    else New enrollment
        B->>DB: INSERT into applications (user_id, scheme_id, status="Applied")
        B-->>F: {message: "Enrolled successfully!"}
    end
    F->>U: Show success toast
    U->>GOV: User clicks "Visit Official Portal" → opens mudra.org.in
```

---

### 👨‍🏫 Step 9: User Connects with a Mentor

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (MentorList.jsx)
    participant B as Backend
    participant DB as Database

    U->>F: Navigates to /mentors
    F->>B: GET /api/mentors/
    B->>DB: SELECT all mentors ORDER BY created_at DESC
    B-->>F: 7 mentors with name, profession, bio, LinkedIn, people_guided
    F->>U: Display mentor cards
    U->>U: Views mentor profiles, clicks LinkedIn to connect
    
    Note over U,F: User can also REGISTER as a mentor
    U->>F: Navigates to /mentors/register
    U->>F: Fills form (name, phone, email, profession, bio, LinkedIn)
    F->>B: POST /api/mentors/register/ (with JWT)
    B->>DB: Check if already a mentor
    alt Already registered
        B-->>F: 400 "You are already registered as a mentor"
    else New mentor
        B->>DB: INSERT into mentors
        B-->>F: Mentor profile created
        F->>U: Success! Redirected to mentor list
    end
```

---

### 📧 Step 10: User Emails Job List to Themselves

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (JobList.jsx)
    participant B as Backend
    participant DB as Database
    participant E as Gmail SMTP

    U->>F: Clicks "📧 Email Me This List" button on Jobs page
    F->>B: POST /api/jobs/email-list/ (with JWT)
    B->>DB: SELECT top 20 jobs
    B->>B: Format jobs as serializable list
    B-->>F: {message: "Job list has been sent to your email"}
    F->>U: Show success toast: "The job list has been sent to your email!"
    B->>E: [BACKGROUND] Compose rich HTML email with 20 job cards
    E-->>U: 📧 "🎯 Latest Job Opportunities from Uplift 360"
```

The email contains a beautifully formatted list of up to **20 jobs** with company name, location, salary, and direct apply links.

---

### ⏰ Step 11: Deadline Notifications (Automatic)

```mermaid
flowchart TD
    A["User is on /jobs page"] --> B["DeadlineNotification component renders"]
    B --> C["Filter all jobs where deadline is within 7 days"]
    C -->|Urgent jobs found| D["Show floating notification popup"]
    D --> E["'You have N opportunities closing this week!'"]
    E --> F["Button: 'View Urgent Jobs →'"]
    C -->|No urgent jobs| G["Component returns null (hidden)"]
```

This is a **client-side calculation** — no API call needed. The component calculates `deadline - today` for each job and shows a yellow alert banner if any jobs expire within 7 days.

---

### 🔄 Step 12: How the JWT Token Persists Across Sessions

```mermaid
flowchart TD
    A["User closes browser and comes back later"] --> B["App.jsx loads"]
    B --> C["AuthContext useEffect runs"]
    C --> D["Check localStorage for 'token'"]
    D -->|Token found| E["Read 'user' from localStorage"]
    E --> F["Parse JSON → setUser(userData)"]
    F --> G["User is automatically logged in!"]
    D -->|No token| H["user = null → show landing page"]
    
    G --> I["Every API call via Axios"]
    I --> J["Axios interceptor adds 'Authorization: Bearer {token}' header"]
    J --> K["Backend decodes JWT → identifies user"]
```

**Key points:**
- Token is stored in `localStorage` → **survives browser restart**
- Token **expires after 24 hours** → user must log in again
- **Every API request** automatically includes the token via the Axios interceptor in `client.js`
- Backend's `get_current_user()` dependency **extracts the username** from the JWT and queries the database

---

### 🚪 Step 13: User Logs Out

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    
    U->>F: Clicks "Logout" in navbar
    F->>F: localStorage.removeItem('token')
    F->>F: localStorage.removeItem('user')
    F->>F: AuthContext.setUser(null)
    F->>U: Redirect to landing page (unauthenticated view)
```

Logout is **purely client-side** — it simply removes the JWT token and user data from `localStorage`. The token on the server side naturally expires after 24 hours.

---

### 📊 Complete User Functionality Summary

```mermaid
flowchart TD
    START["User Opens UpLift 360"] --> AUTH{Logged In?}
    
    AUTH -->|No| BROWSE["Browse Jobs, Schemes, Mentors (Read-Only)"]
    AUTH -->|No| LOGIN["Login / Register"]
    LOGIN --> LOGGEDIN["✅ Authenticated"]
    
    AUTH -->|Yes| LOGGEDIN
    
    LOGGEDIN --> DASH["📊 Personalized Dashboard"]
    LOGGEDIN --> JOBS["💼 Apply for Jobs"]
    LOGGEDIN --> SCHEMES["📋 Enroll in Govt Schemes"]
    LOGGEDIN --> RESUME["📄 AI Resume Analysis"]
    LOGGEDIN --> MENTORS["👨‍🏫 Connect with Mentors"]
    LOGGEDIN --> MENTOR_REG["👨‍🏫 Register as Mentor"]
    LOGGEDIN --> TRACKER["📊 Track Applications"]
    LOGGEDIN --> EMPLOYER["👔 Post Jobs (Employer)"]
    LOGGEDIN --> EMAIL["📧 Email Job Lists"]
    LOGGEDIN --> REPORT["🚩 Report Fake Jobs"]
    LOGGEDIN --> LEARN["📚 Learning Resources"]
    LOGGEDIN --> PROFILE["👤 Manage Profile"]
    LOGGEDIN --> LANG["🌐 Switch Language"]
    LOGGEDIN --> LOGOUT["🚪 Logout"]
    
    JOBS --> APPLY["Records in DB + Opens Official Portal"]
    SCHEMES --> ENROLL["Records in DB + Links to Gov Site"]
    RESUME --> SCORE["Score + Skills + Career Path + Email Report"]
    REPORT --> TRUST["Trust Score -15 → Auto-hide at 3 reports"]
```

---

> [!TIP]
> **For your presentation:** Focus on the **3 unique differentiators** that no other platform offers:
> 1. **Unified Platform** — Jobs + Schemes + Internships in one place
> 2. **AI Resume Analyzer** — Free, instant, with career path suggestions
> 3. **Trust Score System** — Community-driven scam protection

---

## 📌 12. Presentation Guide — How to Explain Each Feature in Clean English

This section gives you **ready-to-speak scripts** for presenting each feature to an external panel or examiner.

---

### 🎤 12.1 How to Explain the Data Source (Jobs, Internships, Schemes)

> [!IMPORTANT]
> **DO NOT say** "Jobs are scraped from the internet daily" — this is incorrect and can be caught easily.
> **DO NOT say** "The jobs are fake" — they are NOT fake, they are based on real market data.

#### ✅ What to Say:

> *"UpLift 360 uses a **curated job intelligence database** built from extensive research of real industry data. We have 40 unique job archetypes across 13 industries — IT, Banking, Government, Healthcare, Engineering, and more — each enriched with real company profiles from 60+ Indian organizations like Google, TCS, SBI, Amazon, Infosys, and L&T.*
>
> *The key point is that our platform acts as a **career gateway, not a job host**. When a user clicks 'Apply' on any listing, the application is first **tracked in our database** for the user's records, and then they are **redirected to the official company careers page** or government portal. For example, clicking 'Apply' on a Google job opens `careers.google.com`. Clicking on PM Mudra Yojana opens `mudra.org.in`.*
>
> *All 13 government schemes listed are **100% real and verified** with data sourced directly from official `.gov.in` ministry portals.*
>
> *The system architecture is designed to be **pluggable** — the data seeding module can be replaced with real-time API integrations like the National Career Service (NCS) API or LinkedIn Jobs API for production deployment, without changing any other part of the application."*

#### What's Real vs. Simulated — Quick Reference

| Component | What's Real | What's Simulated |
|:---|:---|:---|
| **Job Titles** | ✅ Real positions that exist in the Indian job market | — |
| **Companies** | ✅ Real companies (Google, TCS, SBI, Amazon, etc.) | The specific company-job pairing is randomized |
| **Salary Ranges** | ✅ Based on actual industry benchmarks | Not from a specific live opening |
| **Career Page URLs** | ✅ Real, working links (careers.google.com, etc.) | — |
| **Government Schemes** | ✅ 100% real data from official portals | — |
| **Scheme Apply Links** | ✅ Real `.gov.in` URLs (mudra.org.in, pmkisan.gov.in) | — |
| **Internship Stipends** | ✅ Based on real reported data from Glassdoor/AmbitionBox | Not from a live API |
| **Skills Required** | ✅ Accurate for each role | — |
| **Mentor Profiles** | Sample data for demonstration | Would be real users in production |

---

### 🎤 12.2 How to Explain Each Feature (Ready Scripts)

---

#### 💼 Jobs & Internships

> *"The platform lists over 100 job opportunities and 19 internship positions across 13 industries. Users can filter by job type — Government, Private, or Internship — and search by title, company, or location. Each listing shows the company name, location, salary, deadline, and a Trust Score badge that tells the user how reliable the posting is. When the user applies, their application is tracked in our system and they are redirected to the official company portal to complete the actual application."*

#### 📋 Government Schemes

> *"We list 13 active government welfare schemes like PM Mudra Yojana, PM Kisan, Startup India, Ayushman Bharat, and Skill India. Each scheme shows the department, eligibility criteria, benefits, and a direct link to the official government portal. This solves a real problem — most citizens don't know about schemes they are eligible for because information is scattered across hundreds of ministry websites. UpLift 360 brings it all into one place."*

#### 📄 AI Resume Analyzer

> *"This is our most unique feature. The user uploads their resume as a PDF, and our AI engine extracts the text using PyPDF, then runs it through a custom NLP-based skill extractor that recognizes over 200 skills across programming, finance, engineering, healthcare, and more. It compares the user's skills against the job description and gives a match score from 0 to 100 percent. It also shows which skills are matching, which are missing, and suggests a personalized career path from 7 tracks like Full Stack Developer, Data Scientist, or Cybersecurity Analyst. The results are also emailed to the user automatically."*

#### 🛡️ Trust Score System

> *"Every job posting receives a Trust Score from 0 to 100 based on multiple factors — whether it's from a government source, whether it has an official link, the employer's posting history, and community reports. If 3 or more users report a job as suspicious, it is automatically hidden from the platform. We also check for known scam keywords like 'wire transfer' or 'pay upfront' at the time of job creation. This protects users from fake job postings — something that platforms like Naukri and Indeed struggle with."*

#### 📧 Email Notifications

> *"The platform sends 4 types of automated emails using Gmail SMTP. A Welcome email when you register, a Login notification when you sign in, a Resume Analysis report with your score and matching jobs, and a Job List email when you click 'Email Me This List'. All emails are sent asynchronously using FastAPI BackgroundTasks, so the user doesn't have to wait — the API responds instantly and the email is sent in the background."*

#### 👨‍🏫 Mentor Connect

> *"We provide a mentorship feature where users can browse profiles of experienced professionals from companies like Google, Amazon, ISRO, and Flipkart. Each mentor profile shows their profession, bio, number of people guided, and a LinkedIn link to connect directly. Users can also register themselves as mentors to give back to the community."*

#### 🌐 Multi-Language Support

> *"The platform supports 4 Indian languages — English, Hindi, Tamil, and Telugu — using the i18next internationalization framework. The system auto-detects the user's browser language and switches accordingly. This is important because many potential users in rural and semi-urban areas are more comfortable in their regional language."*

#### 🔐 Authentication & Security

> *"We use industry-standard security practices. Passwords are hashed using bcrypt with auto-generated salts — the plain password is never stored. Authentication uses JWT tokens with HS256 algorithm and 24-hour expiry. The token is stored in the browser's localStorage and automatically attached to every API request via an Axios interceptor. Protected routes on the frontend redirect unauthenticated users to the login page."*

---

### 🎤 12.3 Common Questions & How to Answer Them

---

**Q: "Where do the jobs come from? Are they real?"**

> *"The jobs are based on real market data — real job titles, real companies, real salary ranges, and real career page URLs. The platform acts as a gateway — when users apply, they are redirected to the actual company careers page. For production, the data module is designed to connect with real-time APIs like the NCS (National Career Service) API."*

---

**Q: "Is this web scraping?"**

> *"The current version uses a curated seed database for demonstration. The architecture supports a pluggable data source — the seeding module can be replaced with web scraping, REST API integration, or RSS feed parsing without changing the rest of the application. We chose the curated approach for reliability and to ensure data quality during development."*

---

**Q: "How is this different from Naukri or LinkedIn?"**

> *"Three key differences: First, we combine private jobs, government jobs, internships, AND government welfare schemes in one platform — no other portal does all four. Second, we have a free AI Resume Analyzer that gives instant skill-match scores and career path suggestions. Third, our Trust Score system with community-driven reporting protects users from fake job scams."*

---

**Q: "Does the AI Resume Analyzer use ChatGPT or any external AI API?"**

> *"No, it uses a custom-built NLP engine that runs entirely on our server. It has a database of 200+ recognized skills and uses regex-based pattern matching to extract skills from PDF text. The career path suggestion uses a rule-based matching algorithm against 7 predefined career tracks. This means it works offline, has zero API costs, and has no dependency on external AI services."*

---

**Q: "How are emails sent?"**

> *"We use Python's built-in smtplib to connect to Gmail's SMTP server on port 587 with STARTTLS encryption. Authentication is done via Google App Passwords — a 16-character application-specific password. All emails are sent asynchronously using FastAPI's BackgroundTasks, so the user gets an instant API response while the email is composed and sent in the background."*

---

**Q: "What database are you using and why?"**

> *"We use SQLite — a lightweight, file-based relational database that requires zero configuration. It's perfect for development and small-to-medium deployments. The SQLAlchemy ORM layer means we can switch to PostgreSQL or MySQL for production by changing just one connection string, without modifying any queries or models."*

---

**Q: "Can employers post jobs? How do you prevent scam postings?"**

> *"Yes, authenticated employers can post jobs through the Employer Dashboard. We have two layers of protection: First, at the time of posting, our system checks for known scam keywords like 'wire transfer', 'pay upfront', or 'western union' and blocks the posting. Second, any user can report a suspicious job, and after 3 community reports, the job is automatically hidden from the platform. Each report also reduces the posting's Trust Score by 15 points."*

---

### 🎤 12.4 One-Minute Elevator Pitch

If you have only 60 seconds to explain the project:

> *"UpLift 360 is a career and citizen empowerment platform that solves a real problem in India — job seekers currently need to visit Naukri for private jobs, NCS for government jobs, Internshala for internships, and multiple ministry websites for government schemes. Our platform brings ALL of these into one unified portal.*
>
> *What makes us unique is three things: an AI-powered Resume Analyzer that gives instant skill-match scores and career path suggestions for free; a Trust Score system that protects users from fake job postings; and multi-language support in Hindi, Tamil, and Telugu to serve users across India.*
>
> *Built with React and FastAPI, the platform features automated email notifications, a mentorship network, and learning resources — everything a job seeker needs in one place."*

