import { GRAVIDADES, TIPOS } from '../utils/opcoes.js'

// Dois grupos de botões: gravidade e tipo. Podem ser combinados.
function FiltroOcorrencias({ ocorrencias, gravidade, tipo, onGravidade, onTipo }) {
  const opcoesGravidade = [
    { id: 'todas', rotulo: 'Todas', total: ocorrencias.length },
    ...GRAVIDADES.map((g) => ({ ...g, total: ocorrencias.filter((o) => o.gravidade === g.id).length })),
  ]
  const opcoesTipo = [
    { id: 'todos', rotulo: 'Todos', total: ocorrencias.length },
    ...TIPOS.map((t) => ({ ...t, total: ocorrencias.filter((o) => o.tipo === t.id).length })),
  ]

  return (
    <div className="filtros">
      <GrupoFiltro titulo="Gravidade" opcoes={opcoesGravidade} selecionado={gravidade} onSelecionar={onGravidade} />
      <GrupoFiltro titulo="Tipo" opcoes={opcoesTipo} selecionado={tipo} onSelecionar={onTipo} />
    </div>
  )
}

function GrupoFiltro({ titulo, opcoes, selecionado, onSelecionar }) {
  return (
    <div className="filtro" role="group" aria-label={`Filtrar por ${titulo.toLowerCase()}`}>
      <span className="filtro__titulo">{titulo}</span>
      {opcoes.map((opcao) => (
        <button
          key={opcao.id}
          type="button"
          className="filtro__opcao"
          aria-pressed={selecionado === opcao.id}
          onClick={() => onSelecionar(opcao.id)}
        >
          {opcao.rotulo}
          <span className="filtro__total">{opcao.total}</span>
        </button>
      ))}
    </div>
  )
}

export default FiltroOcorrencias
