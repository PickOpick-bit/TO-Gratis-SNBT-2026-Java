'use client'
// /components/DonateModal.js
// Modal that shows a QRIS donation QR code image.
// Displayed automatically on page load and can be reopened from the Intro screen.

/**
 * @param {boolean}  isOpen   - Whether the modal is visible
 * @param {function} onClose  - Called when modal is closed
 */
export default function DonateModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-[780px] w-full max-h-[calc(90vh-2rem)] overflow-y-auto">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-base font-bold">Donate se ikhlasnya aja</h3>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-900 font-bold text-xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* QRIS image */}
        <div className="p-5 flex flex-col items-center gap-4">
          <div className="w-full flex justify-center">
            {/* Place your qris.jpg in /public/images/qris.jpg */}
            <img
              src="/images/qris.jpg"
              alt="QRIS Donation"
              className="w-full max-w-[720px] max-h-[calc(80vh-140px)] object-contain rounded-lg border p-2 bg-white shadow-sm"
              onError={(e) => {
                // If image not found, show placeholder text
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'block'
              }}
            />
            <div
              className="hidden text-slate-400 text-center py-10"
              style={{ display: 'none' }}
            >
              📷 Letakkan file <code>qris.jpg</code> di folder <code>/public/images/</code>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 font-semibold text-sm transition"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}
