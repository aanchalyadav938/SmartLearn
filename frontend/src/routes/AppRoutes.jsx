import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import PublicLayout from '../layouts/PublicLayout'
import StudentLayout from '../layouts/StudentLayout'
import TeacherLayout from '../layouts/TeacherLayout'
import AdminLayout from '../layouts/AdminLayout'
import { ROLES } from '../constants'

import Home from '../pages/public/Home'
import PublicCourses from '../pages/public/Courses'
import PublicCourseDetails from '../pages/public/CourseDetails'
import About from '../pages/public/About'

import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import ForgotPassword from '../pages/auth/ForgotPassword'
import AdminLogin from '../pages/auth/AdminLogin'

import StudentDashboard from '../pages/student/Dashboard'
import ExploreCourses from '../pages/student/ExploreCourses'
import MyLearning from '../pages/student/MyLearning'
import StudentCourseDetails from '../pages/student/CourseDetails'
import LearnCourse from '../pages/student/LearnCourse'
import StudentQuizzes from '../pages/student/Quizzes'
import QuizTake from '../pages/student/QuizTake'
import StudentProgress from '../pages/student/Progress'
import Certificates from '../pages/student/Certificates'
import StudentDiscussions from '../pages/student/Discussions'
import StudentNotifications from '../pages/student/Notifications'
import StudentProfile from '../pages/student/Profile'
import StudentSettings from '../pages/student/Settings'
import SmartTutor from '../pages/student/SmartTutor'
import Recommendations from '../pages/student/Recommendations'

import TeacherDashboard from '../pages/teacher/Dashboard'
import TeacherCourses from '../pages/teacher/Courses'
import CourseForm from '../pages/teacher/CourseForm'
import TeacherLessons from '../pages/teacher/Lessons'
import TeacherQuizzes from '../pages/teacher/Quizzes'
import QuizForm from '../pages/teacher/QuizForm'
import TeacherStudents from '../pages/teacher/Students'
import TeacherAnalytics from '../pages/teacher/Analytics'
import TeacherDiscussions from '../pages/teacher/Discussions'
import TeacherAnnouncements from '../pages/teacher/Announcements'
import TeacherProfile from '../pages/teacher/Profile'
import TeacherSettings from '../pages/teacher/Settings'
import AiQuizGenerator from '../pages/teacher/AiQuizGenerator'

import AdminDashboard from '../pages/admin/Dashboard'
import AdminStudents from '../pages/admin/Students'
import AdminTeachers from '../pages/admin/Teachers'
import AdminCourses from '../pages/admin/Courses'
import AdminCategories from '../pages/admin/Categories'
import AdminReports from '../pages/admin/Reports'
import AdminSettings from '../pages/admin/Settings'

import NotFound from '../pages/NotFound'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<PublicCourses />} />
        <Route path="/courses/:courseId" element={<PublicCourseDetails />} />
        <Route path="/about" element={<About />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route
        path="/student"
        element={
          <ProtectedRoute roles={[ROLES.STUDENT]}>
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="courses" element={<ExploreCourses />} />
        <Route path="courses/:courseId" element={<StudentCourseDetails />} />
        <Route path="my-learning" element={<MyLearning />} />
        <Route path="learn/:courseId" element={<LearnCourse />} />
        <Route path="quizzes" element={<StudentQuizzes />} />
        <Route path="quizzes/:quizId" element={<QuizTake />} />
        <Route path="progress" element={<StudentProgress />} />
        <Route path="certificates" element={<Certificates />} />
        <Route path="discussions" element={<StudentDiscussions />} />
        <Route path="notifications" element={<StudentNotifications />} />
        <Route path="profile" element={<StudentProfile />} />
        <Route path="settings" element={<StudentSettings />} />
        <Route path="smart-tutor" element={<SmartTutor />} />
        <Route path="recommendations" element={<Recommendations />} />
      </Route>

      <Route
        path="/teacher"
        element={
          <ProtectedRoute roles={[ROLES.TEACHER]}>
            <TeacherLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<TeacherDashboard />} />
        <Route path="courses" element={<TeacherCourses />} />
        <Route path="courses/create" element={<CourseForm />} />
        <Route path="courses/:courseId/edit" element={<CourseForm />} />
        <Route path="lessons" element={<TeacherLessons />} />
        <Route path="quizzes" element={<TeacherQuizzes />} />
        <Route path="quizzes/create" element={<QuizForm />} />
        <Route path="students" element={<TeacherStudents />} />
        <Route path="analytics" element={<TeacherAnalytics />} />
        <Route path="discussions" element={<TeacherDiscussions />} />
        <Route path="announcements" element={<TeacherAnnouncements />} />
        <Route path="profile" element={<TeacherProfile />} />
        <Route path="settings" element={<TeacherSettings />} />
        <Route path="ai-quiz-generator" element={<AiQuizGenerator />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={[ROLES.ADMIN]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="teachers" element={<AdminTeachers />} />
        <Route path="courses" element={<AdminCourses />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
