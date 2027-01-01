import { clearSnapshot, flushProgress, offlineSnapshot, optimisticProgress, pendingProgress, queueProgress, saveSnapshot, subscribeQueue } from '../lib/offlineQueue'
import { reviewBuffer } from '../lib/reviewBuffer'
import { subscribeByok } from '../lib/byok'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { api, ApiFailure } from '../lib/api'
import { readChoice, saveChoice } from '../lib/storage'
import type {
  AuthLoginRequest, AuthRegisterRequest, ChatTurnResponse, MeResponse, SttResponse,
  UserProfile, UpdatePreferencesRequest, UpsertProgressRequest,
} from '../types/api'
import { SessionContext, type SessionState } from './useSession'

const initial: SessionState = {
  user: null, stats: null, quota: null, lessonsProgress: [], jlptSummary: [],
  isLoading: true, isApiOffline: false,
}

type LocalPreferences = Pick<UserProfile, 'current_jlpt' | 'lang_ui'>

function defaults() {
  return {
    lang_ui: readChoice('lang_ui', ['id', 'en'] as const, 'id'),
    current_jlpt: readChoice('jlpt', ['N5', 'N4', 'N3'] as const, 'N5'),
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initial)
  const [isSyncing, setSyncing] = useState(false)
  const account = useRef<string | undefined>(undefined)
  const id = state.user?.id
  const pendingProgressCount = useSyncExternalStore(subscribeQueue, () => id ? pendingProgress(id).length : 0)
  const pendingReviewCount = useSyncExternalStore(subscribeQueue, () => id ? reviewBuffer(id).size : 0)
  useEffect(() => { if (!state.isLoading && state.user) saveSnapshot(state) }, [state])
  const [local, setLocal] = useState<LocalPreferences>(defaults)
  const edits = useRef<Partial<LocalPreferences>>({})
  const started = useRef(false)
  const queue = useRef(Promise.resolve())

  // Serialize mutations with session hydration so rapid switches cannot restore stale state.
  const run = useCallback((task: () => Promise<void>) => {
    const result = queue.current.then(task)
    queue.current = result.catch(error => {
      if (error instanceof ApiFailure && error.status === 401) {
        account.current = undefined
        api.clearFallbackToken()
        clearSnapshot()
        setState({ ...initial, isLoading: false, isApiOffline: false })
        return
      }
      if (!(error instanceof ApiFailure) || !error.code || error.status >= 500) {
        setState(prev => ({ ...prev, isLoading: false, isApiOffline: true }))
      }
    })
    return result
  }, [])

  const hydrate = useCallback(async (me: MeResponse) => {
    account.current = me.user.id
    const cached = offlineSnapshot(initial)
    setState(prev => {
      const localState = prev.user?.id === me.user.id ? prev : cached
      const base = localState.user?.id === me.user.id ? localState : initial
      return { ...base, ...me }
    })
    const buffer = reviewBuffer(me.user.id)
    await flushProgress(me.user.id)
    if (buffer.size && await buffer.flush()) {
      const { due_count, total_count } = await api.getSrsDue({ limit: 1 })
      me.stats = { ...me.stats, srs_due_count: due_count, srs_total_count: total_count }
    }
    const [progress, quota] = await Promise.all([api.progress(), api.quota()])
    const { current_jlpt, lang_ui } = me.user
    const choices = { current_jlpt, lang_ui, ...edits.current }
    saveChoice('jlpt', choices.current_jlpt)
    saveChoice('lang_ui', choices.lang_ui)
    setLocal(choices)
    const stats = { ...me.stats, lessons_completed: progress.lessons.filter(row => row.completed_at).length }
    setState({
      user: me.user, stats, lessonsProgress: progress.lessons, jlptSummary: progress.jlpt_summary,
      quota, isApiOffline: false, isLoading: false,
    })
  }, [])

  const refreshSession = useCallback(() => {
    edits.current = {}
    return run(async () => {
      setSyncing(true)
      try {
        const me = await api.me()
        await hydrate(me)
      } catch (error) {
        if (error instanceof ApiFailure && error.status === 401) {
          account.current = undefined
          api.clearFallbackToken()
          clearSnapshot()
          setState({ ...initial, isLoading: false, isApiOffline: false })
          return
        }
        const cached = offlineSnapshot(initial)
        account.current ??= cached.user?.id
        setState(prev => ({ ...(prev.user ? prev : cached), isLoading: false, isApiOffline: true }))
      } finally {
        setSyncing(false)
      }
    })
  }, [hydrate, run])

  const login = useCallback((input: AuthLoginRequest) => {
    edits.current = {}
    return run(async () => {
      setSyncing(true)
      try {
        const me = await api.login(input)
        await hydrate(me)
      } finally {
        setSyncing(false)
      }
    })
  }, [hydrate, run])

  const register = useCallback((input: AuthRegisterRequest) => {
    edits.current = {}
    return run(async () => {
      setSyncing(true)
      try {
        const me = await api.register(input)
        await hydrate(me)
      } finally {
        setSyncing(false)
      }
    })
  }, [hydrate, run])

  const logout = useCallback(() => {
    edits.current = {}
    return run(async () => {
      setSyncing(true)
      try {
        await api.logout().catch(() => { /* Clear local session even if offline. */ })
      } finally {
        account.current = undefined
        api.clearFallbackToken()
        clearSnapshot()
        setState({ ...initial, isLoading: false, isApiOffline: false })
        setSyncing(false)
      }
    })
  }, [run])

  useEffect(() => {
    if (!started.current) {
      started.current = true
      void refreshSession()
    }
    const offline = () => setState(prev => ({ ...prev, isApiOffline: true }))
    window.addEventListener('offline', offline)
    window.addEventListener('online', refreshSession)
    return () => {
      window.removeEventListener('offline', offline)
      window.removeEventListener('online', refreshSession)
    }
  }, [refreshSession])

  const refreshQuota = useCallback(() => {
    if (!navigator.onLine || !account.current) return
    const id = account.current
    void run(async () => {
      const quota = await api.quota()
      if (id === account.current) setState(prev => ({ ...prev, quota }))
    }).catch(() => { /* The local provider indicator remains available. */ })
  }, [run])

  useEffect(() => subscribeByok(refreshQuota), [refreshQuota])

  const resetAt = state.quota?.resets_at_utc
  useEffect(() => {
    if (!resetAt) return
    const delay = Date.parse(resetAt) - Date.now()
    if (!(delay > 0)) return
    const timer = setTimeout(refreshQuota, delay + 1000)
    return () => clearTimeout(timer)
  }, [resetAt, refreshQuota])

  const refreshSrsStats = useCallback(() => run(async () => {
    if (!account.current) return
    const { due_count, total_count } = await api.getSrsDue({ limit: 1 })
    setState(prev => ({
      ...prev, stats: prev.stats && { ...prev.stats, srs_due_count: due_count, srs_total_count: total_count },
    }))
  }).catch(() => { /* A counter refresh failure must not undo an acknowledged write. */ }), [run])

  function applyChatQuota(quota: ChatTurnResponse['quota']) {
    setState(prev => ({ ...prev, quota: prev.quota && { ...prev.quota, ...quota } }))
  }

  function applySpeechQuota(usage: SttResponse['quota']) {
    if (state.quota?.day_utc !== usage.day_utc) return refreshQuota()
    setState(prev => prev.quota?.day_utc === usage.day_utc && prev.user?.id === state.user?.id
      ? { ...prev, quota: { ...prev.quota, ...usage } } : prev)
  }

  function updatePreferences(input: UpdatePreferencesRequest) {
    const changes: Partial<LocalPreferences> = {}
    if (input.current_jlpt) {
      changes.current_jlpt = input.current_jlpt
      saveChoice('jlpt', input.current_jlpt)
    }
    if (input.lang_ui) {
      changes.lang_ui = input.lang_ui
      saveChoice('lang_ui', input.lang_ui)
    }
    Object.assign(edits.current, changes)
    setLocal(prev => ({ ...prev, ...changes }))

    if (!account.current) return Promise.resolve()

    return run(async () => {
      const { user } = await api.preferences(input)
      setState(prev => ({ ...prev, user }))
      if (input.current_jlpt) {
        const progress = await api.progress()
        setState(prev => ({ ...prev, jlptSummary: progress.jlpt_summary }))
      }
    })
  }

  function recordStepProgress(input: UpsertProgressRequest) {
    return run(async () => {
      const userId = account.current
      let result
      try {
        if (userId && pendingProgress(userId).length) await flushProgress(userId)
        result = await api.record(input)
      } catch (error) {
        if (!userId || (error instanceof ApiFailure && error.code && error.status < 500)) throw error
        setState(prev => optimisticProgress({ ...prev, isApiOffline: true }, input))
        queueProgress(userId, input)
        return
      }
      const { lesson, jlpt_summary } = result
      setState(prev => ({
        ...prev,
        lessonsProgress: [...prev.lessonsProgress.filter(item => item.lesson_id !== lesson.lesson_id), lesson],
        jlptSummary: jlpt_summary,
        stats: prev.stats && { ...prev.stats, lessons_completed: jlpt_summary.reduce((n, s) => n + s.completed_lessons, 0) },
      }))
    })
  }

  const user = state.user && state.user.username ? { ...state.user, ...local } : null
  const activeJlpt = local.current_jlpt
  return (
    <SessionContext.Provider value={{
      ...state,
      user,
      isAuthenticated: Boolean(user?.username),
      activeJlpt,
      login,
      register,
      logout,
      isSyncing,
      pendingProgressCount,
      pendingReviewCount,
      applyChatQuota,
      applySpeechQuota,
      refreshQuota,
      refreshSrsStats,
      refreshSession,
      updatePreferences,
      recordStepProgress,
    }}>
      {children}
    </SessionContext.Provider>
  )
}
