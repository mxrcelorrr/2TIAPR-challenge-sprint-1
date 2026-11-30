import { rotuloGravidade } from '../utils/opcoes.js'

// Mostra a gravidade com uma cor diferente para cada nível (baixa, média, alta)
function Selo({ gravidade }) {
  return (
    <span className={`selo selo--${gravidade}`}>
      <span className="selo__ponto" aria-hidden="true" />
      {rotuloGravidade(gravidade)}
    </span>
  )
}

export default Selo
