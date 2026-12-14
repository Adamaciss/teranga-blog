import { Navigate, useOutletContext } from 'react-router'

function MonEspace() {
  const { connecte, setConnecte, favoris } = useOutletContext()

  if (!connecte) {
    return <Navigate to="/connexion" replace />
  }

  return (
    <section>
      <h1>Mon espace</h1>
      <p className="intro">Vous êtes connecté. Vous avez {favoris.length} article(s) en favori.</p>
      <button type="button" className="btn" onClick={() => setConnecte(false)}>
        Se déconnecter
      </button>
    </section>
  )
}

export default MonEspace
