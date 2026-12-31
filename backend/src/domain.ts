export const applicationStatuses = ['applied', 'interviewing', 'offer', 'rejected', 'withdrawn'] as const
export type ApplicationStatus = typeof applicationStatuses[number]

const transitions: Record<ApplicationStatus, readonly ApplicationStatus[]> = {
  applied: ['interviewing', 'offer', 'rejected', 'withdrawn'],
  interviewing: ['offer', 'rejected', 'withdrawn'],
  offer: [], rejected: [], withdrawn: [],
}

export function canTransition(from: ApplicationStatus, to: ApplicationStatus): boolean {
  return from === to || transitions[from].includes(to)
}

export function isCurrentSource(result: { sourceResumeId?: string; sourceTextVersion?: number; sourceDescriptionVersion?: number }, current: { resumeId: string; textVersion: number; descriptionVersion: number }): boolean {
  return result.sourceResumeId === current.resumeId && result.sourceTextVersion === current.textVersion && result.sourceDescriptionVersion === current.descriptionVersion
}
