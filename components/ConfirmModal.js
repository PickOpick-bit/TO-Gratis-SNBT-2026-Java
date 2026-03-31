'use client'
// /components/ConfirmModal.js
// Confirmation dialog shown when the user clicks "Selesai ✓".
// Warns how many questions are unanswered before finishing the exam.

/**
 * @param {boolean}  isOpen       - Whether the modal is shown
 * @param {number}   answered     - Number of questions answered
 * @param {number}   total        - Total number of questions
 * @param {function} onConfirm    - Called when user clicks "Selesai"
 * @param {function} onCancel     - Called when user clicks "Lanjutkan"
 */
export default function ConfirmModal({ isOpen, answered, total, onConfirm, onCancel }) {
  if (!isOpen) return null

  const unanswered = total - answered

  return (
    // Overlay
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      {/* Dialog box */}
      <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 fade-in">
        <div className="text-lg font-bold text-slate-800 mb-2">Selesaikan Ujian?</div>

        {/* Answer summary */}
        <div
          className="text-sm text-slate-600 mb-5 leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: `Soal dijawab: <b>${answered}/${total}</b><br/>Belum dijawab: <b>${unanswered}</b> soal<br/><br/>Setelah klik Selesai, sesi tidak bisa dilanjutkan.`,
          }}
        />

        {/* Warning for unanswered questions */}
        {unanswered > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-xs text-amber-700">
            ⚠️ Masih ada <strong>{unanswered} soal</strong> yang belum dijawab.
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-600 font-semibold hover:bg-slate-50 transition text-sm"
          >
            Lanjutkan
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition text-sm shadow-lg shadow-blue-200"
          >
            Selesai ✓
          </button>
        </div>
      </div>
    </div>
  )
}
