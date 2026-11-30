import { analisarTrecho } from '../utils/analisarTrecho.js'

// Resumo do trecho selecionado, calculado a partir das ocorrências dele
function PainelTrecho({ trecho, ocorrencias }) {
  const resumo = analisarTrecho(ocorrencias)
  const tipoMaisFrequente =
    resumo.tiposMaisFrequentes.length > 0
      ? resumo.tiposMaisFrequentes.map((t) => t.rotulo).join(' / ')
      : '—'

  return (
    <section className="painel" aria-label={`Painel do trecho ${trecho.rodovia}`}>
      <div className="painel__topo">
        <div>
          <p className="painel__rotulo">Trecho atual</p>
          <h3 className="painel__titulo">{trecho.rodovia}</h3>
          <p className="painel__km">
            km {trecho.kmInicial} ao km {trecho.kmFinal}
          </p>
        </div>
        <ul className="painel__status">
          {resumo.porStatus.map((s) => (
            <li key={s.id}>
              <strong>{s.total}</strong> {s.rotulo.toLowerCase()}
            </li>
          ))}
        </ul>
      </div>

      <dl className="painel__numeros">
        <div className="painel__numero">
          <dt>Total de ocorrências</dt>
          <dd>{resumo.total}</dd>
        </div>
        <div className="painel__numero painel__numero--alta">
          <dt>Gravidade alta</dt>
          <dd>{resumo.altas}</dd>
        </div>
        <div className="painel__numero">
          <dt>Tipo mais frequente</dt>
          <dd className="painel__tipo">
            {tipoMaisFrequente}
            {resumo.frequenciaMaxima > 0 && <small> ({resumo.frequenciaMaxima})</small>}
          </dd>
        </div>
      </dl>

      {resumo.alerta && (
        <p className="painel__alerta" role="alert">
          {resumo.alerta}
        </p>
      )}
    </section>
  )
}

export default PainelTrecho
