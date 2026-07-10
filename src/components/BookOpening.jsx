import { useCallback, useEffect, useRef, useState } from 'react'
import './book-opening.css'

const BOOK_COVER_SESSION_KEY = 'look-for-the-light:cover-opened'

function MothAndFern() {
  return (
    <svg
      className="book-opening__cover-art"
      viewBox="0 0 260 250"
      aria-hidden="true"
    >
      <g className="book-opening__moth">
        <path d="M130 87c-7 8-9 21-5 35l5 24 5-24c4-14 2-27-5-35Z" />
        <path d="M124 104c-18-25-48-28-71-20 10 5 16 12 20 22-12 4-20 12-25 24 26 5 56-1 78-15" />
        <path d="M136 104c18-25 48-28 71-20-10 5-16 12-20 22 12 4 20 12 25 24-26 5-56-1-78-15" />
        <path d="M122 118c-20 5-36 16-46 34 17 1 32-3 45-13" />
        <path d="M138 118c20 5 36 16 46 34-17 1-32-3-45-13" />
        <path d="M127 88c-7-15-16-20-25-23m31 23c7-15 16-20 25-23" />
        <path d="M89 91c10 5 17 12 22 23m60-23c-10 5-17 12-22 23" />
        <path d="m65 117 28-5m102 5-28-5M82 139l25-12m71 12-25-12" />
      </g>
      <g className="book-opening__fern">
        <path d="M128 225c1-27 4-49 15-70 7-13 18-24 31-34" />
        <path d="M139 165c-11-11-20-13-30-11 6 8 14 13 27 16m8-14c2-14 8-23 17-30 0 12-5 22-18 36m-8 19c-11-10-22-12-32-8 8 8 17 12 30 13m6-5c4-14 12-22 22-27-2 11-9 21-23 32m-7 14c-10-7-19-8-28-4 8 6 16 9 27 9m2-6c6-10 13-16 22-19-3 9-10 16-22 23" />
        <path d="M128 224c-7-15-16-26-29-34" />
      </g>
      <path className="book-opening__loose-line" d="M46 165c17 7 32 7 48 1M169 202c18 2 32-2 43-10" />
    </svg>
  )
}

function EndPaperSketch() {
  return (
    <svg className="book-opening__endpaper-art" viewBox="0 0 300 330" aria-hidden="true">
      <path d="M24 276c41-41 70-80 91-126 12-27 19-57 20-91" />
      <path d="M88 207c-22-6-39-2-53 10 18 5 34 3 49-4m20-33c-21-10-38-10-53-1 18 9 34 10 49 6m16-34c-17-13-34-16-50-10 16 12 31 16 47 15m12-35c-14-13-29-18-44-14 13 13 27 19 43 19" />
      <path d="M95 202c1-22 9-39 24-52-2 19-10 35-26 47m18-25c5-24 16-41 34-51-6 20-17 35-35 45m8-34c6-23 18-38 35-46-7 19-18 33-35 41m11-35c6-20 17-33 32-40-5 17-16 30-31 37" />
      <path d="M167 265c22-38 45-70 79-98m-62 70c-5-17-2-31 8-43 5 14 4 27-4 39m14-23c-2-18 3-31 14-41 3 14 0 27-9 38m15-20c1-17 7-28 19-36 0 13-5 24-15 33m-37 49c17-4 31-1 42 9-15 4-27 1-39-7m13-21c17-2 30 2 39 12-14 2-26-1-36-9" />
      <path d="M68 289c57-7 111-4 164 7" className="book-opening__endpaper-ground" />
    </svg>
  )
}

/**
 * A full-screen, self-contained book cover introduction.
 * The parent should render the archive after `onOpen` is called.
 */
export default function BookOpening({ onOpen }) {
  const [phase, setPhase] = useState('closed')
  const timerRef = useRef(null)
  const hasOpenedRef = useRef(false)

  const openBook = useCallback(() => {
    if (hasOpenedRef.current) return
    hasOpenedRef.current = true
    setPhase('opening')

    try {
      window.sessionStorage.setItem(BOOK_COVER_SESSION_KEY, 'true')
    } catch {
      // The cover still works when session storage is blocked.
    }

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    timerRef.current = window.setTimeout(() => {
      setPhase('opened')
      onOpen?.()
    }, reduceMotion ? 120 : 2050)
  }, [onOpen])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  return (
    <section
      className={`book-opening book-opening--${phase}`}
      aria-label="Look for the Light archive cover"
    >
      <div className="book-opening__atmosphere" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <p className="book-opening__eyebrow">A survivor's illustrated archive</p>

      <div className="book-opening__stage">
        <button
          className="book-opening__book"
          type="button"
          onClick={openBook}
          disabled={phase !== 'closed'}
          aria-label="Open the archive"
        >
          <span className="book-opening__back-cover" aria-hidden="true" />

          <span className="book-opening__page-block" aria-hidden="true">
            <span className="book-opening__page book-opening__page--three" />
            <span className="book-opening__page book-opening__page--two" />
            <span className="book-opening__page book-opening__page--one" />
            <span className="book-opening__endpaper">
              <span className="book-opening__endpaper-kicker">Field notes · Volume I</span>
              <EndPaperSketch />
              <span className="book-opening__endpaper-quote">
                “When you're lost in the darkness,<br /> look for the light.”
              </span>
              <span className="book-opening__endpaper-mark">FIRE<span>FLY</span></span>
            </span>
          </span>

          <span className="book-opening__front-cover">
            <span className="book-opening__front-face">
              <span className="book-opening__spine-stitch" aria-hidden="true" />
              <span className="book-opening__corner book-opening__corner--tl" aria-hidden="true" />
              <span className="book-opening__corner book-opening__corner--br" aria-hidden="true" />
              <span className="book-opening__cover-kicker">FIELD ARCHIVE · 2033—2039</span>
              <span className="book-opening__title">
                <span>LOOK FOR</span>
                <strong>THE LIGHT</strong>
              </span>
              <MothAndFern />
              <span className="book-opening__cover-rule" aria-hidden="true" />
              <span className="book-opening__owner">PROPERTY OF: <em>___________</em></span>
              <span className="book-opening__open-label">
                Open the archive <b aria-hidden="true">↗</b>
              </span>
              <span className="book-opening__elastic" aria-hidden="true" />
            </span>
            <span className="book-opening__inside-cover" aria-hidden="true">
              <span className="book-opening__inside-pocket" />
              <span className="book-opening__inside-note">ENDURE<br />&amp;<br />SURVIVE</span>
              <span className="book-opening__inside-stain" />
            </span>
          </span>
        </button>
      </div>

      <div className="book-opening__instruction" aria-live="polite">
        <span className="book-opening__instruction-line" aria-hidden="true" />
        <span>{phase === 'closed' ? 'Click, tap, or press Enter to begin' : 'Opening the archive…'}</span>
        <span className="book-opening__instruction-line" aria-hidden="true" />
      </div>
    </section>
  )
}
