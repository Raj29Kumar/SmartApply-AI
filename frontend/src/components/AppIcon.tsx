export type AppIconName =
  | 'dashboard'
  | 'resume'
  | 'jobs'
  | 'matching'
  | 'interview'
  | 'settings'
  | 'menu'
  | 'close'
  | 'chevron'
  | 'plus'
  | 'arrow'
  | 'briefcase'
  | 'calendar'
  | 'sparkle'
  | 'more'

interface AppIconProps {
  name: AppIconName
  className?: string
}

const iconPaths: Record<AppIconName, string> = {
  dashboard: 'M3 3h8v8H3z M13 3h8v5h-8z M13 10h8v11h-8z M3 13h8v8H3z',
  resume: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h7',
  jobs: 'M3 7h18v14H3z M8 7V4h8v3 M3 12h18 M10 12v2h4v-2',
  matching: 'M8 4H4v4 M4 4l6 6 M16 20h4v-4 M20 20l-6-6 M14 5h6v6 M20 5l-6 6 M10 19H4v-6 M4 19l6-6',
  interview: 'M4 4h16v13H9l-5 4z M8 9h8 M8 13h5',
  settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.8-.1 1.7 1.7 0 0 0-.9 1.5v.2h-3.4v-.2a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.8.2l-.2.1-1.7-2.9.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5v-3.4h.2a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.2-1.8l-.1-.2 2.9-1.7.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V4h3.4v.2a1.7 1.7 0 0 0 1.1 1.6 1.7 1.7 0 0 0 1.8-.2l.2-.1 1.7 2.9-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2v3.4h-.2a1.7 1.7 0 0 0-1.6 1z',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  close: 'M6 6l12 12 M18 6 6 18',
  chevron: 'm7 10 5 5 5-5',
  plus: 'M12 5v14 M5 12h14',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  briefcase: 'M3 7h18v14H3z M8 7V4h8v3 M3 12h18',
  calendar: 'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16',
  sparkle: 'm12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z',
  more: 'M5 12h.01 M12 12h.01 M19 12h.01',
}

function AppIcon({ name, className }: AppIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}

export default AppIcon
