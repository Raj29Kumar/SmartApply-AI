const apiBase = '/api/v1'
let csrfToken: string | null = null

export class ApiError extends Error {
  status: number
  code: string
  constructor(message: string, status: number, code = 'REQUEST_FAILED') {
    super(message)
    this.status = status
    this.code = code
  }
}

async function getCsrfToken() {
  const response = await fetch(`${apiBase}/auth/csrf`, { credentials: 'include' })
  const body = await response.json() as { data?: { csrfToken?: string } }
  csrfToken = body.data?.csrfToken ?? null
  if (!csrfToken) throw new ApiError('Could not verify this request. Refresh and try again.', response.status)
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method ?? 'GET').toUpperCase()
  const headers = new Headers(init.headers)
  if (init.body && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json')
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    if (!csrfToken) await getCsrfToken()
    headers.set('X-CSRF-Token', csrfToken as string)
  }
  const response = await fetch(`${apiBase}${path}`, { ...init, method, headers, credentials: 'include' })
  const body = await response.json() as { data?: T; error?: { code?: string; message?: string } }
  if (!response.ok) throw new ApiError(body.error?.message ?? 'The request could not be completed.', response.status, body.error?.code)
  return body.data as T
}
