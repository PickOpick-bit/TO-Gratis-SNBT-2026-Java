'use client'
// /lib/useExamState.js
// Central state management hook for the entire CBT application.
// Manages: screen navigation, subtest selection, answers, ragu flags,
//          timer countdown, result calculation, and review data.

import { useState, useEffect, useRef, useCallback } from 'react'
import examData from '@/data/examData'
import { makeKey, letterToIndex } from '@/lib/utils'

// ─── Screen identifiers ───────────────────────────────────────────────────────
export const SCREENS = {
  INTRO:  'intro',
  EXAM:   'exam',
  RESULT: 'result',
  REVIEW: 'review',
}

export default function useExamState() {
  // ── Screen & subtest selection ────────────────────────────────────────────
  const [screen, setScreen]           = useState(SCREENS.INTRO)
  const [subtestIndex, setSubtestIndex] = useState(0)

  // ── Exam state ────────────────────────────────────────────────────────────
  const [curQ, setCurQ]             = useState(0)
  const [answers, setAnswers]       = useState({})   // { 'PU_PU01': 2, ... }
  const [ragu, setRagu]             = useState({})   // { 'PU_PU01': true, ... }

  // ── Timer ─────────────────────────────────────────────────────────────────
  const [timerSec, setTimerSec]     = useState(0)
  const [totalSec, setTotalSec]     = useState(0)
  const timerRef                    = useRef(null)   // holds setInterval id

  // ── Result / review ───────────────────────────────────────────────────────
  const [reviewData, setReviewData] = useState(null) // Array of { qq, ua, ca, status }

  // ── Confirm-finish modal ──────────────────────────────────────────────────
  const [showConfirm, setShowConfirm] = useState(false)

  // ── Donate modal ──────────────────────────────────────────────────────────
  const [showDonate, setShowDonate] = useState(false)

  // Open donate modal automatically on first load
  useEffect(() => {
    setShowDonate(true)
  }, [])

  // ─── Derived helpers ──────────────────────────────────────────────────────
  const currentSubtest = examData.subtests[subtestIndex]

  // ─── Timer logic ──────────────────────────────────────────────────────────
  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const startTimer = useCallback((seconds) => {
    stopTimer()
    setTimerSec(seconds)
    setTotalSec(seconds)

    timerRef.current = setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          // Time's up → auto-finish
          stopTimer()
          finishExam()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }, [stopTimer]) // eslint-disable-line react-hooks/exhaustive-deps

  // Cleanup timer on unmount
  useEffect(() => {
    return () => stopTimer()
  }, [stopTimer])

  // ─── Start exam ───────────────────────────────────────────────────────────
  const startExam = useCallback(() => {
    setCurQ(0)
    setAnswers({})
    setRagu({})
    setReviewData(null)
    setShowConfirm(false)
    setScreen(SCREENS.EXAM)
    startTimer(currentSubtest.duration)
  }, [currentSubtest, startTimer])

  // ─── Answer & navigation ──────────────────────────────────────────────────
  const selectOption = useCallback((optionIndex) => {
    const q   = currentSubtest.questions[curQ]
    const key = makeKey(currentSubtest.id, q.id)
    setAnswers((prev) => ({ ...prev, [key]: optionIndex }))
  }, [currentSubtest, curQ])

  const toggleRagu = useCallback(() => {
    const q   = currentSubtest.questions[curQ]
    const key = makeKey(currentSubtest.id, q.id)
    setRagu((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [currentSubtest, curQ])

  const goToPrev = useCallback(() => {
    setCurQ((prev) => Math.max(0, prev - 1))
  }, [])

  const goToNext = useCallback(() => {
    setCurQ((prev) =>
      Math.min(currentSubtest.questions.length - 1, prev + 1)
    )
  }, [currentSubtest])

  const navigateToQuestion = useCallback((index) => {
    setCurQ(index)
  }, [])

  // ─── Finish exam ──────────────────────────────────────────────────────────
  const confirmFinish = useCallback(() => {
    setShowConfirm(true)
  }, [])

  const cancelFinish = useCallback(() => {
    setShowConfirm(false)
  }, [])

  /**
   * Calculate results and transition to result screen.
   * Builds reviewData array used by both ResultScreen and ReviewScreen.
   */
  const finishExam = useCallback(() => {
    stopTimer()
    setShowConfirm(false)

    const st = examData.subtests[subtestIndex]
    const items = []

    st.questions.forEach((qq) => {
      const key = makeKey(st.id, qq.id)
      const ua  = answers[key]             // user answer (index or undefined)
      const ca  = letterToIndex(qq.answer) // correct answer index

      let status = 'skip'
      if (ua === undefined) {
        status = 'skip'
      } else if (ua === ca) {
        status = 'correct'
      } else {
        status = 'wrong'
      }

      items.push({ qq, ua, ca, status })
    })

    setReviewData(items)
    setScreen(SCREENS.RESULT)
  }, [stopTimer, subtestIndex, answers])

  // ─── Review & reset ───────────────────────────────────────────────────────
  const goToReview = useCallback(() => {
    setScreen(SCREENS.REVIEW)
  }, [])

  const backToResult = useCallback(() => {
    setScreen(SCREENS.RESULT)
  }, [])

  const resetApp = useCallback(() => {
    stopTimer()
    setCurQ(0)
    setAnswers({})
    setRagu({})
    setReviewData(null)
    setShowConfirm(false)
    setScreen(SCREENS.INTRO)
  }, [stopTimer])

  // ─── Donate modal ─────────────────────────────────────────────────────────
  const openDonate  = useCallback(() => setShowDonate(true), [])
  const closeDonate = useCallback(() => setShowDonate(false), [])

  // ─── Return all state & actions ───────────────────────────────────────────
  return {
    // Data
    examData,
    currentSubtest,

    // Screen
    screen,

    // Subtest selection (intro)
    subtestIndex,
    setSubtestIndex,

    // Exam
    curQ,
    answers,
    ragu,

    // Timer
    timerSec,
    totalSec,

    // Modals
    showConfirm,
    showDonate,

    // Results
    reviewData,

    // Actions
    startExam,
    selectOption,
    toggleRagu,
    goToPrev,
    goToNext,
    navigateToQuestion,
    confirmFinish,
    cancelFinish,
    finishExam,
    goToReview,
    backToResult,
    resetApp,
    openDonate,
    closeDonate,
  }
}
