import { useLayoutEffect, useState } from 'react'

// Prima dată folosim setarea calculatorului, apoi alegerea salvată în browser.
function getFirstTheme() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return localStorage.getItem('theme') ?? (prefersDark ? 'dark' : 'light')
}

function ThemeButton() {
  const [theme, setTheme] = useState(getFirstTheme)
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  // Culorile fiecărei teme sunt în index.css.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function handleClick() {
    localStorage.setItem('theme', nextTheme)
    setTheme(nextTheme)
  }

  return (
    <button
      type="button"
      role="switch"
      className="theme-button"
      aria-checked={theme === 'dark'}
      aria-label="Tema de noapte"
      onClick={handleClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  )
}

export default ThemeButton
