import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { ApiError } from '../services/api'
import { useAuth } from '../auth/AuthContext'

export default function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const isRegister = mode === 'register'
  const { signIn, register } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError('')
    if (isRegister && password !== confirm) { setError('Passwords do not match.'); return }
    setBusy(true)
    try {
      if (isRegister) await register(email, password, name.trim() || undefined)
      else await signIn(email, password)
      navigate('/dashboard', { replace: true })
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : 'Could not reach the service. Try again.')
    } finally { setBusy(false) }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-4 py-10">
      <section aria-labelledby="auth-title" className="w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-7 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-brand font-bold text-white">S</span>
          <span className="text-lg font-semibold text-ink">SmartApply <span className="text-brand">AI</span></span>
        </div>
        <h1 id="auth-title" className="text-2xl font-semibold tracking-tight text-ink">{isRegister ? 'Create your account' : 'Welcome back'}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">Keep your resume, saved roles, and application progress together.</p>
        {isRegister && <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-5 text-amber-900">Limited beta: email verification and password reset are not available. Do not use a password you rely on elsewhere.</p>}
        <form className="mt-6 space-y-4" onSubmit={submit}>
          {isRegister && <label className="block text-sm font-medium text-ink">Display name <span className="font-normal text-muted">(optional)</span><input autoComplete="name" className="mt-1.5 min-h-11 w-full rounded-lg border border-line px-3" maxLength={80} onChange={(event) => setName(event.target.value)} value={name} /></label>}
          <label className="block text-sm font-medium text-ink">Email<input autoComplete="email" className="mt-1.5 min-h-11 w-full rounded-lg border border-line px-3" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} /></label>
          <label className="block text-sm font-medium text-ink">Password<input autoComplete={isRegister ? 'new-password' : 'current-password'} className="mt-1.5 min-h-11 w-full rounded-lg border border-line px-3" minLength={isRegister ? 10 : undefined} onChange={(event) => setPassword(event.target.value)} required type="password" value={password} /></label>
          {isRegister && <label className="block text-sm font-medium text-ink">Confirm password<input autoComplete="new-password" className="mt-1.5 min-h-11 w-full rounded-lg border border-line px-3" minLength={10} onChange={(event) => setConfirm(event.target.value)} required type="password" value={confirm} /></label>}
          {error && <p aria-live="assertive" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900" role="alert">{error}</p>}
          <button className="min-h-11 w-full rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover disabled:opacity-60" disabled={busy} type="submit">{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}</button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">{isRegister ? 'Already have an account?' : 'New to SmartApply?'}{' '}<Link className="font-semibold text-brand hover:underline" to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create account'}</Link></p>
        {isRegister && <p className="mt-4 text-xs leading-5 text-muted">AI features send resume and job text to the configured provider for processing. Review generated suggestions for accuracy.</p>}
      </section>
    </main>
  )
}
