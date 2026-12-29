import { useState } from 'react'
import { isPhoto } from '../fileTypes'
import Markdown from './Markdown'

function TextPanel({ doc }) {
  const fromPhoto = isPhoto(doc.fileType)
  const [open, setOpen] = useState(fromPhoto)

  if (!doc.extractedText) {
    return null
  }

  return (
    <details
      className="text-panel"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>
        {fromPhoto ? 'Textul citit din poză' : 'Textul documentului'}
      </summary>
      {fromPhoto && (
        <p className="text-hint">
          AI-ul poate greși. Compară textul cu poza înainte să înveți după el.
        </p>
      )}
      {open && <Markdown>{doc.extractedText}</Markdown>}
    </details>
  )
}

export default TextPanel
