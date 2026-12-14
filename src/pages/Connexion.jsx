import { Navigate, useOutletContext } from 'react-router'

function Connexion() {
  const { connecte, setConnecte } = useOutletContext()

  if (connecte) {
    return <Navigate to="/mon-espace" replace />
  }

  return (
    <section>
      <h1>Connexion</h1>
      <p className="intro">Connexion simulée : aucun identifiant n’est demandé.</p>
      <button type="button" className="btn" onClick={() => setConnecte(true)}>
        Se connecter
      </button>
    </section>
  )
}

export default Connexion
