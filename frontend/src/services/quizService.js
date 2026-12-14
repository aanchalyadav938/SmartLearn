import { delay, generateId } from '../utils/storage'

export async function getQuizzes(data, filters = {}) {
  await delay(150)
  return data.quizzes.filter((quiz) => {
    if (filters.courseId && quiz.courseId !== filters.courseId) return false
    if (filters.teacherId && quiz.teacherId !== filters.teacherId) return false
    return true
  })
}

export async function getQuizById(data, quizId) {
  await delay(120)
  return data.quizzes.find((quiz) => quiz.id === quizId) || null
}

export async function saveQuiz(data, quiz) {
  await delay(350)
  const normalized = {
    ...quiz,
    id: quiz.id || generateId('QUZ'),
    questionCount: quiz.questions?.length || 0,
  }
  const exists = data.quizzes.some((item) => item.id === normalized.id)
  return {
    ...data,
    quizzes: exists
      ? data.quizzes.map((item) => (item.id === normalized.id ? normalized : item))
      : [normalized, ...data.quizzes],
  }
}

export async function deleteQuiz(data, quizId) {
  await delay(250)
  return {
    ...data,
    quizzes: data.quizzes.filter((quiz) => quiz.id !== quizId),
  }
}

export async function submitQuizAttempt(data, { quizId, studentId, answers }) {
  await delay(500)
  const quiz = data.quizzes.find((item) => item.id === quizId)
  if (!quiz) throw new Error('Quiz not found')

  let correctCount = 0
  quiz.questions.forEach((question, index) => {
    if (answers[index] === question.correctIndex) correctCount += 1
  })

  const score = Math.round((correctCount / quiz.questions.length) * 100)
  const attempt = {
    id: generateId('ATT'),
    quizId,
    studentId,
    score,
    totalQuestions: quiz.questions.length,
    correctCount,
    passed: score >= quiz.passingScore,
    completedAt: new Date().toISOString().slice(0, 10),
    answers,
  }

  return {
    data: {
      ...data,
      quizAttempts: [attempt, ...data.quizAttempts],
      notifications: [
        {
          id: generateId('NTF'),
          userId: studentId,
          title: 'Quiz submitted',
          message: `You scored ${score}% in ${quiz.title}.`,
          type: 'quiz',
          read: false,
          createdAt: new Date().toISOString(),
        },
        ...data.notifications,
      ],
    },
    attempt,
  }
}

export function getAttemptsForStudent(data, studentId) {
  return data.quizAttempts.filter((attempt) => attempt.studentId === studentId)
}
