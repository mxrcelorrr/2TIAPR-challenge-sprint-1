import Selo from './Selo.jsx'
import { STATUS_OCORRENCIA, rotuloTipoOcorrencia } from '../utils/opcoes.js'
import { formatarData } from '../utils/formatters.js'

// Lista as ocorrências (já isoladas por trecho e filtradas) e permite mudar o status
function ListaOcorrencias({ ocorrencias, mensagemVazia, onAtualizarStatus }) {
  if (ocorrencias.length === 0) {
    return <p className="vazio">{mensagemVazia}</p>
  }

  return (
    <ul className="lista-ocorrencias">
      {ocorrencias.map((o) => (
        <li key={o.id} className={`ocorrencia ocorrencia--${o.status}`}>
          <div className="ocorrencia__topo">
            <Selo gravidade={o.gravidade} />
            <span className="ocorrencia__tipo">{rotuloTipoOcorrencia(o.tipo)}</span>
            <time className="ocorrencia__data" dateTime={o.dataHora}>
              {formatarData(o.dataHora)}
            </time>
          </div>
          <p className="ocorrencia__descricao">{o.descricao}</p>
          <label className="ocorrencia__status">
            <span>Status</span>
            <select value={o.status} onChange={(e) => onAtualizarStatus(o.id, e.target.value)}>
              {STATUS_OCORRENCIA.map((s) => (
                <option key={s.id} value={s.id}>{s.rotulo}</option>
              ))}
            </select>
          </label>
        </li>
      ))}
    </ul>
  )
}

export default ListaOcorrencias
