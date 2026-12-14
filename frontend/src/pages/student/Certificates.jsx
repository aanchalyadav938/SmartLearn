import { useState } from 'react'
import { Award, Printer, Eye } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import EmptyState from '../../components/common/EmptyState'
import { formatDate } from '../../utils/format'
import { APP_NAME } from '../../constants'

export default function Certificates() {
  const { user } = useAuth()
  const { data } = useAppData()
  const [selected, setSelected] = useState(null)

  const certificates = data.certificates.filter(
    (cert) => cert.studentId === user?.userId
  )

  function handlePrint() {
    window.print()
  }

  return (
    <div>
      <PageHeader
        title="Certificates"
        subtitle="Certificates for completed courses. Print or save as PDF from the browser."
      />

      {certificates.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No certificates yet"
          description="Complete a course to unlock a certificate of achievement."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="card-shadow rounded-2xl border border-slate-100 bg-white p-5"
            >
              <div className="mb-3 flex flex-wrap gap-2">
                <Badge tone="success">Completed</Badge>
              </div>
              <div className="mb-4 inline-flex rounded-xl bg-brand-50 p-3 text-brand-700">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{cert.courseTitle}</h3>
              <p className="mt-1 text-sm text-slate-500">
                Issued {formatDate(cert.issuedAt)} · Instructor {cert.teacherName}
              </p>
              <p className="mt-2 text-xs text-slate-400">ID: {cert.id}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button onClick={() => setSelected(cert)}>
                  <Eye className="h-4 w-4" /> View
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSelected(cert)
                    setTimeout(() => window.print(), 250)
                  }}
                >
                  <Printer className="h-4 w-4" /> Print
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Certificate Preview"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button onClick={handlePrint}>
              <Printer className="h-4 w-4" /> Print
            </Button>
          </>
        }
      >
        {selected && (
          <div
            id="certificate-print-area"
            className="rounded-2xl border-2 border-brand-200 bg-gradient-to-br from-white via-brand-50/40 to-white p-8 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
              {APP_NAME}
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900">
              Certificate of Completion
            </h2>
            <p className="mt-6 text-sm text-slate-500">This certifies that</p>
            <p className="mt-2 text-2xl font-semibold text-brand-800">
              {selected.studentName || user?.displayName}
            </p>
            <p className="mt-4 text-sm text-slate-500">
              has successfully completed the course
            </p>
            <p className="mt-2 text-xl font-semibold text-slate-900">
              {selected.courseTitle}
            </p>
            <div className="mt-8 grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase text-slate-400">Completed</p>
                <p className="font-medium">{formatDate(selected.completedAt)}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-slate-400">Issued</p>
                <p className="font-medium">{formatDate(selected.issuedAt)}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-slate-400">Instructor</p>
                <p className="font-medium">{selected.teacherName}</p>
              </div>
            </div>
            <p className="mt-8 text-xs text-slate-400">
              Certificate ID: {selected.id}
            </p>
          </div>
        )}
      </Modal>
    </div>
  )
}
