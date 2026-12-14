function BarreRecherche({ valeur, onChange }) {
  return (
    <div className="recherche">
      <label htmlFor="recherche">Rechercher par titre</label>
      <input
        id="recherche"
        type="search"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tapez un mot du titre…"
      />
    </div>
  )
}

export default BarreRecherche
