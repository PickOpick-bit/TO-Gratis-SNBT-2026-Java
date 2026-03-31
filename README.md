# CBT SNBT 2026 – Paten Drilling

A modern **Next.js (App Router)** Computer Based Test web app for SNBT 2026 practice.  
Converted from a single HTML file into a clean, modular React project ready for Vercel deployment.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run in development mode
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## 📁 Project Structure

```
snbt-cbt/
├── app/
│   ├── layout.js          # Root layout (fonts, metadata)
│   ├── page.js            # Main screen router
│   └── globals.css        # All custom CSS (nav buttons, opt styles, etc.)
│
├── components/
│   ├── IntroScreen.js     # Landing screen + subtest selector + social links
│   ├── ExamScreen.js      # Full exam layout (header, stimulus, question, nav)
│   ├── QuestionCard.js    # Question text, image, options, ragu button
│   ├── NavigationPanel.js # Right sidebar with numbered nav buttons
│   ├── Timer.js           # Digital clock + progress bar
│   ├── ResultScreen.js    # Score ring, breakdown, grade
│   ├── ReviewScreen.js    # Answer review with filter tabs + explanations
│   ├── ConfirmModal.js    # "Selesai ujian?" confirmation dialog
│   └── DonateModal.js     # QRIS donation modal
│
├── data/
│   └── examData.js        # All 7 subtests + questions (exported as default)
│
├── lib/
│   ├── useExamState.js    # Central state management hook
│   └── utils.js           # Shared helpers (formatTimer, irtSim, parseStimulus…)
│
├── public/
│   └── images/
│       └── qris.jpg       # ← Place your QRIS image here
│
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🖼️ Images

### QRIS Donation Image
Place your QRIS image at:
```
/public/images/qris.jpg
```

### Question Images (optional)
If any question has an image, add an `image` field to the question object in `examData.js`:
```js
{
  id: "PM01",
  text: "Lihat gambar berikut...",
  image: "pm01-chart.png",   // ← filename only
  options: [...],
  answer: "B",
  explanation: "..."
}
```
Then place the image at `/public/images/pm01-chart.png`.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 7 Subtests | PU, LBI, LBE, PM, PBM, PPU + more |
| Timer | Countdown with color-coded progress bar |
| Ragu-ragu | Flag uncertain questions |
| Navigation | Numbered sidebar with answer status |
| Stimulus | Split-panel for passages/reading texts |
| IRT Scoring | Sigmoid-based score simulation (200–1000) |
| Review Mode | Filter by All / Correct / Wrong / Unanswered |
| Social Links | Instagram + GitHub on intro screen only |
| QRIS Donate | Modal that auto-opens on first visit |

---

## 🌐 Deploy to Vercel

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

---

## 📝 Adding More Questions

Edit `/data/examData.js`. Each subtest follows this structure:

```js
{
  id: "PU",
  label: "Penalaran Umum",
  shortLabel: "PU",
  desc: "Deskripsi subtes...",
  icon: "🧠",
  duration: 30 * 60,   // seconds
  color: "#1d4ed8",
  questions: [
    {
      id: "PU01",
      stimulus: "Teks bacaan (opsional, bisa null)",
      text: "Pertanyaan soal...",
      image: null,        // or "filename.png" from /public/images/
      options: ["Opsi A", "Opsi B", "Opsi C", "Opsi D"],
      answer: "B",        // letter: A, B, C, D, or E
      explanation: "Pembahasan jawaban..."
    }
  ]
}
```

---

## 🛠️ Tech Stack

- **Next.js 14** (App Router)
- **React 18** (hooks: useState, useEffect, useRef, useCallback)
- **Tailwind CSS** (utility-first styling)
- **Plus Jakarta Sans** (Google Fonts)
