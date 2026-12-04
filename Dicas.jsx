const dicas = [
  { icone: '💉', texto: 'Mantenha vacinas e vermífugo sempre em dia.' },
  { icone: '🥣', texto: 'Alimentação adequada para cada espécie e idade.' },
  { icone: '🚶', texto: 'Passeios e brincadeiras todos os dias.' },
]

function Dicas() {
  return (
    <section className="dicas">
      <h2>Cuidados com seu novo amigo</h2>
      <div className="dicas-grade">
        {dicas.map((d) => (
          <p key={d.texto}><span>{d.icone}</span> {d.texto}</p>
        ))}
      </div>
    </section>
  )
}

export default Dicas
