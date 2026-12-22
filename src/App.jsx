import { Route, Routes } from 'react-router-dom'
import DocumentPage from './pages/DocumentPage'
import DocumentsPage from './pages/DocumentsPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<DocumentsPage />} />
      <Route path="/documents/:id" element={<DocumentPage />} />
    </Routes>
  )
}

export default App
