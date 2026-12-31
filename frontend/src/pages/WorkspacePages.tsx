import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ApiError, apiRequest } from '../services/api'

type Job = { _id: string; company: string; role: string; description: string; sourceUrl: string | null; application: { status: string } | null; match?: { strengths: string[]; gaps: string[]; suggestions: string[]; generatedAt: string } | null; interviewQuestions?: { questions: string[]; generatedAt: string } | null }
type Application = { _id: string; jobId: string; status: string; appliedAt: string; notes: string; nextActionAt: string | null; job: { company: string; role: string } | null }
type Resume = { _id: string; originalName: string; sizeBytes: number; createdAt: string; analysis: { summary: string; strengths: string[]; gaps: string[]; generatedAt: string } | null }
const statuses = ['applied', 'interviewing', 'offer', 'rejected', 'withdrawn']
const transitions: Record<string, string[]> = { applied: ['applied', 'interviewing', 'offer', 'rejected', 'withdrawn'], interviewing: ['interviewing', 'offer', 'rejected', 'withdrawn'], offer: ['offer'], rejected: ['rejected'], withdrawn: ['withdrawn'] }
const fieldClass = 'mt-1.5 min-h-11 w-full rounded-lg border border-line bg-white px-3 text-sm text-ink'
const buttonClass = 'inline-flex min-h-10 items-center justify-center rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover disabled:opacity-60'
const quietButtonClass = 'inline-flex min-h-10 items-center justify-center rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink hover:bg-slate-50 disabled:opacity-60'
function useLoad<T>(path: string) {
  const [value, setValue] = useState<T | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  async function reload() {
    setLoading(true); setError('')
    try { setValue(await apiRequest<T>(path)) } catch (cause) { setError(cause instanceof ApiError ? cause.message : 'Could not reach the service.') }
    finally { setLoading(false) }
  }
  useEffect(() => { void reload() }, [path])
  return { value, error, loading, reload }
}
function PageMessage({ error, loading, retry }: { error: string; loading: boolean; retry: () => void }) {
  if (loading) return <p className="rounded-xl border border-line bg-white p-6 text-sm text-muted" role="status">Loading…</p>
  if (error) return <div className="rounded-xl border border-rose-200 bg-rose-50 p-5" role="alert"><p className="text-sm text-rose-900">{error}</p><button className={`${quietButtonClass} mt-3`} onClick={retry} type="button">Try again</button></div>
  return null
}

