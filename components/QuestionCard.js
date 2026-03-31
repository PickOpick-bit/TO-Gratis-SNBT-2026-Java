'use client'
// /components/QuestionCard.js
// Renders the question text, optional image, answer options, and action buttons.
// This is the main interactive card during the exam.

import Image from 'next/image'
import { OPTS, makeKey, parseStimulus, renderText } from '@/lib/utils'

/**
 * @param {object}   subtest       - Current subtest
 * @param {object}   question      - Current question object
 * @param {number}   questionIndex - 0-based question index
 * @param {object}   answers       - All answers { [key]: optionIndex }
 * @param {object}   ragu          - All ragu flags { [key]: boolean }
 * @param {function} onSelectOption - Called with option index
 * @param {function} onToggleRagu   - Called with no args
 * @param {function} onPrev         - Go to previous question
 * @param {function} onNext         - Go to next question
 * @param {number}   totalQuestions - Total number of questions in subtest
 */
export default function QuestionCard({
  subtest,
  question,
  questionIndex,
  answers,
  ragu,
  onSelectOption,
  onToggleRagu,
  onPrev,
  onNext,
  totalQuestions,
}) {
  if (!question || !subtest) return null

  const key = makeKey(subtest.id, question.id)
  const selectedIndex = answers[key]
  const isRagu = ragu[key]

  return (
    <div className="p-5 max-w-2xl mx-auto">
      {/* Question badge e.g. "PU · Soal 1 dari 15" */}
      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
        {subtest.shortLabel} · Soal {questionIndex + 1} dari {totalQuestions}
      </div>

      {/* Question text */}
      <div
        className="text-slate-700 font-semibold leading-relaxed mb-4"
        style={{ fontSize: '0.97rem' }}
      >
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-sm font-black mr-2 flex-shrink-0">
          {questionIndex + 1}
        </span>
        {/* Render text that might contain HTML entities */}
        <span dangerouslySetInnerHTML={{ __html: renderText(question.text) }} />
      </div>

      {/* Optional question image */}
      {question.image && (
        <div className="mb-4 rounded-xl overflow-hidden border border-slate-200">
          <Image
            src={`/images/${question.image}`}
            alt={`Gambar soal ${questionIndex + 1}`}
            width={600}
            height={350}
            className="w-full object-contain"
          />
        </div>
      )}

      {/* Answer options */}
      <div className="space-y-0">
        {question.options.map((opt, i) => {
          const isSelected = selectedIndex === i
          let optClass = 'opt'
          if (isSelected) optClass += ' selected'

          return (
            <button
              key={i}
              className={optClass}
              onClick={() => onSelectOption(i)}
            >
              <span className="opt-label">{OPTS[i]}.</span>
              <span dangerouslySetInnerHTML={{ __html: renderText(opt) }} />
            </button>
          )
        })}
      </div>

      {/* Navigation & Ragu buttons */}
      <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-100">
        {/* Ragu-ragu toggle */}
        <button
          onClick={onToggleRagu}
          className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1 border ${
            isRagu
              ? 'bg-yellow-500 text-white border-yellow-500'
              : 'border-yellow-400 text-yellow-600 hover:bg-yellow-50'
          }`}
        >
          ⚑ {isRagu ? 'Ragu (ON)' : 'Ragu-Ragu'}
        </button>

        {/* Previous */}
        <button
          onClick={onPrev}
          disabled={questionIndex === 0}
          className="text-xs border border-slate-300 text-slate-500 hover:bg-slate-50 px-3 py-1.5 rounded-lg transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ← Sebelumnya
        </button>

        {/* Next */}
        <button
          onClick={onNext}
          disabled={questionIndex === totalQuestions - 1}
          className="text-xs border border-blue-400 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Berikutnya →
        </button>
      </div>
    </div>
  )
}
