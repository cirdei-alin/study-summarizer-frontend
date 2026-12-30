import { Link, Route, Routes } from 'react-router-dom'
import ThemeButton from './components/ThemeButton'
import DocumentPage from './pages/DocumentPage'
import DocumentsPage from './pages/DocumentsPage'
import NotFoundPage from './pages/NotFoundPage'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="top-bar">
        <Link to="/">The Study Summarizer</Link>
        <ThemeButton />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<DocumentsPage />} />
          <Route path="/documents/:id" element={<DocumentPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
