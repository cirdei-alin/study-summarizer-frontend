import { useState } from 'react'
import { uploadDocument } from '../api'
import { ACCEPTED_FILES, isPhoto } from '../fileTypes'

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

  const extension = file ? file.name.split('.').pop() : ''
  const savingText = isPhoto(extension) ? 'Se citește poza...' : 'Se încarcă...'

  return (
    <form className="document-form" onSubmit={handleSubmit}>
      <input
        key={fileInputKey}
        type="file"
        accept={ACCEPTED_FILES}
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
        {saving ? savingText : 'Încarcă'}
      </button>
      {error && (
        <p className="error">Nu am putut încărca documentul: {error}</p>
      )}
    </form>
  )
}

export default DocumentForm
