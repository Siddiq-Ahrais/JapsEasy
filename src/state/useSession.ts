import { createContext, useContext } from 'react'
import type {
  ChatTurnResponse, MeResponse, UserProfile, LessonProgressItem, JlptMasterySummary, QuotaResponse,
  UpdatePreferencesRequest, UpsertProgressRequest,
} from '../types/api'

export interface SessionState {
  user: UserProfile | null
  stats: MeResponse['stats'] | null
  lessonsProgress: LessonProgressItem[]
  jlptSummary: JlptMasterySummary[]
  quota: QuotaResponse | null
  isLoading: boolean
  isApiOffline: boolean
}

export interface Session extends SessionState {
  pendingProgressCount: number
  pendingReviewCount: number
  isSyncing: boolean
  recover: (action: 'upgrade' | 'restore', handle: string, passphrase: string) => Promise<void>
  activeJlpt: UserProfile['current_jlpt']
  updatePreferences: (input: UpdatePreferencesRequest) => Promise<void>
  recordStepProgress: (input: UpsertProgressRequest) => Promise<void>
  applyChatQuota: (quota: ChatTurnResponse['quota']) => void
  refreshSrsStats: () => Promise<void>
  refreshSession: () => Promise<void>
}

export const SessionContext = createContext<Session | null>(null)

export function useSession() {
  const session = useContext(SessionContext)
  if (!session) throw new Error('Missing SessionProvider')
  return session
}
