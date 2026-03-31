'use client'
// /app/page.js
// Root page – acts as a screen router.
// Reads the current screen from useExamState and renders the appropriate component.
// This keeps each screen isolated and the logic centralized in the custom hook.

import useExamState, {SCREENS} from '@/lib/useExamState'
import IntroScreen  from '@/components/IntroScreen'
import ExamScreen   from '@/components/ExamScreen'
import ResultScreen from '@/components/ResultScreen'
import ReviewScreen from '@/components/ReviewScreen'
import DonateModal  from '@/components/DonateModal'

export default function Page() {
  const state = useExamState()

  const {
    // Data
    examData,
    currentSubtest,

    // Screen
    screen,

    // Intro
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

    // Review/result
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
  } = state

  return (
    <>
      {/* ── INTRO SCREEN ─────────────────────────────────────────────────── */}
      {screen === SCREENS.INTRO && (
        <IntroScreen
          subtests={examData.subtests}
          selectedIndex={subtestIndex}
          onSelectSubtest={setSubtestIndex}
          onStart={startExam}
          onOpenDonate={openDonate}
        />
      )}

      {/* ── EXAM SCREEN ──────────────────────────────────────────────────── */}
      {screen === SCREENS.EXAM && (
        <ExamScreen
          subtest={currentSubtest}
          curQ={curQ}
          answers={answers}
          ragu={ragu}
          timerSec={timerSec}
          totalSec={totalSec}
          showConfirm={showConfirm}
          onSelectOption={selectOption}
          onToggleRagu={toggleRagu}
          onPrev={goToPrev}
          onNext={goToNext}
          onNavigate={navigateToQuestion}
          onConfirmFinish={confirmFinish}
          onFinish={finishExam}
          onCancelFinish={cancelFinish}
        />
      )}

      {/* ── RESULT SCREEN ────────────────────────────────────────────────── */}
      {screen === SCREENS.RESULT && (
        <ResultScreen
          subtest={currentSubtest}
          reviewData={reviewData}
          onReview={goToReview}
          onReset={resetApp}
        />
      )}

      {/* ── REVIEW SCREEN ────────────────────────────────────────────────── */}
      {screen === SCREENS.REVIEW && (
        <ReviewScreen
          subtest={currentSubtest}
          reviewData={reviewData}
          onBack={backToResult}
        />
      )}

      {/* ── DONATE MODAL (only on intro screen) ──────────────────────────── */}
      {/* Per requirements: social/donate features only shown on intro screen */}
      {screen === SCREENS.INTRO && (
        <DonateModal isOpen={showDonate} onClose={closeDonate} />
      )}
    </>
  )
}
