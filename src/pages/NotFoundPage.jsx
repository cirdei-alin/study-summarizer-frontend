import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="container">
      <h1>Pagina nu există</h1>
      <p>Verifică adresa sau întoarce-te la lista de documente.</p>
      <Link to="/">← Înapoi la documente</Link>
    </main>
  )
}

export default NotFoundPage
