# Smart Learn Frontend

Learn. Grow. Achieve.

React demonstration frontend for the Smart Learn Learning Management System (final-year B.Tech project).

This application visually demonstrates planned LMS functionality for students, teachers and administrators using mock data, simulated authentication and LocalStorage persistence. No production backend, database, payments or AI APIs are implemented in this phase.

## Technology stack

- React.js (Vite)
- JavaScript / JSX
- Tailwind CSS
- React Router DOM
- Lucide React
- Recharts
- React Context API
- LocalStorage / SessionStorage

## Requirements

- Node.js v22

## Installation

```bash
cd frontend
npm install
```

## Development server

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Demo credentials

Demonstration only. Not secure production authentication. Passwords are never stored in LocalStorage or SessionStorage.

| Role | Username | Password | Redirect |
|------|----------|----------|----------|
| Student | Aanchal | Aanchal@12345 | `/student/dashboard` |
| Teacher | Anand | Anand@1234 | `/teacher/dashboard` |
| Admin | superadmin | superadmin@1234 | `/admin/dashboard` |

## Important routes

### Public

- `/`
- `/courses`
- `/courses/:courseId`
- `/about`
- `/login`
- `/register`
- `/forgot-password`

### Student

- `/student/dashboard`
- `/student/courses`
- `/student/my-learning`
- `/student/learn/:courseId`
- `/student/quizzes`
- `/student/quizzes/:quizId`
- `/student/progress`
- `/student/certificates`
- `/student/discussions`
- `/student/notifications`
- `/student/profile`
- `/student/settings`
- `/student/smart-tutor` (Coming Soon)
- `/student/recommendations` (Coming Soon)

### Teacher

- `/teacher/dashboard`
- `/teacher/courses`
- `/teacher/courses/create`
- `/teacher/courses/:courseId/edit`
- `/teacher/lessons`
- `/teacher/quizzes`
- `/teacher/quizzes/create`
- `/teacher/students`
- `/teacher/analytics`
- `/teacher/discussions`
- `/teacher/announcements`
- `/teacher/profile`
- `/teacher/settings`
- `/teacher/ai-quiz-generator` (Coming Soon)

### Admin

- `/admin/login`
- `/admin/dashboard`
- `/admin/students`
- `/admin/teachers`
- `/admin/courses`
- `/admin/categories`
- `/admin/reports`
- `/admin/settings`

## Implemented frontend features

- Public homepage and course catalog
- Student / teacher split-screen login
- Separate admin login portal
- Role-based protected routes
- Student dashboard, enrollment, learning interface, quizzes, progress, certificates, discussions, notifications
- Teacher course/lesson/quiz management, students, analytics, announcements
- Admin user/course/category management and reports
- Toast notifications, confirmation dialogs, responsive layouts
- Reset Demo Data control in portal headers

## Simulated features

- Authentication (Context + SessionStorage session metadata only)
- Course enrollment and lesson completion
- Quiz attempts and scoring
- Course/lesson/quiz CRUD
- Announcements, discussions, profile updates
- Admin activate/deactivate/approve actions
- Registration success message (no real account creation)

## Coming Soon features

- Smart Tutor
- Personalized Recommendations / Weak Topic Analysis
- AI Quiz Generator

These pages are visual placeholders only. No AI/ML functionality is implemented.

## Data architecture

```text
React Page → Component/Hook → Service Layer → Mock Data / LocalStorage
```

Future backend integration target:

```text
React Page → Component/Hook → Service Layer → FastAPI → PostgreSQL
```

## Screenshot instructions

1. Start the app with `npm run dev`.
2. Capture pages at **1440 × 900**.
3. Suggested pages: homepage, student/teacher/admin login, all three dashboards, explore courses, learning interface, quiz + results, progress, certificates, teacher course management/create/lessons/analytics, admin student/teacher/course management.
4. Save images under `docs/screenshots/` when preparing documentation.

## Known limitations

- Frontend-only demonstration
- Hardcoded demo users
- No real file uploads, email delivery or payments
- No FastAPI/PostgreSQL integration yet
- AI features are placeholders

## Folder structure

```text
frontend/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```
