import { delay, generateId } from '../utils/storage'

export async function getCourses(data, { includeDrafts = false } = {}) {
  await delay(200)
  return data.courses.filter((course) => includeDrafts || course.status === 'published')
}

export async function getCourseById(data, courseId) {
  await delay(150)
  return data.courses.find((course) => course.id === courseId) || null
}

export async function getLessonsByCourse(data, courseId) {
  await delay(150)
  return data.lessons
    .filter((lesson) => lesson.courseId === courseId)
    .sort((a, b) => a.order - b.order)
}

export async function createCourse(data, payload) {
  await delay(400)
  const course = {
    id: generateId('CRS'),
    rating: 0,
    reviewCount: 0,
    enrollments: 0,
    lessonCount: 0,
    createdAt: new Date().toISOString().slice(0, 10),
    updatedAt: new Date().toISOString().slice(0, 10),
    thumbnail: 'custom',
    thumbnailColor: '#4F46E5',
    ...payload,
  }
  return { ...data, courses: [course, ...data.courses] }
}

export async function updateCourse(data, courseId, updates) {
  await delay(350)
  return {
    ...data,
    courses: data.courses.map((course) =>
      course.id === courseId
        ? { ...course, ...updates, updatedAt: new Date().toISOString().slice(0, 10) }
        : course
    ),
  }
}

export async function deleteCourse(data, courseId) {
  await delay(300)
  return {
    ...data,
    courses: data.courses.filter((course) => course.id !== courseId),
    lessons: data.lessons.filter((lesson) => lesson.courseId !== courseId),
    quizzes: data.quizzes.filter((quiz) => quiz.courseId !== courseId),
  }
}

export async function upsertLesson(data, lesson) {
  await delay(300)
  const exists = data.lessons.some((item) => item.id === lesson.id)
  const lessons = exists
    ? data.lessons.map((item) => (item.id === lesson.id ? lesson : item))
    : [...data.lessons, { ...lesson, id: lesson.id || generateId('LES') }]

  const lessonCount = lessons.filter((item) => item.courseId === lesson.courseId).length
  return {
    ...data,
    lessons,
    courses: data.courses.map((course) =>
      course.id === lesson.courseId ? { ...course, lessonCount } : course
    ),
  }
}

export async function deleteLesson(data, lessonId) {
  await delay(250)
  const target = data.lessons.find((lesson) => lesson.id === lessonId)
  const lessons = data.lessons.filter((lesson) => lesson.id !== lessonId)
  return {
    ...data,
    lessons,
    courses: data.courses.map((course) =>
      course.id === target?.courseId
        ? {
            ...course,
            lessonCount: lessons.filter((lesson) => lesson.courseId === course.id).length,
          }
        : course
    ),
  }
}
