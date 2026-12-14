import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import { API_URL } from '../constants.js'
import EtatRequete from '../components/EtatRequete.jsx'
import ListeArticles from '../components/ListeArticles.jsx'
import articlesExempleFrancais from '../articlesFrancais.js'

function Accueil() {
  const { estFavori, basculerFavori } = useOutletContext()
  const [articles, setArticles] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_URL}/posts?_limit=3`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Réponse ${r.status}`)
        return r.json()
      })
      .then((data) => {
        setArticles(data.map((article) => ({
          ...article,
          ...(articlesExempleFrancais[article.id] || {}),
        })))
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
      <article className="carte accueil-hero">
        <h1 className="accueil-hero-titre">Teranga votre ACADEMY</h1>
        <p className="accueil-hero-sous-titre">BIBLIOTHÈQUE DU SAVOIR DES ÉTUDIANTS</p>
        <p className="accueil-hero-texte">
          Consultez les articles des étudiants, découvrez leurs auteurs, laissez des commentaires
          et gardez vos lectures préférées. Bienvenue sur Teranga Blog !
        </p>
        <div className="accueil-hero-actions">
          <Link to="/articles" className="btn">Lire les articles</Link>
          <Link to="/auteurs" className="btn btn-secondaire">Découvrir les auteurs</Link>
        </div>
      </article>
      <h2>Derniers articles</h2>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles articles={articles} estFavori={estFavori} onBasculer={basculerFavori} />
      </EtatRequete>
    </section>
  )
}

export default Accueil
