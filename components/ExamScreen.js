'use client'
// /components/ExamScreen.js
// The main exam interface — full-height layout with:
//   - Top bar (subtest name, question counter, timer, finish button)
//   - Timer progress bar
//   - Optional stimulus panel (left) when question has stimulus
//   - Question card (center)
//   - Navigation sidebar (right)
//   - Confirm-finish modal

import Timer, { TimerBar } from '@/components/Timer'
import QuestionCard from '@/components/QuestionCard'
import NavigationPanel from '@/components/NavigationPanel'
import ConfirmModal from '@/components/ConfirmModal'
import { makeKey, parseStimulus } from '@/lib/utils'

/**
 * @param {object}   subtest        - Current subtest data
 * @param {number}   curQ           - Current question index (0-based)
 * @param {object}   answers        - { [key]: optionIndex }
 * @param {object}   ragu           - { [key]: boolean }
 * @param {number}   timerSec       - Seconds remaining
 * @param {number}   totalSec       - Total duration in seconds
 * @param {boolean}  showConfirm    - Whether confirm-finish modal is open
 * @param {function} onSelectOption - Select an answer option
 * @param {function} onToggleRagu   - Toggle ragu-ragu on current question
 * @param {function} onPrev         - Go to previous question
 * @param {function} onNext         - Go to next question
 * @param {function} onNavigate     - Jump to specific question index
 * @param {function} onConfirmFinish- Open the confirm-finish modal
 * @param {function} onFinish       - Actually finish the exam
 * @param {function} onCancelFinish - Close the confirm modal
 */
export default function ExamScreen({
  subtest,
  curQ,
  answers,
  ragu,
  timerSec,
  totalSec,
  showConfirm,
  onSelectOption,
  onToggleRagu,
  onPrev,
  onNext,
  onNavigate,
  onConfirmFinish,
  onFinish,
  onCancelFinish,
}) {
  if (!subtest) return null

  const question = subtest.questions[curQ]

  // Count how many questions this subtest has answered
  const answeredCount = subtest.questions.filter(
    (qq) => answers[makeKey(subtest.id, qq.id)] !== undefined
  ).length

  const hasStimulus = !!question?.stimulus

  return (
    // Full-height flex column
    <div className="flex flex-col" style={{ height: '100dvh' }}>

      {/* ── Top Bar ── */}
      <div className="bg-blue-700 text-white flex items-center gap-3 px-4 py-2.5 shadow-md flex-shrink-0">
        <div className="flex-1 min-w-0">
          <div className="font-bold text-sm truncate">{subtest.label}</div>
          <div className="text-blue-200 text-xs">
            Soal <span className="font-bold">{curQ + 1}</span> dari{' '}
            <span className="font-bold">{subtest.questions.length}</span>
          </div>
        </div>

        {/* Digital timer */}
        <Timer timerSec={timerSec} totalSec={totalSec} />

        {/* Finish button */}
        <button
          onClick={onConfirmFinish}
          className="bg-white text-blue-700 font-bold px-4 py-1.5 rounded-lg text-sm hover:bg-blue-50 transition whitespace-nowrap"
        >
          Selesai ✓
        </button>
      </div>

      {/* ── Timer Progress Bar ── */}
      <TimerBar timerSec={timerSec} totalSec={totalSec} />

      {/* ── Body: Stimulus | Question | Nav ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT: Stimulus panel (hidden when no stimulus or on mobile) */}
        {hasStimulus && (
          <div className="stimulus-panel-mobile w-5/12 border-r border-slate-200 overflow-y-auto bg-white flex-shrink-0">
            <div className="p-4">
              <div className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <span>📄</span> Teks Bacaan / Stimulus
              </div>
              <div
                className="stimulus-box"
                dangerouslySetInnerHTML={{
                  __html: parseStimulus(question.stimulus),
                }}
              />
            </div>
          </div>
        )}

        {/* CENTER: Question panel */}
        <div className="flex-1 overflow-y-auto bg-white">
          <QuestionCard
            subtest={subtest}
            question={question}
            questionIndex={curQ}
            answers={answers}
            ragu={ragu}
            onSelectOption={onSelectOption}
            onToggleRagu={onToggleRagu}
            onPrev={onPrev}
            onNext={onNext}
            totalQuestions={subtest.questions.length}
          />
        </div>

        {/* RIGHT: Navigation sidebar */}
        <NavigationPanel
          subtest={subtest}
          curQ={curQ}
          answers={answers}
          ragu={ragu}
          onNavigate={onNavigate}
        />
      </div>

      {/* ── Confirm Finish Modal ── */}
      <ConfirmModal
        isOpen={showConfirm}
        answered={answeredCount}
        total={subtest.questions.length}
        onConfirm={onFinish}
        onCancel={onCancelFinish}
      />
    </div>
  )
}
