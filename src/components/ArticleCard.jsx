import { Link } from 'react-router'

function ArticleCard({ article, estFavori, onBasculer }) {
  const extrait = article.body.length > 90 ? article.body.slice(0, 90) + '…' : article.body

  return (
    <article className="carte">
      <h3 className="carte-titre">
        <Link to={`/articles/${article.id}`}>{article.title}</Link>
      </h3>
      <p className="carte-extrait">{extrait}</p>
      <div className="carte-pied">
        <Link to={`/auteurs/${article.userId}`} className="carte-auteur">
          Auteur n°{article.userId}
        </Link>
        <button
          type="button"
          className={estFavori ? 'btn-fav actif' : 'btn-fav'}
          onClick={() => onBasculer(article)}
          aria-pressed={estFavori}
        >
          {estFavori ? '★ Retirer' : '☆ Favori'}
        </button>
      </div>
    </article>
  )
}

export default ArticleCard
