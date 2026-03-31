'use client'
// /components/ResultScreen.js
// Shows the exam result after finishing:
//   - IRT simulation score (out of 1000) in a donut-style ring
//   - Grade label
//   - Breakdown bars (correct / wrong / unanswered)
//   - Actions: Review answers or Kembali ke Beranda

import { irtSim } from '@/lib/utils'

/**
 * @param {object}   subtest     - The subtest that was just completed
 * @param {Array}    reviewData  - Array of { qq, ua, ca, status } built in useExamState
 * @param {function} onReview    - Switch to the review screen
 * @param {function} onReset     - Go back to the intro / home screen
 */
export default function ResultScreen({ subtest, reviewData, onReview, onReset }) {
  if (!subtest || !reviewData) return null

  // Calculate stats from reviewData
  const correct = reviewData.filter((x) => x.status === 'correct').length
  const wrong   = reviewData.filter((x) => x.status === 'wrong').length
  const skip    = reviewData.filter((x) => x.status === 'skip').length
  const total   = subtest.questions.length

  const score = irtSim(correct, total)
  const pct   = Math.round((correct / total) * 100)

  // Grade label based on score
  const grade =
    score >= 800 ? '🥇 Sangat Baik'
    : score >= 600 ? '🥈 Baik'
    : score >= 400 ? '🥉 Cukup'
    : '📚 Perlu Ditingkatkan'

  // Donut ring style
  const deg = Math.round((score / 1000) * 360)
  const donutStyle = {
    background: `conic-gradient(${subtest.color} ${deg}deg, #e2e8f0 ${deg}deg)`,
  }

  // Breakdown rows
  const breakdown = [
    { label: '✅ Benar', count: correct, color: '#16a34a' },
    { label: '❌ Salah', count: wrong,   color: '#dc2626' },
    { label: '○ Tidak Dijawab', count: skip, color: '#94a3b8' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      <div className="max-w-2xl mx-auto pt-6">

        {/* ── Page title ── */}
        <div className="text-center mb-6">
          <div className="text-2xl font-black text-blue-700">Hasil Ujian Selesai 🎉</div>
          <div className="text-slate-400 text-sm mt-1">SNBT 2026 – Paten Drilling Soal</div>
        </div>

        {/* ── Score card ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4 text-center">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
            Skor IRT Simulasi
          </div>

          {/* Donut ring */}
          <div className="flex justify-center mb-4">
            <div className="score-ring" style={donutStyle}>
              <div className="score-ring-inner">
                <div className="text-3xl font-black text-blue-700">{score}</div>
                <div className="text-xs text-slate-400 font-medium">/ 1000</div>
              </div>
            </div>
          </div>

          <div className="text-lg font-bold mb-1">{grade}</div>
          <div className="text-sm text-slate-500">
            {correct} benar · {wrong} salah · {skip} tidak dijawab ({pct}%)
          </div>
        </div>

        {/* ── Breakdown card ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-4">
          <div className="text-sm font-bold text-slate-500 mb-3">Detail Hasil</div>
          <div className="space-y-2">
            {breakdown.map(({ label, count, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="text-sm text-slate-600 w-32 font-medium">{label}</div>
                <div className="flex-1 progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${(count / total) * 100}%`,
                      background: color,
                    }}
                  />
                </div>
                <div
                  className="text-sm font-bold"
                  style={{ color, minWidth: '2rem', textAlign: 'right' }}
                >
                  {count}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Action buttons ── */}
        <div className="flex gap-3">
          <button
            onClick={onReset}
            className="flex-1 py-3 rounded-xl border border-slate-300 text-slate-600 font-semibold hover:bg-slate-50 transition"
          >
            🏠 Kembali ke Beranda
          </button>
          <button
            onClick={onReview}
            className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition shadow-lg shadow-blue-200"
          >
            📋 Review Jawaban
          </button>
        </div>
      </div>
    </div>
  )
}
