import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getDocument, getDownloadUrl } from '../api'
import StatusBadge from '../components/StatusBadge'
import SummaryPanel from '../components/SummaryPanel'
import TextPanel from '../components/TextPanel'

function DocumentPage() {
  const { id } = useParams()
  const [doc, setDoc] = useState(null)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    getDocument(id)
      .then((data) => {
        setDoc(data)
        setError(null)
      })
      .catch((err) => setError(err.message))
  }, [id, reloadKey])

  function reload() {
    setReloadKey((key) => key + 1)
  }

  return (
    <main className="container">
      <Link to="/">← Înapoi la documente</Link>

      {error && <p className="error">Nu am putut încărca documentul: {error}</p>}
      {!doc && !error && <p>Se încarcă...</p>}

      {doc && (
        <>
          <h1>{doc.title}</h1>
          <div className="document-meta">
            <span className="badge">{doc.fileType}</span>
            <StatusBadge status={doc.status} />
            {doc.originalFilename && (
              <a className="button-link" href={getDownloadUrl(doc.id)}>
                Descarcă
              </a>
            )}
          </div>

          <TextPanel doc={doc} onChanged={reload} />

          {doc.originalFilename ? (
            <SummaryPanel doc={doc} onChanged={reload} />
          ) : (
            <p>Acest document nu are fișier, deci nu poate fi rezumat.</p>
          )}
        </>
      )}
    </main>
  )
}

export default DocumentPage
