import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import {
  deleteDocument,
  getDownloadUrl,
  summarizeDocument,
  updateDocument,
} from '../api'
import { SUMMARY_TYPES, getSummaryTypeLabel } from '../summaryTypes'

function DocumentItem({ doc, onChanged }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(doc.title)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [summaryType, setSummaryType] = useState('concise')
  const [summarizing, setSummarizing] = useState(false)
  const [showSummary, setShowSummary] = useState(false)

  function startEditing() {
    setTitle(doc.title)
    setError(null)
    setEditing(true)
  }

  function cancelEditing() {
    setEditing(false)
    setError(null)
  }

  async function handleSave(event) {
    event.preventDefault()
    setBusy(true)
    setError(null)

    try {
      await updateDocument(doc.id, { title })
      setEditing(false)
      onChanged()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi documentul „${doc.title}”?`)) {
      return
    }

    setBusy(true)
    setError(null)

    try {
      await deleteDocument(doc.id)
      onChanged()
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  async function handleSummarize() {
    setBusy(true)
    setSummarizing(true)
    setError(null)

    try {
      await summarizeDocument(doc.id, summaryType)
      setShowSummary(true)
      onChanged()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
      setSummarizing(false)
    }
  }

  return (
    <li className="document">
      {editing ? (
        <form className="edit-form" onSubmit={handleSave}>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            maxLength={255}
            autoFocus
          />
          <button type="submit" className="primary" disabled={busy}>
            Salvează
          </button>
          <button type="button" onClick={cancelEditing} disabled={busy}>
            Anulează
          </button>
        </form>
      ) : (
        <>
          <span className="document-title">{doc.title}</span>
          <span className="badge">{doc.fileType}</span>
          <span className={`badge status-${doc.status}`}>{doc.status}</span>
          {doc.originalFilename && (
            <a className="button-link" href={getDownloadUrl(doc.id)}>
              Descarcă
            </a>
          )}
          <button type="button" onClick={startEditing} disabled={busy}>
            Editează
          </button>
          <button
            type="button"
            className="danger"
            onClick={handleDelete}
            disabled={busy}
          >
            Șterge
          </button>
        </>
      )}
      {doc.originalFilename && !editing && (
        <div className="summary-actions">
          <select
            value={summaryType}
            onChange={(event) => setSummaryType(event.target.value)}
            disabled={busy}
          >
            {SUMMARY_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="primary"
            onClick={handleSummarize}
            disabled={busy}
          >
            {summarizing ? 'Se generează...' : 'Rezumă'}
          </button>
          {doc.summary && (
            <button type="button" onClick={() => setShowSummary(!showSummary)}>
              {showSummary ? 'Ascunde rezumatul' : 'Vezi rezumatul'}
            </button>
          )}
        </div>
      )}

      {doc.summary && showSummary && (
        <div className="summary">
          <p className="summary-type">{getSummaryTypeLabel(doc.summaryType)}</p>
          <ReactMarkdown>{doc.summary}</ReactMarkdown>
        </div>
      )}
      
      {error && <p className="error">{error}</p>}
    </li>
  )
}

export default DocumentItem
