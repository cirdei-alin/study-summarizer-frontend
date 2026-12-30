import { useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteDocument, getDownloadUrl, updateDocument } from '../api'
import { formatDate } from '../dates'
import FileTag from './FileTag'

function DocumentItem({ doc, onChanged }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(doc.title)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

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

  return (
    <li className="panel document">
      {editing ? (
        <form className="document-form" onSubmit={handleSave}>
          <label>
            Titlul nou
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              maxLength={255}
              autoFocus
            />
          </label>
          <button type="submit" className="primary" disabled={busy}>
            Salvează
          </button>
          <button type="button" onClick={cancelEditing} disabled={busy}>
            Renunță
          </button>
        </form>
      ) : (
        <>
          <FileTag fileType={doc.fileType} />
          <h2>
            <Link to={`/documents/${doc.id}`}>{doc.title}</Link>
          </h2>
          <p>
            {formatDate(doc.uploadDate)},{' '}
            {doc.status === 'summarized' ? 'are rezumate' : 'fără rezumat'}
          </p>
          <div className="document-actions">
            {doc.status === 'summarized' ? (
              <Link className="button learn" to={`/documents/${doc.id}`}>
                Învață →
              </Link>
            ) : (
              <Link className="button" to={`/documents/${doc.id}`}>
                + Începe
              </Link>
            )}

            {/* Meniurile au același nume, deci browserul ține deschis doar unul. */}
            <details className="menu" name="document-menu">
              <summary aria-label={`Opțiuni pentru ${doc.title}`}>···</summary>
              <div>
                {doc.originalFilename && (
                  <a className="button link" href={getDownloadUrl(doc.id)}>
                    Descarcă
                  </a>
                )}
                <button
                  type="button"
                  className="link"
                  onClick={startEditing}
                  disabled={busy}
                >
                  Schimbă titlul
                </button>
                <button
                  type="button"
                  className="link danger"
                  onClick={handleDelete}
                  disabled={busy}
                >
                  Șterge
                </button>
              </div>
            </details>
          </div>
        </>
      )}

      {error && <p className="error">{error}</p>}
    </li>
  )
}

export default DocumentItem
