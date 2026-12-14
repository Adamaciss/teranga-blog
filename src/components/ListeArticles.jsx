import ArticleCard from './ArticleCard.jsx'

function ListeArticles({ articles, estFavori, onBasculer }) {
  if (articles.length === 0) {
    return <p className="vide">Aucun article ne correspond.</p>
  }

  return (
    <div className="grille">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          estFavori={estFavori(article.id)}
          onBasculer={onBasculer}
        />
      ))}
    </div>
  )
}

export default ListeArticles
