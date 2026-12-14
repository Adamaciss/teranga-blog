import { useEffect, useState } from 'react'
import { useOutletContext, useParams } from 'react-router'
import { API_URL } from '../constants.js'
import EtatRequete from '../components/EtatRequete.jsx'
import ListeArticles from '../components/ListeArticles.jsx'

function Auteur() {
  const { id } = useParams()
  const { estFavori, basculerFavori } = useOutletContext()
  const [auteur, setAuteur] = useState(null)
  const [articles, setArticles] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const options = { signal: controller.signal }
    setChargement(true)
    setErreur(null)
    setAuteur(null)

    Promise.all([
      fetch(`${API_URL}/users/${id}`, options),
      fetch(`${API_URL}/posts?userId=${id}`, options),
    ])
      .then(([rAuteur, rArticles]) => {
        if (!rAuteur.ok) throw new Error(`Auteur introuvable (code ${rAuteur.status})`)
        if (!rArticles.ok) throw new Error(`Articles indisponibles (code ${rArticles.status})`)
        return Promise.all([rAuteur.json(), rArticles.json()])
      })
      .then(([dataAuteur, dataArticles]) => {
        setAuteur(dataAuteur)
        setArticles(dataArticles)
        setChargement(false)
      })
      .catch((e) => {
        if (e.name === 'AbortError') return
        setErreur(e.message)
        setChargement(false)
      })

    return () => controller.abort()
  }, [id])

  return (
    <section>
      <EtatRequete chargement={chargement} erreur={erreur}>
        {auteur && (
          <>
            <h1>{auteur.name}</h1>
            <p className="meta">
              @{auteur.username} · {auteur.email} · {auteur.phone} · {auteur.company.name}
            </p>
            <h2>Ses articles</h2>
            <ListeArticles articles={articles} estFavori={estFavori} onBasculer={basculerFavori} />
          </>
        )}
      </EtatRequete>
    </section>
  )
}

export default Auteur
