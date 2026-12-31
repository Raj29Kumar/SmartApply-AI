import type { DashboardData } from '../types/dashboard'

export const mockDashboardData: DashboardData = {
  metrics: [
    {
      label: 'Saved jobs',
      value: 0,
      deltaLabel: 'Roles saved for review',
      icon: 'briefcase',
      accentClass: 'bg-indigo-50 text-brand',
    },
    {
      label: 'Tracked applications',
      value: 0,
      deltaLabel: 'Jobs you have applied to',
      icon: 'calendar',
      accentClass: 'bg-blue-50 text-info',
    },
    {
      label: 'Interviewing',
      value: 0,
      deltaLabel: 'Applications in interview stage',
      icon: 'sparkle',
      accentClass: 'bg-emerald-50 text-success',
    },
    {
      label: 'Offers',
      value: 0,
      deltaLabel: 'Offers recorded',
      icon: 'close',
      accentClass: 'bg-rose-50 text-danger',
    },
  ],
  statusBreakdown: [],
  recentApplications: [],
}
