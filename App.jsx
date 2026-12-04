import { useState } from 'react'
import './App.css'
import Topo from './componentes/Topo'
import Filtros from './componentes/Filtros'
import Bichinho from './componentes/Bichinho'
import Dicas from './componentes/Dicas'
import Final from './componentes/Final'
import hero from './assets/hero.png'

const pets = [
  { id: 1, nome: 'Thor', especie: 'Cachorro', idade: '2 anos', emoji: '🐶', descricao: 'Brincalhão e adora correr.' },
  { id: 2, nome: 'Luna', especie: 'Gato', idade: '1 ano', emoji: '🐱', descricao: 'Carinhosa e dorminhoca.' },
  { id: 3, nome: 'Mel', especie: 'Cachorro', idade: '4 anos', emoji: '🐕', descricao: 'Tranquila, ótima com crianças.' },
  { id: 4, nome: 'Bolinha', especie: 'Coelho', idade: '6 meses', emoji: '🐰', descricao: 'Curioso e muito fofo.' },
  { id: 5, nome: 'Simba', especie: 'Gato', idade: '3 anos', emoji: '🐈', descricao: 'Independente e elegante.' },
  { id: 6, nome: 'Pipoca', especie: 'Coelho', idade: '1 ano', emoji: '🐇', descricao: 'Adora cenoura e carinho.' },
]

function App() {
  const [filtro, setFiltro] = useState('Todos')
  const [adotados, setAdotados] = useState([])

  const visiveis = pets.filter((p) => filtro === 'Todos' || p.especie === filtro)

  const alternar = (id) =>
    setAdotados((atual) => (atual.includes(id) ? atual.filter((a) => a !== id) : [...atual, id]))

  return (
    <>
      <Topo adotados={adotados.length} />
      <img className="banner" src={hero} alt="Patinhas coloridas" />
      <main>
        <h2>Quem está esperando uma família</h2>
        <Filtros ativo={filtro} aoEscolher={setFiltro} />
        <ul className="grade">
          {visiveis.map((p) => (
            <Bichinho key={p.id} pet={p} adotado={adotados.includes(p.id)} aoAdotar={alternar} />
          ))}
        </ul>
        <Dicas />
      </main>
      <Final />
    </>
  )
}

export default App
