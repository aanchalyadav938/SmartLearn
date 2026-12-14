export const APP_NAME = 'Smart Learn'
export const APP_TAGLINE = 'Learn. Grow. Achieve.'
export const APP_VERSION = '1.0.1'

export const ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin',
}

export const STORAGE_KEYS = {
  AUTH_SESSION: 'smartlearn_auth_session',
  REMEMBER_USERNAME: 'smartlearn_remember_username',
  APP_DATA: 'smartlearn_app_data',
  DEMO_VERSION: 'smartlearn_demo_version',
}

export const DEMO_DATA_VERSION = '1.1.0'

export const CATEGORIES = [
  'Web Development',
  'Python Programming',
  'Database Management',
  'Data Science',
  'Computer Science',
  'Artificial Intelligence',
  'Software Engineering',
]

export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']

export const COURSE_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
}

export const ACCOUNT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  PENDING: 'pending',
  REJECTED: 'rejected',
}

export const ROUTES = {
  HOME: '/',
  COURSES: '/courses',
  ABOUT: '/about',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  ADMIN_LOGIN: '/admin/login',
  STUDENT: {
    DASHBOARD: '/student/dashboard',
    COURSES: '/student/courses',
    MY_LEARNING: '/student/my-learning',
    QUIZZES: '/student/quizzes',
    PROGRESS: '/student/progress',
    CERTIFICATES: '/student/certificates',
    DISCUSSIONS: '/student/discussions',
    NOTIFICATIONS: '/student/notifications',
    PROFILE: '/student/profile',
    SETTINGS: '/student/settings',
    SMART_TUTOR: '/student/smart-tutor',
    RECOMMENDATIONS: '/student/recommendations',
  },
  TEACHER: {
    DASHBOARD: '/teacher/dashboard',
    COURSES: '/teacher/courses',
    CREATE_COURSE: '/teacher/courses/create',
    LESSONS: '/teacher/lessons',
    QUIZZES: '/teacher/quizzes',
    CREATE_QUIZ: '/teacher/quizzes/create',
    STUDENTS: '/teacher/students',
    ANALYTICS: '/teacher/analytics',
    DISCUSSIONS: '/teacher/discussions',
    ANNOUNCEMENTS: '/teacher/announcements',
    PROFILE: '/teacher/profile',
    SETTINGS: '/teacher/settings',
    AI_QUIZ: '/teacher/ai-quiz-generator',
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    STUDENTS: '/admin/students',
    TEACHERS: '/admin/teachers',
    COURSES: '/admin/courses',
    CATEGORIES: '/admin/categories',
    REPORTS: '/admin/reports',
    SETTINGS: '/admin/settings',
  },
}
