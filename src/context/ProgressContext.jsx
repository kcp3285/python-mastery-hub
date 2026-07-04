import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { lessons } from '../data/course'
import { db } from '../lib/firebase'
import { useAuth } from './AuthContext'

const ProgressContext = createContext(null)
const STORAGE_KEY = 'python-mastery-progress-v1'
const getLocal = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completed: [], lastLessonId: null } }
  catch { return { completed: [], lastLessonId: null } }
}

export function ProgressProvider({ children }) {
  const { user, firebaseEnabled } = useAuth()
  const [progress, setProgress] = useState(getLocal)
  const [syncing, setSyncing] = useState(false)

  useEffect(() => {
    if (!user || !firebaseEnabled) { setProgress(getLocal()); setSyncing(false); return undefined }
    setSyncing(true)
    const reference = doc(db, 'users', user.uid)
    return onSnapshot(reference, async (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data()
        setProgress({ completed: data.completed || [], lastLessonId: data.lastLessonId || null })
      } else {
        const local = getLocal()
        await setDoc(reference, { ...local, email: user.email, displayName: user.displayName || '', updatedAt: serverTimestamp() })
        setProgress(local)
      }
      setSyncing(false)
    }, () => setSyncing(false))
  }, [user, firebaseEnabled])

  const persist = useCallback(async (next) => {
    setProgress(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    if (user && firebaseEnabled) {
      await setDoc(doc(db, 'users', user.uid), { ...next, email: user.email, displayName: user.displayName || '', updatedAt: serverTimestamp() }, { merge: true })
    }
  }, [user, firebaseEnabled])

  const markComplete = useCallback(async (lessonId) => {
    const completed = progress.completed.includes(lessonId) ? progress.completed : [...progress.completed, lessonId]
    await persist({ completed, lastLessonId: lessonId })
  }, [progress, persist])

  const visitLesson = useCallback(async (lessonId) => {
    if (progress.lastLessonId !== lessonId) await persist({ ...progress, lastLessonId: lessonId })
  }, [progress, persist])

  const percent = Math.round((progress.completed.length / lessons.length) * 100)
  const firstIncomplete = lessons.find((item) => !progress.completed.includes(item.id)) || lessons.at(-1)
  const resumeId = progress.lastLessonId || firstIncomplete.id
  const value = useMemo(() => ({ ...progress, syncing, percent, resumeId, markComplete, visitLesson }), [progress, syncing, percent, resumeId, markComplete, visitLesson])
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export const useProgress = () => useContext(ProgressContext)
