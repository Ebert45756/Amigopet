const opcoes = ['Todos', 'Cachorro', 'Gato', 'Coelho']

function Filtros({ ativo, aoEscolher }) {
  return (
    <div className="filtros">
      {opcoes.map((o) => (
        <button key={o} className={ativo === o ? 'chip ativo' : 'chip'} onClick={() => aoEscolher(o)}>
          {o}
        </button>
      ))}
    </div>
  )
}

export default Filtros
