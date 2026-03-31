'use client'
// /components/ReviewScreen.js
// Shows all questions with answers, correct answers, and explanations after the exam.
// User can filter by: All / Wrong / Correct / Unanswered.
// Stimulus is shown if the question has one.

import { useState } from 'react'
import Image from 'next/image'
import { OPTS, parseStimulus, renderText } from '@/lib/utils'

const TABS = [
  { key: 'all',        label: 'Semua' },
  { key: 'wrong',      label: 'Salah' },
  { key: 'correct',    label: 'Benar' },
  { key: 'unanswered', label: 'Tidak Dijawab' },
]

/**
 * @param {object}   subtest     - The subtest that was reviewed
 * @param {Array}    reviewData  - Array of { qq, ua, ca, status }
 * @param {function} onBack      - Go back to the result screen
 */
export default function ReviewScreen({ subtest, reviewData, onBack }) {
  const [activeFilter, setActiveFilter] = useState('all')

  if (!subtest || !reviewData) return null

  const correctCount = reviewData.filter((x) => x.status === 'correct').length

  // Apply filter
  const filtered = reviewData.filter(({ status }) => {
    if (activeFilter === 'wrong') return status === 'wrong'
    if (activeFilter === 'correct') return status === 'correct'
    if (activeFilter === 'unanswered') return status === 'skip'
    return true // 'all'
  })

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── Top Bar ── */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-slate-500 hover:text-slate-800 font-bold text-sm transition"
          >
            ← Kembali
          </button>
          <div className="flex-1">
            <div className="font-bold text-slate-800 text-sm">
              Review Jawaban – {subtest.label}
            </div>
          </div>
          {/* Score badge */}
          <span className="bg-blue-100 text-blue-700 font-bold text-xs px-3 py-1 rounded-full">
            {correctCount}/{subtest.questions.length} Benar
          </span>
        </div>

        {/* Filter tabs */}
        <div className="max-w-3xl mx-auto px-4 flex border-t border-slate-100">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`tab ${activeFilter === tab.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Question cards ── */}
      <div className="max-w-3xl mx-auto px-4 py-5 space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center text-slate-400 py-10">
            Tidak ada soal dalam kategori ini.
          </div>
        ) : (
          filtered.map(({ qq, ua, ca, status }, i) => (
            <ReviewCard
              key={qq.id}
              question={qq}
              userAnswer={ua}
              correctAnswer={ca}
              status={status}
              subtest={subtest}
              index={i + 1}
            />
          ))
        )}
      </div>
    </div>
  )
}

// ─── Individual Review Card ───────────────────────────────────────────────────
function ReviewCard({ question, userAnswer, correctAnswer, status, subtest, index }) {
  const isCorrect  = status === 'correct'
  const isWrong    = status === 'wrong'

  // Card border/bg based on result
  const cardBg =
    isCorrect ? 'border-green-200 bg-green-50/30'
    : isWrong  ? 'border-red-200 bg-red-50/30'
    : 'border-slate-200'

  // Header bar bg
  const headerBg =
    isCorrect ? 'bg-green-50 border-green-100'
    : isWrong  ? 'bg-red-50 border-red-100'
    : 'bg-slate-50 border-slate-100'

  const badge      = isCorrect ? '✅' : isWrong ? '❌' : '○'
  const badgeLabel = isCorrect ? 'Benar' : isWrong ? 'Salah' : 'Tidak Dijawab'

  return (
    <div className={`bg-white rounded-xl border ${cardBg} overflow-hidden`}>

      {/* ── Header ── */}
      <div className={`px-4 py-3 flex items-center gap-2 border-b ${headerBg}`}>
        <span>{badge}</span>
        <span className="font-bold text-sm text-slate-700">
          {subtest.shortLabel} – Soal {index}
        </span>
        <span className="text-xs text-slate-400 ml-1">{badgeLabel}</span>
        <span className="ml-auto text-xs text-slate-500">
          {userAnswer !== undefined
            ? `Jawaban Anda: ${OPTS[userAnswer]} · Kunci: ${question.answer}`
            : `Kunci: ${question.answer}`}
        </span>
      </div>

      {/* ── Stimulus (if present) ── */}
      {question.stimulus && (
        <div className="px-4 py-3 bg-blue-50/50 border-b border-blue-100">
          <div className="text-xs font-bold text-blue-500 mb-1.5 uppercase tracking-wide">
            📄 Stimulus
          </div>
          <div
            className="stimulus-box text-xs"
            dangerouslySetInnerHTML={{ __html: parseStimulus(question.stimulus) }}
          />
        </div>
      )}

      {/* ── Question body ── */}
      <div className="p-4">
        {/* Question text */}
        <div
          className="text-slate-700 font-semibold mb-3 text-sm leading-relaxed"
          dangerouslySetInnerHTML={{ __html: renderText(question.text) }}
        />

        {/* Optional question image */}
        {question.image && (
          <div className="mb-3 rounded-xl overflow-hidden border border-slate-200">
            <img
              src={`/images/${question.image}`}
              alt={`Gambar soal ${index}`}
              className="w-full object-contain max-h-64"
            />
          </div>
        )}

        {/* Answer options with highlighting */}
        <div>
          {question.options.map((opt, j) => {
            let optClass = 'opt'
            // Highlight correct answer (green)
            if (j === correctAnswer) optClass += ' show-correct'
            // Highlight user's wrong answer (red)
            if (j === userAnswer && j !== correctAnswer) optClass += ' wrong'
            // If user answered correctly, use stronger green
            if (j === userAnswer && j === correctAnswer) optClass = 'opt correct'

            const icon = j === correctAnswer ? '✓ ' : j === userAnswer ? '✗ ' : ''

            return (
              <div key={j} className={optClass}>
                <span className="opt-label">{OPTS[j]}.</span>
                <span dangerouslySetInnerHTML={{ __html: `${icon}${renderText(opt)}` }} />
              </div>
            )
          })}
        </div>

        {/* Explanation box */}
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <div className="text-xs font-bold text-amber-700 mb-1.5">💡 Pembahasan</div>
          <div
            className="text-sm text-slate-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: renderText(question.explanation) }}
          />
        </div>
      </div>
    </div>
  )
}
