// /lib/utils.js
// Shared utility functions used across components.

/** Option labels A-E */
export const OPTS = ['A', 'B', 'C', 'D', 'E']

/**
 * Build a unique answer key for a question.
 * e.g. "PU_PU01"
 */
export const makeKey = (subtestId, questionId) => `${subtestId}_${questionId}`

/**
 * Convert letter answer (e.g. "B") to its index (0-based).
 * Returns -1 if not found.
 */
export const letterToIndex = (letter) => OPTS.indexOf(letter)

/**
 * Format seconds into "X menit" display string.
 */
export const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  if (s === 0) return `${m} menit`
  return `${m} menit ${s}d`
}

/**
 * Format seconds into MM:SS timer string.
 */
export const formatTimer = (seconds) => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * IRT-style score simulation.
 * Returns a score between 200–1000 based on fraction correct.
 */
export const irtSim = (correct, total) => {
  if (total === 0) return 200
  const p = correct / total
  return Math.round(200 + 800 * (1 / (1 + Math.exp(-10 * (p - 0.5)))))
}

/**
 * Parse stimulus text – handles both plain text and HTML strings.
 * If text contains '|', it's treated as a markdown table.
 * Returns an HTML string for dangerouslySetInnerHTML.
 */
export const parseStimulus = (text) => {
  if (!text) return ''

  // If it already contains HTML tags, return as-is
  if (text.includes('<p>') || text.includes('<strong>')) {
    return text
  }

  // Handle markdown table
  if (text.includes('|')) {
    const lines = text.split('\n')
    let html = ''
    let inTable = false
    let headerDone = false

    lines.forEach((line) => {
      const trimmed = line.trim()
      if (trimmed.startsWith('|')) {
        if (!inTable) {
          html += '<div class="overflow-x-auto my-2"><table class="soal-tbl">'
          inTable = true
          headerDone = false
        }
        const cells = trimmed.split('|').slice(1, -1).map((c) => c.trim())
        if (cells.every((c) => c.match(/^-+$/))) {
          headerDone = true
          return
        }
        const tag = !headerDone ? 'th' : 'td'
        html += `<tr>${cells.map((c) => `<${tag}>${c}</${tag}>`).join('')}</tr>`
        if (!headerDone) headerDone = true
      } else {
        if (inTable) {
          html += '</table></div>'
          inTable = false
        }
        if (trimmed) html += `<p>${trimmed}</p>`
      }
    })

    if (inTable) html += '</table></div>'
    return html
  }

  // Plain text: convert newlines to <p> tags
  return text
    .split('\n')
    .map((l) => (l.trim() ? `<p>${l}</p>` : ''))
    .join('')
}

/**
 * Render question/option text – converts newlines to <br>.
 */
export const renderText = (text) => {
  if (!text) return ''
  return text.replace(/\n/g, '<br>')
}