export function JobsPage() {
  const { value: jobs, loading, error, reload } = useLoad<Job[]>('/jobs')
  const [company, setCompany] = useState(''); const [role, setRole] = useState(''); const [description, setDescription] = useState(''); const [sourceUrl, setSourceUrl] = useState('')
  const [editId, setEditId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState('')
  async function saveJob(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage('')
    try { await apiRequest(editId ? `/jobs/${editId}` : '/jobs', { method: editId ? 'PUT' : 'POST', body: JSON.stringify({ company, role, description, sourceUrl: sourceUrl || undefined }) }); setCompany(''); setRole(''); setDescription(''); setSourceUrl(''); setEditId(null); setMessage(editId ? 'Job updated.' : 'Job saved. It is not tracked as an application until you say you have applied.'); await reload() }
    catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not save this job.') } finally { setBusy(false) }
  }
  function edit(job: Job) { setEditId(job._id); setCompany(job.company); setRole(job.role); setDescription(job.description); setSourceUrl(job.sourceUrl ?? ''); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  async function track(jobId: string) {
    try { await apiRequest('/applications', { method: 'POST', body: JSON.stringify({ jobId }) }); await reload() }
    catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not start tracking.') }
  }
  async function remove(job: Job) {
    if (!window.confirm(`Delete ${job.role} at ${job.company}? Its tracked application will also be deleted.`)) return
    try { await apiRequest(`/jobs/${job._id}`, { method: 'DELETE' }); await reload() }
    catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not delete this job.') }
  }
  return <div className="space-y-6">
    <header><h2 className="text-2xl font-semibold text-ink">Saved jobs</h2><p className="mt-1 text-sm text-muted">Add roles manually. Saving a job does not mean you have applied.</p></header>
    <form className="space-y-4 rounded-xl border border-line bg-white p-5 sm:p-6" onSubmit={(event) => void saveJob(event)}>
      <h3 className="font-semibold text-ink">{editId ? 'Edit saved job' : 'Add a job'}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-ink">Company<input className={fieldClass} maxLength={160} onChange={(e) => setCompany(e.target.value)} required value={company} /></label>
        <label className="text-sm font-medium text-ink">Role<input className={fieldClass} maxLength={160} onChange={(e) => setRole(e.target.value)} required value={role} /></label>
      </div>
      <label className="block text-sm font-medium text-ink">Job description<textarea className={`${fieldClass} min-h-36 py-3`} maxLength={30000} onChange={(e) => setDescription(e.target.value)} required value={description} /></label>
      <label className="block text-sm font-medium text-ink">Source URL <span className="font-normal text-muted">(optional)</span><input className={fieldClass} onChange={(e) => setSourceUrl(e.target.value)} type="url" value={sourceUrl} /></label>
      <div className="flex flex-wrap gap-2"><button className={buttonClass} disabled={busy}>{busy ? 'Saving…' : editId ? 'Save changes' : 'Save job'}</button>{editId && <button className={quietButtonClass} onClick={() => { setEditId(null); setCompany(''); setRole(''); setDescription(''); setSourceUrl('') }} type="button">Cancel edit</button>}</div>
      {message && <p aria-live="polite" className="text-sm text-muted">{message}</p>}
    </form>
    <PageMessage error={error} loading={loading} retry={() => void reload()} />
    {jobs && (jobs.length ? <ul className="space-y-3">{jobs.map((job) => <li className="rounded-xl border border-line bg-white p-5" key={job._id}>
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-semibold text-ink">{job.role}</h3><p className="mt-1 text-sm text-muted">{job.company}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">{job.application ? `Tracking: ${job.application.status}` : 'Saved job'}</span></div>
      <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">{job.description}</p>
      <div className="mt-4 flex flex-wrap gap-2"><button className={quietButtonClass} onClick={() => edit(job)} type="button">Edit job</button>{!job.application && <button className={quietButtonClass} onClick={() => void track(job._id)} type="button">Start tracking after applying</button>}<Link className={quietButtonClass} to={`/jobs/${job._id}/match`}>Analyze match</Link><Link className={quietButtonClass} to={`/jobs/${job._id}/interview`}>Interview questions</Link><button className="min-h-10 rounded-lg px-3 text-sm font-semibold text-danger hover:bg-rose-50" onClick={() => void remove(job)} type="button">Delete</button></div>
    </li>)}</ul> : !loading ? <div className="rounded-xl border border-dashed border-line bg-white p-8 text-center"><p className="font-medium text-ink">No saved jobs yet</p><p className="mt-1 text-sm text-muted">Enter a role above to get started.</p></div> : null)}
  </div>
}

export function ApplicationsPage() {
  const { value: records, loading, error, reload } = useLoad<Application[]>('/applications')
  const [message, setMessage] = useState('')
  async function update(record: Application, changes: Partial<Pick<Application, 'status' | 'notes' | 'nextActionAt'>>) {
    try { await apiRequest(`/applications/${record._id}`, { method: 'PUT', body: JSON.stringify(changes) }); setMessage('Application updated. The next-action date does not send a reminder.'); await reload() }
    catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not update this application.') }
  }
  return <div className="space-y-5"><header><h2 className="text-2xl font-semibold text-ink">Tracked applications</h2><p className="mt-1 text-sm text-muted">Track roles you have actually applied to. Dates here do not schedule reminders.</p></header>{message && <p aria-live="polite" className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-900">{message}</p>}<PageMessage error={error} loading={loading} retry={() => void reload()} />
    {records?.length === 0 && !loading && <div className="rounded-xl border border-dashed border-line bg-white p-8 text-center text-sm text-muted">No tracked applications. Open a saved job and start tracking after you apply.</div>}
    {records?.map((record) => <article className="space-y-4 rounded-xl border border-line bg-white p-5" key={record._id}><div><h3 className="font-semibold text-ink">{record.job?.role ?? 'Saved job'} · {record.job?.company ?? 'Unknown company'}</h3><p className="mt-1 text-xs text-muted">Applied {new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(record.appliedAt))}</p><div className="mt-2 flex gap-4 text-sm"><Link className="font-semibold text-brand hover:underline" to={`/jobs/${record.jobId}/match`}>Match</Link><Link className="font-semibold text-brand hover:underline" to={`/jobs/${record.jobId}/interview`}>Interview prep</Link></div></div><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium text-ink">Status<select className={fieldClass} onChange={(e) => void update(record, { status: e.target.value })} value={record.status}>{(transitions[record.status] ?? statuses).map((status) => <option key={status} value={status}>{status}</option>)}</select></label><label className="text-sm font-medium text-ink">Next-action date <span className="font-normal text-muted">(no reminder sent)</span><input className={fieldClass} defaultValue={record.nextActionAt?.slice(0, 10) ?? ''} onBlur={(e) => void update(record, { nextActionAt: e.target.value || null })} type="date" /></label></div><label className="block text-sm font-medium text-ink">Notes<textarea className={`${fieldClass} min-h-24 py-3`} defaultValue={record.notes} onBlur={(e) => void update(record, { notes: e.target.value })} /></label></article>)}
  </div>
}

export function ResumePage() {
  const { value: resume, loading, error, reload } = useLoad<Resume | null>('/resumes')
  const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false)
  async function upload(file?: File) {
    if (!file) return
    if (file.size > 5 * 1024 * 1024) { setMessage('PDF files must be 5 MB or smaller.'); return }
    const form = new FormData(); form.set('file', file); setBusy(true); setMessage('Uploading and extracting text…')
    try { await apiRequest('/resumes', { method: 'POST', body: form }); setMessage('Resume uploaded. You can request an AI analysis below.'); await reload() }
    catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not upload this resume.') }
    finally { setBusy(false) }
  }
  async function analyze() {
    if (!resume) return
    setBusy(true); setMessage('Analyzing resume…')
    try { await apiRequest(`/resumes/${resume._id}/analyze`, { method: 'POST' }); setMessage('Analysis is ready. Review it for accuracy.'); await reload() }
    catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not analyze this resume.') } finally { setBusy(false) }
  }
  async function remove() {
    if (!resume || !window.confirm('Delete your resume and its private file?')) return
    try { await apiRequest(`/resumes/${resume._id}`, { method: 'DELETE' }); await reload() } catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not delete this resume.') }
  }
  return <div className="max-w-3xl space-y-5"><header><h2 className="text-2xl font-semibold text-ink">Resume</h2><p className="mt-1 text-sm text-muted">One PDF, up to 5 MB. Text extraction only; scanned PDFs that require OCR are not supported.</p></header><section className="rounded-xl border border-line bg-white p-5"><label className="block text-sm font-semibold text-ink">Upload or replace PDF<input accept="application/pdf,.pdf" className="mt-3 block w-full text-sm" disabled={busy} onChange={(e) => void upload(e.target.files?.[0])} type="file" /></label></section><PageMessage error={error} loading={loading} retry={() => void reload()} />{resume && <section className="space-y-4 rounded-xl border border-line bg-white p-5"><div><h3 className="font-semibold text-ink">{resume.originalName}</h3><p className="mt-1 text-sm text-muted">{(resume.sizeBytes / 1024).toFixed(0)} KB · uploaded {new Date(resume.createdAt).toLocaleDateString()}</p></div><div className="flex flex-wrap gap-2"><button className={buttonClass} disabled={busy} onClick={() => void analyze()} type="button">{busy ? 'Working…' : resume.analysis ? 'Reanalyze resume' : 'Analyze resume'}</button><button className="min-h-10 rounded-lg px-3 text-sm font-semibold text-danger hover:bg-rose-50" onClick={() => void remove()} type="button">Delete resume</button></div>{resume.analysis && <div className="space-y-3 border-t border-line pt-4"><p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">AI-generated guidance can be inaccurate. Review it for accuracy.</p><p className="leading-6 text-slate-700">{resume.analysis.summary}</p><div className="grid gap-4 sm:grid-cols-2"><List title="Strengths" values={resume.analysis.strengths} /><List title="Gaps to review" values={resume.analysis.gaps} /></div></div>}</section>}{message && <p aria-live="polite" className="text-sm text-muted" role="status">{message}</p>}</div>
}

function List({ title, values }: { title: string; values: string[] }) { return <section><h4 className="font-semibold text-ink">{title}</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">{values.map((value, index) => <li key={`${index}-${value}`}>{value}</li>)}</ul></section> }

export function JobAiPage({ jobId, mode }: { jobId: string; mode: 'match' | 'interview' }) {
  const { value: job, loading, error, reload } = useLoad<Job>(`/jobs/${jobId}`)
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState('')
  async function generate() {
    setBusy(true); setMessage(mode === 'match' ? 'Analyzing match…' : 'Generating practice questions…')
    try { await apiRequest(`/jobs/${jobId}/${mode === 'match' ? 'match' : 'interview-questions'}`, { method: 'POST' }); await reload(); setMessage('AI-generated guidance is ready. Review it for accuracy.') }
    catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not generate this result.') } finally { setBusy(false) }
  }
  const match = job?.match
  const questions = job?.interviewQuestions
  return <div className="max-w-3xl space-y-5"><Link className="text-sm font-semibold text-brand hover:underline" to="/jobs">← Back to saved jobs</Link><PageMessage error={error} loading={loading} retry={() => void reload()} />{job && <><header><p className="text-sm text-muted">{job.company}</p><h2 className="mt-1 text-2xl font-semibold text-ink">{job.role}</h2></header><p className="rounded-lg bg-amber-50 p-3 text-sm leading-5 text-amber-900">AI-generated suggestions can be inaccurate. They are not hiring predictions or decisions.</p><button className={buttonClass} disabled={busy} onClick={() => void generate()} type="button">{busy ? 'Working…' : mode === 'match' ? 'Analyze match' : questions ? 'Regenerate questions' : 'Generate questions'}</button>{message && <p aria-live="polite" className="text-sm text-muted" role="status">{message}</p>}{mode === 'match' && match && <div className="grid gap-4 sm:grid-cols-2"><List title="Strengths" values={match.strengths} /><List title="Gaps" values={match.gaps} /><div className="sm:col-span-2"><List title="Preparation suggestions" values={match.suggestions} /></div></div>}{mode === 'interview' && questions && <ol className="space-y-3">{questions.questions.map((question, index) => <li className="rounded-xl border border-line bg-white p-5 leading-6 text-ink" key={`${index}-${question}`}><span className="mr-2 text-sm font-semibold text-brand">{index + 1}.</span>{question}</li>)}</ol>}</>}</div>
}

export function SettingsPage() {
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  async function removeAccount() {
    if (!window.confirm('Delete your account, resume, saved jobs, applications, and account data? Encrypted backups age out under the published retention policy.')) return
    try { const result = await apiRequest<{ status: string }>('/account', { method: 'DELETE' }); setPending(result.status === 'pending'); setMessage(result.status === 'complete' ? 'Account deletion complete.' : 'Account deletion is pending cleanup.') }
    catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not request account deletion.') }
  }
  async function checkDeletion() {
    try { const result = await apiRequest<{ status: string }>('/account/deletion-status'); setPending(result.status === 'pending'); setMessage(result.status === 'complete' ? 'Account deletion complete.' : 'Cleanup is still pending. You can check again.') }
    catch (cause) { setMessage(cause instanceof ApiError ? cause.message : 'Could not check deletion status.') }
  }
  return <div className="max-w-2xl space-y-5"><header><h2 className="text-2xl font-semibold text-ink">Settings</h2><p className="mt-1 text-sm text-muted">Manage account and privacy controls.</p></header><section className="rounded-xl border border-line bg-white p-5"><h3 className="font-semibold text-ink">AI and privacy</h3><p className="mt-2 text-sm leading-6 text-muted">Resume and job text is sent to the configured AI provider only when you request an analysis. Review generated output for accuracy.</p></section><section className="rounded-xl border border-rose-200 bg-white p-5"><h3 className="font-semibold text-ink">Delete account</h3><p className="mt-2 text-sm leading-6 text-muted">This removes your resume, saved jobs, tracked applications, and account data. Encrypted backup expiry must be published before production. Email verification and password reset are not available in this limited beta.</p><button className="mt-4 min-h-11 rounded-lg bg-danger px-4 text-sm font-semibold text-white hover:opacity-90" onClick={() => void removeAccount()} type="button">Request account deletion</button>{pending && <button className={`${quietButtonClass} ml-2 mt-4`} onClick={() => void checkDeletion()} type="button">Check deletion status</button>}</section>{message && <p aria-live="polite" className="text-sm text-muted" role="status">{message}</p>}</div>
}
