import ComingSoon from '../../components/common/ComingSoon'
import { Sparkles } from 'lucide-react'

export default function AiQuizGenerator() {
  return (
    <ComingSoon
      title="AI Quiz Generator"
      icon={Sparkles}
      description="Teachers will generate draft multiple-choice quizzes from lesson content and review them before publishing."
      benefits={[
        'Generate draft questions from course topics',
        'Review and edit AI suggestions',
        'Approve questions before student release',
        'Reduce quiz preparation time',
      ]}
    />
  )
}
