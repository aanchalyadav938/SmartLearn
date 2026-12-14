import { delay, generateId } from '../utils/storage'

export async function setStudentStatus(data, studentId, status) {
  await delay(250)
  return {
    ...data,
    students: data.students.map((student) =>
      student.id === studentId ? { ...student, status } : student
    ),
  }
}

export async function setTeacherStatus(data, teacherId, updates) {
  await delay(250)
  return {
    ...data,
    teachers: data.teachers.map((teacher) =>
      teacher.id === teacherId ? { ...teacher, ...updates } : teacher
    ),
  }
}

export async function setCourseStatus(data, courseId, status) {
  await delay(250)
  return {
    ...data,
    courses: data.courses.map((course) =>
      course.id === courseId
        ? { ...course, status, updatedAt: new Date().toISOString().slice(0, 10) }
        : course
    ),
  }
}

export async function saveCategory(data, category) {
  await delay(250)
  const item = {
    courseCount: 0,
    ...category,
    id: category.id || generateId('CAT'),
  }
  const exists = data.categories.some((entry) => entry.id === item.id)
  return {
    ...data,
    categories: exists
      ? data.categories.map((entry) => (entry.id === item.id ? item : entry))
      : [...data.categories, item],
  }
}

export async function deleteCategory(data, categoryId) {
  await delay(250)
  return {
    ...data,
    categories: data.categories.filter((category) => category.id !== categoryId),
  }
}

export async function updatePlatformSettings(data, settings) {
  await delay(250)
  return {
    ...data,
    settings: { ...data.settings, ...settings },
  }
}
