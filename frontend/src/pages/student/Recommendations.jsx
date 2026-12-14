import { Sparkles, Target } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import ComingSoon from '../../components/common/ComingSoon'
import PageHeader from '../../components/common/PageHeader'
import Badge from '../../components/common/Badge'
import { studentQuizPerformance } from '../../data/analytics'

export default function Recommendations() {
  const { user } = useAuth()
  const { data } = useAppData()

  const attempts = data.quizAttempts.filter((a) => a.studentId === user?.userId)
  const weakTopics = (() => {
    const fromAttempts = data.quizzes
      .map((quiz) => {
        const attempt = attempts.find((a) => a.quizId === quiz.id)
        return {
          topic: quiz.title,
          score: attempt?.score ?? null,
          courseTitle: quiz.courseTitle,
        }
      })
      .filter((item) => item.score !== null && item.score < 80)

    if (fromAttempts.length) return fromAttempts

    return studentQuizPerformance
      .filter((item) => item.score < 80)
      .map((item) => ({
        topic: item.name,
        score: item.score,
        courseTitle: 'Recommended focus area',
      }))
  })()

  return (
    <div className="space-y-8">
      <PageHeader
        title="Recommendations"
        subtitle="Personalized course and topic suggestions will arrive with the AI/ML phase."
      />

      <ComingSoon
        icon={Sparkles}
        title="Smart Recommendations"
        description="Discover courses, lessons, and practice sets matched to your goals, progress, and quiz performance."
        benefits={[
          'Course suggestions based on interests and progress',
          'Weak-topic practice recommendations',
          'Learning path sequencing across related courses',
          'Weekly focus plans powered by your activity',
        ]}
      />

      <section className="card-shadow rounded-2xl border border-slate-100 bg-white p-6">
        <div className="mb-4 flex items-center gap-2">
          <div className="rounded-xl bg-amber-50 p-2 text-amber-700">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Weak topic analysis</h2>
            <p className="text-sm text-slate-500">
              Insights based on your quiz performance.
            </p>
          </div>
        </div>

        {weakTopics.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
            No weak topics detected from current quiz results. Keep practicing!
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {weakTopics.map((item) => (
              <div
                key={`${item.topic}-${item.score}`}
                className="rounded-xl border border-slate-100 bg-slate-50/80 p-4"
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge tone="warning">Needs focus</Badge>
                  <Badge tone="info">{item.score}%</Badge>
                </div>
                <h3 className="font-semibold text-slate-900">{item.topic}</h3>
                <p className="mt-1 text-sm text-slate-500">{item.courseTitle}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
