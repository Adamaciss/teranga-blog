import { Link } from 'react-router'

function Introuvable() {
  return (
    <section>
      <h1>Page introuvable</h1>
      <p className="intro">Cette adresse n’existe pas sur Teranga Blog.</p>
      <Link to="/" className="btn">Retour à l’accueil</Link>
    </section>
  )
}

export default Introuvable
