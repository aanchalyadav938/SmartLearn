import { Bot } from 'lucide-react'
import ComingSoon from '../../components/common/ComingSoon'
import PageHeader from '../../components/common/PageHeader'

export default function SmartTutor() {
  return (
    <div>
      <PageHeader
        title="Smart Tutor"
        subtitle="AI-assisted tutoring is planned for a later phase of Smart Learn."
      />
      <ComingSoon
        icon={Bot}
        title="Smart Tutor"
        description="Get contextual explanations, practice hints, and guided walkthroughs tailored to the lesson you are studying."
        benefits={[
          'Ask follow-up questions on any lesson concept',
          'Receive step-by-step hints without spoiling answers',
          'Generate quick practice drills for weak topics',
          'Summarize long lessons into revision notes',
        ]}
      />
    </div>
  )
}
