import { Link } from 'react-router'

interface NavigationPlaceholderPageProps {
  title: string
}

function NavigationPlaceholderPage({ title }: NavigationPlaceholderPageProps) {
  return (
    <section className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-medium text-brand">Navigation is ready</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{title}</h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
        This destination is a placeholder for a future UI implementation. No product data or backend service is connected.
      </p>
      <Link
        className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover focus-visible:outline-brand"
        to="/dashboard"
      >
        Back to dashboard
      </Link>
    </section>
  )
}

export default NavigationPlaceholderPage
