function EtatRequete({ chargement, erreur, children }) {
  if (chargement) {
    return <p className="etat" role="status">Chargement en cours…</p>
  }
  if (erreur) {
    return <p className="etat erreur" role="alert">Erreur : {erreur}</p>
  }
  return children
}

export default EtatRequete
