import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getDocument, getDownloadUrl } from '../api'
import FileTag from '../components/FileTag'
import SummaryPanel from '../components/SummaryPanel'
import TextPanel from '../components/TextPanel'
import { formatDate } from '../dates'

function DocumentPage() {
  const { id } = useParams()
  const [doc, setDoc] = useState(null)
  const [error, setError] = useState(null)

  const reload = useCallback(
    () =>
      getDocument(id)
        .then((data) => {
          setDoc(data)
          setError(null)
        })
        .catch((err) => setError(err.message)),
    [id],
  )

  useEffect(() => {
    reload()
  }, [reload])

  // Cât timp se face un rezumat, întrebăm serverul la 2 secunde dacă e gata.
  const isGenerating = doc?.generating.length > 0
  useEffect(() => {
    if (!isGenerating) {
      return
    }
    const timer = setInterval(reload, 2000)
    return () => clearInterval(timer)
  }, [isGenerating, reload])

  return (
    <>
      {error && <p className="error">Nu am putut încărca documentul: {error}</p>}
      {!doc && !error && <p>Se încarcă...</p>}

      {doc && (
        <>
          <Link to="/">Toate cursurile</Link>
          <h1>{doc.title}</h1>
          <p className="document-meta">
            <FileTag fileType={doc.fileType} />
            {formatDate(doc.uploadDate)}
            {doc.originalFilename && (
              <a href={getDownloadUrl(doc.id)}>Descarcă fișierul</a>
            )}
          </p>

          {doc.originalFilename ? (
            <SummaryPanel doc={doc} onChanged={reload} />
          ) : (
            <p>Acest document nu are fișier, deci nu poate fi rezumat.</p>
          )}
          <TextPanel doc={doc} onChanged={reload} />
        </>
      )}
    </>
  )
}

export default DocumentPage
