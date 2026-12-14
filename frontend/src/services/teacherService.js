import { delay, generateId } from '../utils/storage'

export async function updateTeacherProfile(data, teacherId, updates) {
  await delay(300)
  return {
    ...data,
    profiles: {
      ...data.profiles,
      [teacherId]: { ...data.profiles[teacherId], ...updates },
    },
    teachers: data.teachers.map((teacher) =>
      teacher.id === teacherId
        ? {
            ...teacher,
            displayName: updates.displayName || teacher.displayName,
            email: updates.email || teacher.email,
            qualifications: updates.qualifications || teacher.qualifications,
            expertise: updates.expertise || teacher.expertise,
            biography: updates.biography || teacher.biography,
          }
        : teacher
    ),
  }
}

export async function saveAnnouncement(data, announcement) {
  await delay(300)
  const item = {
    ...announcement,
    id: announcement.id || generateId('ANN'),
    createdAt: announcement.createdAt || new Date().toISOString(),
  }

  const exists = data.announcements.some((entry) => entry.id === item.id)
  const announcements = exists
    ? data.announcements.map((entry) => (entry.id === item.id ? item : entry))
    : [item, ...data.announcements]

  const enrolledStudentIds = data.enrollments
    .filter((enrollment) => enrollment.courseId === item.courseId)
    .map((enrollment) => enrollment.studentId)

  const notifications = exists
    ? data.notifications
    : [
        ...enrolledStudentIds.map((userId) => ({
          id: generateId('NTF'),
          userId,
          title: 'Course announcement',
          message: `${item.teacherName} posted: ${item.title}`,
          type: 'announcement',
          read: false,
          createdAt: new Date().toISOString(),
        })),
        ...data.notifications,
      ]

  return { ...data, announcements, notifications }
}

export async function deleteAnnouncement(data, announcementId) {
  await delay(250)
  return {
    ...data,
    announcements: data.announcements.filter((item) => item.id !== announcementId),
  }
}

export async function replyToDiscussion(data, discussionId, reply) {
  await delay(300)
  return {
    ...data,
    discussions: data.discussions.map((discussion) =>
      discussion.id === discussionId
        ? {
            ...discussion,
            replies: [
              ...discussion.replies,
              {
                id: generateId('REP'),
                createdAt: new Date().toISOString(),
                ...reply,
              },
            ],
          }
        : discussion
    ),
  }
}

export async function createDiscussion(data, discussion) {
  await delay(300)
  return {
    ...data,
    discussions: [
      {
        id: generateId('DSC'),
        replies: [],
        createdAt: new Date().toISOString(),
        ...discussion,
      },
      ...data.discussions,
    ],
  }
}
