import { useState } from 'react'
import { updateDocument } from '../api'
import { isPhoto } from '../fileTypes'
import Markdown from './Markdown'
import PlainText from './PlainText'

function TextPanel({ doc, onChanged }) {
  const fromPhoto = isPhoto(doc.fileType)
  // La o poză nouă, textul e deschis, ca să fie verificat înainte de rezumat.
  const [open, setOpen] = useState(fromPhoto && doc.summaries.length === 0)
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  if (!doc.extractedText) {
    return null
  }

  function startEditing() {
    setText(doc.extractedText)
    setError(null)
    setEditing(true)
  }

  async function handleSave(event) {
    event.preventDefault()
    setSaving(true)
    setError(null)

    try {
      await updateDocument(doc.id, { extractedText: text })
      setEditing(false)
      onChanged()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <details
      className="panel text-panel"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>
        {fromPhoto ? 'Textul citit din poză' : 'Textul documentului'}
      </summary>
      {fromPhoto && (
        <p className="notice">
          AI-ul poate greși. Compară textul cu poza înainte să înveți după el.
        </p>
      )}

      {editing ? (
        <form onSubmit={handleSave}>
          <textarea
            aria-label="Textul documentului"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={14}
            disabled={saving}
          />
          <p>Formulele stau între $$ și $$.</p>
          {error && <p className="error">{error}</p>}
          <div className="actions">
            <button
              type="submit"
              className="primary"
              disabled={saving || !text.trim()}
            >
              {saving ? 'Se salvează...' : 'Salvează'}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              disabled={saving}
            >
              Anulează
            </button>
          </div>
        </form>
      ) : (
        open && (
          <>
            {fromPhoto ? (
              <Markdown>{doc.extractedText}</Markdown>
            ) : (
              <PlainText>{doc.extractedText}</PlainText>
            )}
            <button type="button" className="link" onClick={startEditing}>
              Corectează textul
            </button>
          </>
        )
      )}
    </details>
  )
}

export default TextPanel
