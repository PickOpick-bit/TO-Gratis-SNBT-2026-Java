'use client'
// /components/NavigationPanel.js
// Right sidebar showing numbered question navigation buttons.
// Each button is colored based on answer state: answered, ragu-ragu, current, unanswered.

import { makeKey } from '@/lib/utils'

/**
 * @param {object}   subtest     - Current subtest object (id, questions[])
 * @param {number}   curQ        - Current question index (0-based)
 * @param {object}   answers     - { [key]: optionIndex }
 * @param {object}   ragu        - { [key]: boolean }
 * @param {function} onNavigate  - Called with question index when user clicks a nav button
 */
export default function NavigationPanel({ subtest, curQ, answers, ragu, onNavigate }) {
  if (!subtest) return null

  return (
    <div
      className="nav-sidebar-mobile w-48 border-l border-slate-200 bg-slate-50 overflow-y-auto flex-shrink-0 flex flex-col"
      id="nav-sidebar"
    >
      {/* Question number grid */}
      <div className="p-3 flex-1">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Navigasi Soal
        </div>
        <div className="grid grid-cols-5 gap-1 mb-4">
          {subtest.questions.map((qq, i) => {
            const key = makeKey(subtest.id, qq.id)
            const isAnswered = answers[key] !== undefined
            const isRagu = ragu[key]
            const isCurrent = i === curQ

            // Build class string for the button
            let btnClass = 'btn-nav'
            if (isCurrent) btnClass += ' btn-current'
            if (isRagu) btnClass += ' btn-ragu-state'
            else if (isAnswered) btnClass += ' btn-answered'

            return (
              <button
                key={i}
                className={btnClass}
                onClick={() => onNavigate(i)}
                title={`Soal ${i + 1}`}
              >
                {i + 1}
              </button>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="p-3 border-t border-slate-200 space-y-1.5">
        <div className="text-xs text-slate-400 font-medium">Keterangan</div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="btn-nav btn-answered" style={{ fontSize: '0.6rem' }}>✓</span>
          Dijawab
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="btn-nav btn-ragu-state" style={{ fontSize: '0.6rem' }}>⚑</span>
          Ragu-ragu
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="btn-nav">○</span>
          Belum
        </div>
      </div>
    </div>
  )
}
