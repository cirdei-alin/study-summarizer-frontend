// Butonul unui tip de rezumat. Stările: new, generating, outdated și ready.
function TypeButton({ label, state, selected, onClick }) {
  return (
    <button
      type="button"
      className={`type-button ${state}`}
      aria-pressed={selected}
      onClick={onClick}
    >
      {label}
      {state === 'generating' && (
        <span className="spinner" role="img" aria-label="se generează" />
      )}
      {state === 'outdated' && <span className="badge">vechi</span>}
      {state === 'ready' && (
        <svg className="badge" viewBox="0 0 24 24" role="img" aria-label="gata">
          <path d="m7 12.5 3.5 3.5L17 9" />
        </svg>
      )}
    </button>
  )
}

export default TypeButton
