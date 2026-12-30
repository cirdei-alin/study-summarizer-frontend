const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'

const ERROR_MESSAGES = {
  'Document not found': 'Documentul nu a fost găsit.',
  'This document has no file': 'Acest document nu are fișier.',
  'File not found on the server': 'Fișierul nu mai există pe server.',
  'Only PDF, DOCX, TXT files and photos are allowed':
    'Sunt acceptate doar fișiere PDF, DOCX, TXT și poze.',
  'The file is empty': 'Fișierul este gol.',
  'The file is larger than 10 MB': 'Fișierul este mai mare de 10 MB.',
  'The file could not be read':
    'Fișierul nu poate fi citit. Poate este stricat sau are parolă.',
  'The data is not valid': 'Datele trimise nu sunt valide.',
  'Unknown summary type': 'Tipul de rezumat nu este cunoscut.',
  'No text could be extracted from this document':
    'Nu am găsit text în acest fișier. PDF-urile scanate nu pot fi citite încă.',
  'This summary is already being generated':
    'Acest rezumat se face deja. Apare aici când e gata.',
  'The AI service is not available right now':
    'Serviciul AI nu este disponibil acum. Încearcă din nou mai târziu.',
}

async function request(path, options) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`, options)
  } catch {
    throw new Error('Serverul nu a răspuns corect. Verifică dacă backend-ul este pornit.')
  }

  if (!response.ok) {
    let message = `Serverul a răspuns cu eroarea ${response.status}.`
    try {
      const data = await response.json()
      if (typeof data.detail === 'string') {
        message = ERROR_MESSAGES[data.detail] ?? data.detail
      } else if (response.status === 422) {
        message = 'Datele trimise nu sunt valide.'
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
