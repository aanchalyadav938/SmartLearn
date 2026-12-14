export const studentWeeklyActivity = [
  { day: 'Mon', hours: 1.0 },
  { day: 'Tue', hours: 1.5 },
  { day: 'Wed', hours: 0.5 },
  { day: 'Thu', hours: 2.0 },
  { day: 'Fri', hours: 1.0 },
  { day: 'Sat', hours: 2.5 },
  { day: 'Sun', hours: 1.5 },
]

export const studentQuizPerformance = [
  { name: 'Python Basics', score: 0 },
  { name: 'SQL Fundamentals', score: 85 },
  { name: 'JS Functions', score: 0 },
]

export const teacherMonthlyEnrollments = [
  { month: 'Sep', students: 0 },
  { month: 'Oct', students: 1 },
  { month: 'Nov', students: 0 },
  { month: 'Dec', students: 0 },
  { month: 'Jan', students: 0 },
  { month: 'Feb', students: 0 },
]

export const teacherCoursePerformance = [
  { name: 'Python Fundamentals', completion: 75, rating: 4.8 },
  { name: 'Web Bootcamp', completion: 45, rating: 4.7 },
  { name: 'JavaScript Essentials', completion: 30, rating: 4.5 },
  { name: 'SE Principles', completion: 100, rating: 4.4 },
]

export const quizScoreDistribution = [
  { range: '0-40', count: 0 },
  { range: '41-60', count: 0 },
  { range: '61-80', count: 0 },
  { range: '81-100', count: 1 },
]

export const adminMonthlyRegistrations = [
  { month: 'Sep', students: 0, teachers: 0 },
  { month: 'Oct', students: 1, teachers: 0 },
  { month: 'Nov', students: 0, teachers: 0 },
  { month: 'Dec', students: 0, teachers: 0 },
  { month: 'Jan', students: 0, teachers: 0 },
  { month: 'Feb', students: 0, teachers: 1 },
]

export const adminEnrollmentTrends = [
  { month: 'Sep', enrollments: 0 },
  { month: 'Oct', enrollments: 2 },
  { month: 'Nov', enrollments: 2 },
  { month: 'Dec', enrollments: 1 },
  { month: 'Jan', enrollments: 1 },
  { month: 'Feb', enrollments: 0 },
]

export const popularCourses = [
  { name: 'Python Fundamentals', enrollments: 1 },
  { name: 'Web Bootcamp', enrollments: 1 },
  { name: 'Data Science', enrollments: 1 },
  { name: 'DBMS', enrollments: 1 },
  { name: 'JavaScript Essentials', enrollments: 1 },
]

export const recentActivity = [
  {
    id: 1,
    text: 'Completed Python Functions lesson',
    time: '2 hours ago',
    type: 'lesson',
  },
  {
    id: 2,
    text: 'Scored 85% in SQL Basics Quiz',
    time: '3 days ago',
    type: 'quiz',
  },
  {
    id: 3,
    text: 'Enrolled in Web Development Bootcamp',
    time: '1 week ago',
    type: 'enrollment',
  },
  {
    id: 4,
    text: 'Earned a course completion certificate',
    time: '2 weeks ago',
    type: 'certificate',
  },
]

export const teacherRecentStudents = [
  {
    id: 'STU1001',
    name: 'Aanchal',
    course: 'Python Programming Fundamentals',
    enrolledAt: '2025-10-01',
  },
]
