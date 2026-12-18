import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="wrap not-found-page">
      <section className="contact-banner">
        <div>
          <span className="eyebrow">404 · PAGE NOT FOUND</span>
          <h1>We couldn’t find that page.</h1>
          <p>Use the site navigation or return to the home page.</p>
        </div>
        <Link className="btn line" to="/">Back to home</Link>
      </section>
    </main>
  )
}
