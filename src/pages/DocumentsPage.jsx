import { useEffect, useState } from 'react'
import { getDocuments } from '../api'
import DocumentForm from '../components/DocumentForm'
import DocumentItem from '../components/DocumentItem'

function DocumentsPage() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    getDocuments()
      .then((data) => {
        setDocuments(data)
        setError(null)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [reloadKey])

  function reload() {
    setReloadKey((key) => key + 1)
  }

  return (
    <>
      <div className="page-title">
        <h1>Ce înveți azi?</h1>
        {!loading && !error && <DocumentForm onCreated={reload} />}
      </div>

      {loading && <p>Se încarcă...</p>}

      {error && (
        <>
          <p className="error">Nu am putut încărca documentele: {error}</p>
          <button type="button" onClick={reload}>
            Încearcă din nou
          </button>
        </>
      )}

      {!loading && !error && documents.length === 0 && (
        <p>Nu ai niciun curs încă. Adaugă primul, chiar și o poză cu notițele tale.</p>
      )}

      <ul className="document-list">
        {documents.map((doc) => (
          <DocumentItem key={doc.id} doc={doc} onChanged={reload} />
        ))}
      </ul>
    </>
  )
}

export default DocumentsPage
