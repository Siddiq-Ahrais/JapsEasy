import { reviewBuffer } from '../lib/reviewBuffer'
import { subscribeByok } from '../lib/byok'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { api, ApiFailure } from '../lib/api'
import { readChoice, saveChoice } from '../lib/storage'
import type { ChatTurnResponse, UserProfile, UpdatePreferencesRequest, UpsertProgressRequest } from '../types/api'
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
  const [local, setLocal] = useState<LocalPreferences>(defaults)
  const edits = useRef<Partial<LocalPreferences>>({})
  const started = useRef(false)
  const queue = useRef(Promise.resolve())

  // Serialize mutations with bootstrap so rapid switches cannot restore stale state.
  const run = useCallback((task: () => Promise<void>) => {
    const result = queue.current.then(task)
    queue.current = result.catch(error => {
      if (!(error instanceof ApiFailure) || !error.code || error.status >= 500 || error.status === 401) {
        setState(prev => ({ ...prev, isLoading: false, isApiOffline: true }))
      }
    })
    return result
  }, [])

  const refreshSession = useCallback(() => {
    // Only choices made after this refresh began take precedence over the server.
    edits.current = {}
    return run(async () => {
      try {
        const me = await api.bootstrap(defaults())
        // Reconnect can happen after the learner has left the deck.
        const buffer = reviewBuffer(me.user.id)
        if (buffer.size && await buffer.flush()) {
          const { due_count, total_count } = await api.getSrsDue({ limit: 1 })
          me.stats.srs_due_count = due_count
          me.stats.srs_total_count = total_count
        }
        const [progress, quota] = await Promise.all([api.progress(), api.quota()])
        const { current_jlpt, lang_ui } = me.user
        const choices = { current_jlpt, lang_ui, ...edits.current }
        saveChoice('jlpt', choices.current_jlpt)
        setLocal(choices)
        setState({ ...me, lessonsProgress: progress.lessons, jlptSummary: progress.jlpt_summary,
          quota, isApiOffline: false, isLoading: false })
      } catch {
        setState(prev => ({ ...prev, isLoading: false, isApiOffline: true }))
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

  useEffect(() => subscribeByok(() => {
    if (!navigator.onLine) return
    void run(async () => {
      const quota = await api.quota()
      setState(prev => ({ ...prev, quota }))
    }).catch(() => { /* The local provider indicator remains available. */ })
  }), [run])

  const refreshSrsStats = useCallback(() => run(async () => {
    const { due_count, total_count } = await api.getSrsDue({ limit: 1 })
    setState(prev => ({
      ...prev, stats: prev.stats && { ...prev.stats, srs_due_count: due_count, srs_total_count: total_count },
    }))
  }).catch(() => { /* A counter refresh failure must not undo an acknowledged write. */ }), [run])

  function applyChatQuota(quota: ChatTurnResponse['quota']) {
    setState(prev => ({ ...prev, quota: prev.quota && { ...prev.quota, ...quota } }))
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
      const { lesson, jlpt_summary } = await api.record(input)
      setState(prev => ({
        ...prev,
        lessonsProgress: [...prev.lessonsProgress.filter(item => item.lesson_id !== lesson.lesson_id), lesson],
        jlptSummary: jlpt_summary,
        stats: prev.stats && { ...prev.stats, lessons_completed: jlpt_summary.reduce((n, s) => n + s.completed_lessons, 0) },
      }))
    })
  }

  // Older PATCH responses can update the profile without undoing a newer selection.
  const user = state.user && { ...state.user, ...local }
  const activeJlpt = local.current_jlpt
  return (
    <SessionContext.Provider value={{ ...state, user, activeJlpt, applyChatQuota, refreshSrsStats, refreshSession, updatePreferences, recordStepProgress }}>
      {children}
    </SessionContext.Provider>
  )
}
