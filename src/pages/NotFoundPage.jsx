import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <>
      <h1>Pagina nu există</h1>
      <p>Verifică adresa sau întoarce-te la lista de documente.</p>
      <Link to="/">Înapoi la documente</Link>
    </>
  )
}

export default NotFoundPage
