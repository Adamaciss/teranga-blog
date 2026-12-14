import { useState } from 'react'

function CommentaireForm({ onAjouter }) {
  const [nom, setNom] = useState('')
  const [message, setMessage] = useState('')
  const [erreur, setErreur] = useState('')

  function soumettre(e) {
    e.preventDefault()
    if (nom.trim() === '') {
      setErreur('Le nom est obligatoire.')
      return
    }
    if (message.trim().length < 10) {
      setErreur('Le message doit contenir au moins 10 caractères.')
      return
    }
    onAjouter({ nom: nom.trim(), message: message.trim() })
    setNom('')
    setMessage('')
    setErreur('')
  }

  return (
    <form className="formulaire" onSubmit={soumettre} noValidate>
      <h3>Laisser un commentaire</h3>
      <label htmlFor="nom">Nom</label>
      <input id="nom" value={nom} onChange={(e) => setNom(e.target.value)} />
      <label htmlFor="message">Message</label>
      <textarea
        id="message"
        rows="4"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      {erreur && <p className="erreur-form" role="alert">{erreur}</p>}
      <button type="submit" className="btn">Publier</button>
    </form>
  )
}

export default CommentaireForm
