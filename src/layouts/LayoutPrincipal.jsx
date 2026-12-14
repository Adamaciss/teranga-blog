import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'

function LayoutPrincipal() {
  const [favoris, setFavoris] = useState([])
  const [connecte, setConnecte] = useState(false)

  function estFavori(id) {
    return favoris.some((article) => article.id === id)
  }

  function basculerFavori(article) {
    setFavoris((courants) =>
      courants.some((a) => a.id === article.id)
        ? courants.filter((a) => a.id !== article.id)
        : [...courants, article],
    )
  }

  return (
    <div className="app">
      <header className="barre">
        <Link to="/" className="logo-lien">
          <img src="/logo-teranga-blog.png" alt="Teranga Blog" className="logo" />
        </Link>
        <nav className="liens">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/auteurs">Auteurs</NavLink>
          <NavLink to="/favoris">
            Favoris <span className="compteur">{favoris.length}</span>
          </NavLink>
          <NavLink to="/mon-espace">Mon espace</NavLink>
        </nav>
      </header>
      <main className="page">
        <Outlet context={{ favoris, estFavori, basculerFavori, connecte, setConnecte }} />
      </main>
      <footer className="pied">Teranga Blog · Teranga Academy</footer>
    </div>
  )
}

export default LayoutPrincipal
