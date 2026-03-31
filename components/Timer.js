'use client'
// /components/Timer.js
// Displays the countdown timer bar and digital clock in the exam header.
// Receives the remaining seconds and total seconds as props.

import { formatTimer } from '@/lib/utils'

/**
 * @param {number} timerSec - Seconds remaining
 * @param {number} totalSec - Total duration in seconds
 */
export default function Timer({ timerSec, totalSec }) {
  const pct = totalSec > 0 ? timerSec / totalSec : 0
  const barColor =
    pct > 0.5 ? 'bg-yellow-400' : pct > 0.2 ? 'bg-orange-400' : 'bg-red-500'

  return (
    <>
      {/* Digital clock display */}
      <div className="bg-blue-800 rounded-lg px-3 py-1.5 font-mono font-bold text-lg tabular-nums min-w-[5.5rem] text-center text-white">
        {formatTimer(timerSec)}
      </div>

      {/* Progress bar below the header - rendered separately at parent level */}
      {/* The bar width data is passed via CSS variable trick or inline style */}
    </>
  )
}

/**
 * Standalone timer progress bar component (used below the top bar).
 */
export function TimerBar({ timerSec, totalSec }) {
  const pct = totalSec > 0 ? (timerSec / totalSec) * 100 : 0
  const barColor =
    (timerSec / totalSec) > 0.5
      ? 'bg-yellow-400'
      : (timerSec / totalSec) > 0.2
      ? 'bg-orange-400'
      : 'bg-red-500'

  return (
    <div className="w-full bg-blue-200 flex-shrink-0" style={{ height: '4px' }}>
      <div
        className={`h-full timer-bar ${barColor}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
