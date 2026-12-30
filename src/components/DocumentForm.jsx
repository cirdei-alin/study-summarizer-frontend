import { useState } from 'react'
import { uploadDocument } from '../api'
import { ACCEPTED_FILES, isPhoto } from '../fileTypes'

function DocumentForm({ onCreated }) {
  const [title, setTitle] = useState('')
  const [file, setFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  function handleFileChange(event) {
    const selectedFile = event.target.files[0]
    if (selectedFile) {
      setFile(selectedFile)
      setTitle(selectedFile.name.replace(/\.[^.]+$/, ''))
    }
  }

  function handleCancel() {
    setFile(null)
    setError(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError(null)

    try {
      await uploadDocument(title, file)
      setFile(null)
      onCreated()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (!file) {
    return (
      <label className="button primary file-button">
        Adaugă un curs sau o poză
        <input type="file" accept={ACCEPTED_FILES} onChange={handleFileChange} />
      </label>
    )
  }

  if (saving) {
    return (
      <p className="panel working" role="status">
        {isPhoto(file.name.split('.').pop())
          ? 'Citim textul din poză. Poate dura până la un minut.'
          : 'Se încarcă documentul...'}
      </p>
    )
  }

  return (
    <form className="panel document-form" onSubmit={handleSubmit}>
      <label>
        Cum se numește cursul?
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          maxLength={255}
          autoFocus
        />
      </label>
      <button type="submit" className="primary">
        Încarcă
      </button>
      <button type="button" onClick={handleCancel}>
        Renunță
      </button>
      {error && (
        <p className="error">Nu am putut încărca documentul: {error}</p>
      )}
    </form>
  )
}

export default DocumentForm
