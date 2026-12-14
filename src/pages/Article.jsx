import { useEffect, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router'
import { API_URL } from '../constants.js'
import EtatRequete from '../components/EtatRequete.jsx'
import CommentaireForm from '../components/CommentaireForm.jsx'
import ListeCommentaires from '../components/ListeCommentaires.jsx'

const commentairesExempleFrancais = [
  'Un article très intéressant, merci pour ce partage !',
  'J’ai beaucoup apprécié cette lecture. Le sujet est expliqué clairement.',
  'Merci pour cet article, j’ai appris quelque chose de nouveau.',
  'Très belle initiative ! J’aimerais en lire davantage sur ce sujet.',
  'Un contenu utile et agréable à lire. Bravo !',
]

function Article() {
  const { id } = useParams()
  const { estFavori, basculerFavori } = useOutletContext()
  const [article, setArticle] = useState(null)
  const [commentaires, setCommentaires] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const options = { signal: controller.signal }
    setChargement(true)
    setErreur(null)
    setArticle(null)

    Promise.all([
      fetch(`${API_URL}/posts/${id}`, options),
      fetch(`${API_URL}/posts/${id}/comments`, options),
    ])
      .then(([rArticle, rComs]) => {
        if (!rArticle.ok) throw new Error(`Article introuvable (code ${rArticle.status})`)
        if (!rComs.ok) throw new Error(`Commentaires indisponibles (code ${rComs.status})`)
        return Promise.all([rArticle.json(), rComs.json()])
      })
      .then(([dataArticle, dataComs]) => {
        setArticle(dataArticle)
        setCommentaires(dataComs.map((commentaire, index) => ({
          ...commentaire,
          name: `Lecteur ${index + 1}`,
          body: commentairesExempleFrancais[index % commentairesExempleFrancais.length],
        })))
        setChargement(false)
      })
      .catch((e) => {
        if (e.name === 'AbortError') return
        setErreur(e.message)
        setChargement(false)
      })

    return () => controller.abort()
  }, [id])

  function ajouterCommentaire({ nom, message }) {
    setCommentaires((courants) => [
      ...courants,
      { id: `local-${Date.now()}`, name: nom, email: '', body: message },
    ])
  }

  return (
    <section>
      <EtatRequete chargement={chargement} erreur={erreur}>
        {article && (
          <>
            <h1>{article.title}</h1>
            <p className="meta">
              Par <Link to={`/auteurs/${article.userId}`}>l’auteur n°{article.userId}</Link>
            </p>
            <p className="texte">{article.body}</p>
            <button
              type="button"
              className={estFavori(article.id) ? 'btn-fav actif' : 'btn-fav'}
              onClick={() => basculerFavori(article)}
            >
              {estFavori(article.id) ? '★ Retirer des favoris' : '☆ Ajouter aux favoris'}
            </button>
            <h2>Commentaires ({commentaires.length})</h2>
            <ListeCommentaires commentaires={commentaires} />
            <CommentaireForm onAjouter={ajouterCommentaire} />
          </>
        )}
      </EtatRequete>
    </section>
  )
}

export default Article
