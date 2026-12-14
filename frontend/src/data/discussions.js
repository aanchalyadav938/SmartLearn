export const defaultDiscussions = [
  {
    id: 'DSC001',
    courseId: 'CRS001',
    courseTitle: 'Python Programming Fundamentals',
    title: 'Difference between list and tuple?',
    authorId: 'STU1001',
    authorName: 'Aanchal',
    authorRole: 'student',
    createdAt: '2026-02-25T17:30:00',
    replies: [
      {
        id: 'REP001',
        authorId: 'TCH1001',
        authorName: 'Anand',
        authorRole: 'teacher',
        content:
          'Lists are mutable and typically used for collections that change. Tuples are immutable and useful for fixed records.',
        createdAt: '2026-02-25T18:05:00',
      },
    ],
  },
  {
    id: 'DSC002',
    courseId: 'CRS002',
    courseTitle: 'Web Development Bootcamp',
    title: 'How do I center a div with Flexbox?',
    authorId: 'STU1001',
    authorName: 'Aanchal',
    authorRole: 'student',
    createdAt: '2026-02-22T12:00:00',
    replies: [
      {
        id: 'REP003',
        authorId: 'TCH1001',
        authorName: 'Anand',
        authorRole: 'teacher',
        content:
          'Set display:flex on the parent, then use justify-content:center and align-items:center.',
        createdAt: '2026-02-22T13:20:00',
      },
    ],
  },
  {
    id: 'DSC003',
    courseId: 'CRS003',
    courseTitle: 'Database Management Systems',
    title: 'When should I use INNER JOIN vs LEFT JOIN?',
    authorId: 'STU1001',
    authorName: 'Aanchal',
    authorRole: 'student',
    createdAt: '2026-02-20T09:45:00',
    replies: [
      {
        id: 'REP004',
        authorId: 'TCH1001',
        authorName: 'Anand',
        authorRole: 'teacher',
        content:
          'Use INNER JOIN when you only need matching rows. Use LEFT JOIN when you want all rows from the left table, even without matches.',
        createdAt: '2026-02-20T10:30:00',
      },
    ],
  },
  {
    id: 'DSC004',
    courseId: 'CRS004',
    courseTitle: 'JavaScript Essentials',
    title: 'Confused about closures — any simple example?',
    authorId: 'STU1001',
    authorName: 'Aanchal',
    authorRole: 'student',
    createdAt: '2026-02-18T16:00:00',
    replies: [],
  },
]
