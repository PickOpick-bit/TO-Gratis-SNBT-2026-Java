'use client'
// /components/IntroScreen.js
// The landing/intro screen where users select a subtest before starting the exam.
// Shows subtest tiles, selected subtest details, start button, and social links.
// Social links (GitHub + Instagram) are ONLY shown here, never on other screens.

import { formatDuration } from '@/lib/utils'

/**
 * @param {Array}    subtests         - All available subtests from examData
 * @param {number}   selectedIndex    - Currently selected subtest index
 * @param {function} onSelectSubtest  - Called with subtest index
 * @param {function} onStart          - Called when user clicks "Mulai Ujian"
 * @param {function} onOpenDonate     - Opens the donation modal
 */
export default function IntroScreen({
  subtests,
  selectedIndex,
  onSelectSubtest,
  onStart,
  onOpenDonate,
}) {
  const selected = subtests[selectedIndex]

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div
        className="bg-white rounded-2xl shadow-xl w-full overflow-hidden"
        style={{ maxWidth: '860px' }}
      >
        {/* ── Header Banner ── */}
        <div className="bg-gradient-to-br from-blue-700 to-blue-500 px-8 py-6 text-white flex items-center justify-between gap-6">
          <div>
            <div className="text-xs font-bold tracking-widest text-blue-200 uppercase mb-1">
              E-Book Paten Drilling
            </div>
            <div className="text-3xl font-black mb-0.5">SNBT 2026</div>
            <div className="text-blue-100 text-sm">
              Computer Based Test · Simulasi UTBK
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <div className="text-blue-200 text-xs mb-1">Total Sub-Tes</div>
            <div className="text-5xl font-black text-white opacity-25">
              {subtests.length}
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="p-6 flex flex-col lg:flex-row gap-5">

          {/* LEFT: Subtest tile grid */}
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Pilih Sub-Tes
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {subtests.map((st, i) => {
                const isActive = selectedIndex === i
                return (
                  <button
                    key={st.id}
                    className={`subtest-card ${isActive ? 'active' : ''}`}
                    style={{ '--tile-color': st.color }}
                    onClick={() => onSelectSubtest(i)}
                  >
                    {/* Top row: icon + label badge */}
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="text-xl">{st.icon}</span>
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0"
                        style={{
                          background: `${st.color}22`,
                          color: st.color,
                        }}
                      >
                        {st.shortLabel}
                      </span>
                    </div>

                    {/* Subtest full name */}
                    <div className="font-bold text-slate-700 text-sm leading-tight">
                      {st.label}
                    </div>

                    {/* Metadata: question count + duration */}
                    <div className="text-xs text-slate-400 mt-0.5">
                      {st.questions.length} soal &nbsp;·&nbsp; {formatDuration(st.duration)}
                    </div>

                    {/* Active indicator bar at bottom */}
                    {isActive && (
                      <div
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl"
                        style={{ background: st.color }}
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* RIGHT: Selected subtest detail + actions */}
          <div className="lg:w-72 flex flex-col gap-4">
            {/* Detail info box */}
            {selected && (
              <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700 font-medium border border-blue-100 flex-1 min-h-0">
                {/* Icon + name */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{selected.icon}</span>
                  <div>
                    <div className="font-bold text-blue-800 text-base">
                      {selected.label}
                    </div>
                    <div className="text-blue-500 text-xs font-semibold">
                      {selected.shortLabel}
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-blue-400">Jumlah Soal</span>
                    <span className="font-bold">{selected.questions.length} butir</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-400">Waktu</span>
                    <span className="font-bold">{formatDuration(selected.duration)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-400">Penilaian</span>
                    <span className="font-bold">IRT Scoring</span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-blue-100 text-blue-500 leading-relaxed">
                    {selected.desc}
                  </div>
                </div>
              </div>
            )}

            {/* Start button */}
            <button
              onClick={onStart}
              className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold py-3.5 rounded-xl text-base shadow-lg shadow-blue-200 transition"
            >
              Mulai Ujian ▶
            </button>

            <p className="text-center text-xs text-slate-400">
              Timer otomatis mulai. Jawaban tersimpan per soal.
            </p>

            {/* Donate button */}
            <div className="text-center">
              <button
                onClick={onOpenDonate}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-sm"
              >
                Donate via QRIS
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Social Links (ONLY visible on intro screen) ── */}
      {/* Per requirements: these links must NOT appear on exam/result/review screens */}
      <div className="fixed bottom-5 right-5 z-40 bg-black/80 text-white rounded-xl border border-white/20 p-3 shadow-xl backdrop-blur-sm">
        <div className="text-xs text-slate-200 font-semibold mb-2">Ikuti kami</div>
        <div className="flex items-center gap-2">
          {/* Instagram */}
          <a
            href="https://instagram.com/_pikopick"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition text-xs"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5">
              <path
                fill="currentColor"
                d="M17.8 4H6.2C4.7 4 3.5 5.2 3.5 6.7v11.6c0 1.5 1.2 2.7 2.7 2.7h11.6c1.5 0 2.7-1.2 2.7-2.7V6.7c0-1.5-1.2-2.7-2.7-2.7zm-5.8 3.8A5.2 5.2 0 0 1 17.2 13a5.2 5.2 0 0 1-5.2 5.2A5.2 5.2 0 0 1 6.8 13a5.2 5.2 0 0 1 5.2-5.2zm6.1-1.4a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0z"
              />
            </svg>
            Instagram
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/PickOpick-bit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition text-xs"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5">
              <path
                fill="currentColor"
                d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6 0-.3 0-1.1 0-2.1-3.3.7-4-1.6-4-1.6-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.1-3.2-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3.1 1.2a10.8 10.8 0 0 1 5.6 0c2.2-1.5 3.1-1.2 3.1-1.2.6 1.5.2 2.6.1 2.9.7.8 1.1 1.9 1.1 3.2 0 4.5-2.8 5.5-5.4 5.8.4.3.8.9.8 1.9 0 1.4 0 2.5 0 2.8 0 .4.2.7.8.6A12 12 0 0 0 12 0z"
              />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}
