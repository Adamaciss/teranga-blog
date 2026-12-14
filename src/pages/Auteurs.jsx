import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { API_URL } from '../constants.js'
import EtatRequete from '../components/EtatRequete.jsx'

function Auteurs() {
  const [auteurs, setAuteurs] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_URL}/users`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Réponse ${r.status}`)
        return r.json()
      })
      .then((data) => {
        setAuteurs(data)
        setChargement(false)
      })
      .catch((e) => {
        if (e.name === 'AbortError') return
        setErreur(e.message)
        setChargement(false)
      })
    return () => controller.abort()
  }, [])

  return (
    <section>
      <h1>Auteurs</h1>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <div className="grille">
          {auteurs.map((a) => (
            <article key={a.id} className="carte">
              <div className="carte-auteur-corps">
                <h2 className="carte-auteur-titre">{a.name}</h2>
                <p className="carte-auteur-texte">@{a.username} · {a.company.name}</p>
                <Link to={`/auteurs/${a.id}`} className="btn">Voir le profil</Link>
              </div>
            </article>
          ))}
        </div>
      </EtatRequete>
    </section>
  )
}

export default Auteurs
