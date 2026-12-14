import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router'
import { API_URL } from '../constants.js'
import EtatRequete from '../components/EtatRequete.jsx'
import ListeArticles from '../components/ListeArticles.jsx'
import BarreRecherche from '../components/BarreRecherche.jsx'
import articlesExempleFrancais from '../articlesFrancais.js'

function Articles() {
  const { favoris, estFavori, basculerFavori } = useOutletContext()
  const [articles, setArticles] = useState([])
  const [recherche, setRecherche] = useState('')
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_URL}/posts?_limit=12`, { signal: controller.signal })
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

  const visibles = articles.filter((a) =>
    a.title.toLowerCase().includes(recherche.trim().toLowerCase()),
  )

  return (
    <section>
      <h1>Articles</h1>
      <p className="intro">{favoris.length} article(s) en favori</p>
      <BarreRecherche valeur={recherche} onChange={setRecherche} />
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles articles={visibles} estFavori={estFavori} onBasculer={basculerFavori} />
      </EtatRequete>
    </section>
  )
}

export default Articles
