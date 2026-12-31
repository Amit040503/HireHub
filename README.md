# HireHub – AI-Powered Job Portal

**A full-stack job portal that connects job seekers with recruiters, simplifies job applications, and uses AI to make the hiring journey smarter.**

<p align="center">

  **Live Demo:** https://hirehub-sage.vercel.app/

  **Backend API:** https://hirebackend-2nqx.onrender.com/api

  **GitHub:** https://github.com/Amit040503/HireHub

</p>

---

## About the Project

HireHub is a full-stack job portal built to streamline the recruitment process for both job seekers and recruiters.

Job seekers can explore opportunities, apply for jobs, upload resumes, track application progress, and use AI-powered resume analysis and job matching.

Recruiters can create and manage job postings, review applications, and access candidate resumes.

The platform combines the MERN stack with Generative AI to deliver a practical, modern recruitment experience.

## Key Features

### Job Seeker
- User registration and secure login.
- Browse and explore available job opportunities.
- Search and filter jobs.
- View detailed job descriptions.
- Apply for jobs with resume uploads.
- Track application status.
- AI-powered resume analysis.
- AI-powered job matching.
- Downloadable resume analysis reports.
- Forgot password and password reset functionality.

### Recruiter
- Role-based recruiter authentication.
- Create, update, and delete job postings.
- Manage recruiter job listings.
- View applications for posted jobs.
- Review candidate resumes.
- Update application statuses.

### AI-Powered Features
- **AI Resume Analyzer:** Evaluates uploaded resumes and provides feedback.
- **AI Job Matching:** Helps candidates understand how their resume matches a job.
- **Resume Extraction:** Extracts information from PDF and DOCX resumes.
- **Generative AI Integration:** Uses Groq API for AI-powered functionality.

### Security and Backend
- JWT-based authentication.
- Role-based authorization.
- Password hashing with bcrypt.
- Login rate limiting.
- Input validation using Zod.
- RESTful API architecture.
- MongoDB database integration.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui |
| UI & Icons | Lucide React, Sonner |
| Routing | React Router |
| API Integration | Axios |
| State Management | Redux Toolkit (where used) |
| Backend | Node.js, Express 5, TypeScript |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| Generative AI | Groq API |
| Resume Processing | pdf-parse, Mammoth |
| Email | Resend |
| PDF Reports | jsPDF, jsPDF AutoTable |
| Deployment | Vercel, Render |

## Application Architecture

```text
HireHub/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── hooks/
│       └── main.tsx
│
└── server/
    └── src/
        ├── config/
        ├── controllers/
        ├── middleware/
        ├── models/
        ├── routes/
        ├── services/
        ├── validators/
        └── server.ts
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB database
- Groq API key
- Resend API key (for email functionality)

### 1. Clone the Repository

```bash
git clone https://github.com/Amit040503/HireHub.git
cd HireHub
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLIENT_URL=http://localhost:5173

GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b

RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_verified_sender
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

**Local development note:** The API base URL is currently configured for the deployed Render backend in `client/src/services/api.ts`. To use your local backend, change it to `http://localhost:5000/api`.

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/api/jobs` | Fetch available jobs |
| GET | `/api/jobs/:id` | Get job details |
| POST | `/api/auth/register` | Register an account |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password |
| POST | `/api/applications/analyze-resume` | AI resume analysis |
| GET | `/api/applications/my-applications` | Get candidate applications |

Protected endpoints require authentication and appropriate user roles.

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

- **Live Application:** https://hirehub-sage.vercel.app/
- **Backend Health:** https://hirebackend-2nqx.onrender.com/api/health

## What I Learned

Building HireHub helped me gain practical experience in:

- Developing a full-stack application using the MERN stack.
- Building REST APIs with Express and TypeScript.
- Implementing JWT authentication and role-based access.
- Designing MongoDB schemas and integrating Mongoose.
- Handling resume uploads and document extraction.
- Integrating Generative AI into real-world application workflows.
- Managing frontend and backend communication.
- Deploying a full-stack application using Vercel, Render, and MongoDB Atlas.
- Debugging production deployment and API connectivity issues.

## Future Improvements

- Cloud-based resume and profile image storage.
- Advanced recruiter analytics dashboard.
- Email notifications for application updates.
- More advanced job recommendation algorithms.
- Improved job discovery and filtering.

## Author

**Amit Kumar**

BCA Graduate | MERN Stack Developer | Generative AI Enthusiast

- GitHub: https://github.com/Amit040503
- LinkedIn: https://www.linkedin.com/in/amit-kumar-7422382a1/

---

*HireHub is a portfolio project developed to demonstrate full-stack web development, backend engineering, authentication, database integration, and practical Generative AI implementation.*