import { Link, useOutletContext } from 'react-router'
import ListeArticles from '../components/ListeArticles.jsx'

function Favoris() {
  const { favoris, estFavori, basculerFavori } = useOutletContext()

  return (
    <section>
      <h1>Mes favoris</h1>
      {favoris.length === 0 ? (
        <p className="vide">
          Aucun favori pour l’instant. <Link to="/articles">Parcourir les articles</Link>
        </p>
      ) : (
        <ListeArticles articles={favoris} estFavori={estFavori} onBasculer={basculerFavori} />
      )}
    </section>
  )
}

export default Favoris
