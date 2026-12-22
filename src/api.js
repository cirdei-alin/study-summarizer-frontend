const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options)
  if (!response.ok) {
    let message = `Serverul a răspuns cu ${response.status}`
    try {
      const data = await response.json()
      if (typeof data.detail === 'string') {
        message = data.detail
      }
    } catch {
      // Răspunsul nu e JSON, păstrăm mesajul general.
    }
    throw new Error(message)
  }
  return response.json()
}

export function getDocuments() {
  return request('/api/documents')
}

export function getDocument(id) {
  return request(`/api/documents/${id}`)
}

export function uploadDocument(title, file) {
  const formData = new FormData()
  formData.append('title', title)
  formData.append('file', file)

  return request('/api/documents/upload', {
    method: 'POST',
    body: formData,
  })
}

export function updateDocument(id, changes) {
  return request(`/api/documents/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  })
}

export function deleteDocument(id) {
  return request(`/api/documents/${id}`, { method: 'DELETE' })
}

export function getDownloadUrl(id) {
  return `${API_URL}/api/documents/${id}/file`
}

export function summarizeDocument(id, summaryType) {
  return request(`/api/documents/${id}/summarize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ summaryType }),
  })
}
