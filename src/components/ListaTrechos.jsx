import PlacaKm from './PlacaKm.jsx'

// Lista dos trechos cadastrados; o trecho atual fica destacado
function ListaTrechos({ trechos, trechoAtualId, ocorrencias, onSelecionar }) {
  if (trechos.length === 0) {
    return <p className="vazio">Nenhum trecho cadastrado ainda. Use o formulário para cadastrar o primeiro.</p>
  }

  return (
    <ul className="lista-trechos">
      {trechos.map((trecho) => {
        const atual = trecho.id === trechoAtualId
        const doTrecho = ocorrencias.filter((o) => o.trechoId === trecho.id)
        const pendentes = doTrecho.filter((o) => o.status !== 'resolvida').length

        return (
          <li key={trecho.id} className={`trecho ${atual ? 'trecho--atual' : ''}`}>
            <PlacaKm kmInicio={trecho.kmInicial} kmFim={trecho.kmFinal} />
            <div className="trecho__corpo">
              <div className="trecho__topo">
                <h3 className="trecho__rodovia">{trecho.rodovia}</h3>
                {atual && <span className="badge badge--registro">Trecho atual</span>}
              </div>
              <p className="trecho__info">
                {doTrecho.length} ocorrência(s) · {pendentes} sem resolução
              </p>
              <button
                type="button"
                className={`botao ${atual ? 'botao--secundario' : ''}`}
                onClick={() => onSelecionar(trecho.id)}
                disabled={atual}
              >
                {atual ? 'Selecionado' : 'Selecionar trecho'}
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default ListaTrechos
