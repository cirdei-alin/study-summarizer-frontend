import { useState } from 'react'
import { uploadDocument } from '../api'

function DocumentForm({ onCreated }) {
  const [title, setTitle] = useState('')
  const [file, setFile] = useState(null)
  const [fileInputKey, setFileInputKey] = useState(0)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  function handleFileChange(event) {
    const selectedFile = event.target.files[0] ?? null
    setFile(selectedFile)

    if (selectedFile && title === '') {
      setTitle(selectedFile.name.replace(/\.[^.]+$/, ''))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError(null)

    try {
      await uploadDocument(title, file)
      setTitle('')
      setFile(null)
      setFileInputKey((key) => key + 1)
      onCreated()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="document-form" onSubmit={handleSubmit}>
      <input
        key={fileInputKey}
        type="file"
        accept=".pdf,.docx,.txt"
        onChange={handleFileChange}
        required
      />
      <input
        type="text"
        placeholder="Titlul documentului"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        required
        maxLength={255}
      />
      <button type="submit" disabled={saving}>
        {saving ? 'Se încarcă...' : 'Încarcă'}
      </button>
      {error && (
        <p className="error">Nu am putut încărca documentul: {error}</p>
      )}
    </form>
  )
}

export default DocumentForm