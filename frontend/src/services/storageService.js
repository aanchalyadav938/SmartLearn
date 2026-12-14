import { courses as seedCourses, categories as seedCategories, reviews as seedReviews } from '../data/courses'
import { lessons as seedLessons } from '../data/lessons'
import { quizzes as seedQuizzes, defaultQuizAttempts } from '../data/quizzes'
import { defaultEnrollments } from '../data/enrollments'
import { defaultNotifications } from '../data/notifications'
import { defaultDiscussions } from '../data/discussions'
import { defaultAnnouncements } from '../data/announcements'
import { defaultCertificates } from '../data/certificates'
import { students as seedStudents, teachers as seedTeachers } from '../data/users'
import { DEMO_DATA_VERSION, STORAGE_KEYS } from '../constants'
import { readLocal, removeLocal, writeLocal } from '../utils/storage'

function createSeedState() {
  return {
    version: DEMO_DATA_VERSION,
    courses: structuredClone(seedCourses),
    categories: structuredClone(seedCategories),
    lessons: structuredClone(seedLessons),
    quizzes: structuredClone(seedQuizzes),
    quizAttempts: structuredClone(defaultQuizAttempts),
    enrollments: structuredClone(defaultEnrollments),
    notifications: structuredClone(defaultNotifications),
    discussions: structuredClone(defaultDiscussions),
    announcements: structuredClone(defaultAnnouncements),
    certificates: structuredClone(defaultCertificates),
    students: structuredClone(seedStudents),
    teachers: structuredClone(seedTeachers),
    reviews: structuredClone(seedReviews),
    profiles: {
      STU1001: {
        displayName: 'Aanchal',
        email: 'aanchal@smartlearn.edu',
        department: 'Computer Science',
        interests: ['Python', 'Web Development', 'Databases'],
        notifyEmail: true,
        notifyPush: true,
      },
      TCH1001: {
        displayName: 'Anand',
        email: 'anand@smartlearn.edu',
        qualifications: 'M.Tech Computer Science',
        expertise: ['Python', 'JavaScript', 'Web Development', 'Databases'],
        biography:
          'Experienced educator with a passion for teaching programming fundamentals and helping students build real-world projects.',
        notifyEmail: true,
        notifyPush: true,
      },
    },
    settings: {
      platformName: 'Smart Learn',
      contactEmail: 'support@smartlearn.edu',
      registrationOpen: true,
      teacherApprovalRequired: true,
      notifyAdmins: true,
    },
  }
}

export function loadAppData() {
  const stored = readLocal(STORAGE_KEYS.APP_DATA, null)
  if (!stored || stored.version !== DEMO_DATA_VERSION) {
    const seed = createSeedState()
    writeLocal(STORAGE_KEYS.APP_DATA, seed)
    writeLocal(STORAGE_KEYS.DEMO_VERSION, DEMO_DATA_VERSION)
    return seed
  }
  return stored
}

export function saveAppData(data) {
  writeLocal(STORAGE_KEYS.APP_DATA, data)
  return data
}

export function resetAppData() {
  removeLocal(STORAGE_KEYS.APP_DATA)
  const seed = createSeedState()
  writeLocal(STORAGE_KEYS.APP_DATA, seed)
  writeLocal(STORAGE_KEYS.DEMO_VERSION, DEMO_DATA_VERSION)
  return seed
}

export function getSeedState() {
  return createSeedState()
}
