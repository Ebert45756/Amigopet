function Bichinho({ pet, adotado, aoAdotar }) {
  return (
    <li className={adotado ? 'pet adotado' : 'pet'}>
      <div className="pet-emoji">{pet.emoji}</div>
      <h3>{pet.nome}</h3>
      <p>{pet.especie} · {pet.idade}</p>
      <p className="pet-desc">{pet.descricao}</p>
      <button onClick={() => aoAdotar(pet.id)}>{adotado ? 'Desfazer ❤️' : 'Quero adotar'}</button>
    </li>
  )
}

export default Bichinho
