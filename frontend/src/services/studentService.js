import { delay, generateId } from '../utils/storage'

export async function getStudentEnrollments(data, studentId) {
  await delay(150)
  return data.enrollments.filter((item) => item.studentId === studentId)
}

export async function enrollInCourse(data, { studentId, courseId }) {
  await delay(400)
  const exists = data.enrollments.some(
    (item) => item.studentId === studentId && item.courseId === courseId
  )
  if (exists) return data

  const enrollment = {
    id: generateId('ENR'),
    studentId,
    courseId,
    enrolledAt: new Date().toISOString().slice(0, 10),
    progress: 0,
    completedLessonIds: [],
    status: 'in_progress',
    lastAccessedAt: new Date().toISOString().slice(0, 10),
  }

  return {
    ...data,
    enrollments: [enrollment, ...data.enrollments],
    courses: data.courses.map((course) =>
      course.id === courseId ? { ...course, enrollments: (course.enrollments || 0) + 1 } : course
    ),
    notifications: [
      {
        id: generateId('NTF'),
        userId: studentId,
        title: 'Enrollment confirmed',
        message: `You enrolled in ${data.courses.find((c) => c.id === courseId)?.title || 'a course'}.`,
        type: 'enrollment',
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...data.notifications,
    ],
  }
}

export async function markLessonComplete(data, { studentId, courseId, lessonId, totalLessons }) {
  await delay(250)
  return {
    ...data,
    enrollments: data.enrollments.map((enrollment) => {
      if (enrollment.studentId !== studentId || enrollment.courseId !== courseId) {
        return enrollment
      }
      const completedLessonIds = enrollment.completedLessonIds.includes(lessonId)
        ? enrollment.completedLessonIds
        : [...enrollment.completedLessonIds, lessonId]
      const progress = Math.min(
        100,
        Math.round((completedLessonIds.length / Math.max(totalLessons, 1)) * 100)
      )
      const status = progress >= 100 ? 'completed' : 'in_progress'
      return {
        ...enrollment,
        completedLessonIds,
        progress,
        status,
        completedAt: status === 'completed' ? new Date().toISOString().slice(0, 10) : enrollment.completedAt,
        lastAccessedAt: new Date().toISOString().slice(0, 10),
      }
    }),
  }
}

export async function updateStudentProfile(data, studentId, updates) {
  await delay(300)
  return {
    ...data,
    profiles: {
      ...data.profiles,
      [studentId]: { ...data.profiles[studentId], ...updates },
    },
    students: data.students.map((student) =>
      student.id === studentId
        ? {
            ...student,
            displayName: updates.displayName || student.displayName,
            email: updates.email || student.email,
            department: updates.department || student.department,
            interests: updates.interests || student.interests,
          }
        : student
    ),
  }
}
