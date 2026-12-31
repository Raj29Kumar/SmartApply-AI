export type ApplicationStatus =
  | 'Applied'
  | 'Interviewing'
  | 'Offer'
  | 'Rejected'
  | 'Withdrawn'

export interface DashboardMetric {
  label: string
  value: number
  deltaLabel: string
  icon: 'briefcase' | 'calendar' | 'sparkle' | 'close'
  accentClass: string
}

export interface StatusSlice {
  name: ApplicationStatus
  value: number
  color: string
}

export interface RecentApplication {
  id: string
  role: string
  company: string
  initials: string
  companyColor: string
  location: string
  appliedDate: string
  status: ApplicationStatus
}

export interface DashboardData {
  metrics: DashboardMetric[]
  statusBreakdown: StatusSlice[]
  recentApplications: RecentApplication[]
}
