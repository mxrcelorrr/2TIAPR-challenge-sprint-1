import { useState } from 'react'
import PainelTrecho from '../components/PainelTrecho.jsx'
import FormOcorrencia from '../components/FormOcorrencia.jsx'
import FiltroOcorrencias from '../components/FiltroOcorrencias.jsx'
import ListaOcorrencias from '../components/ListaOcorrencias.jsx'
import { filtrarOcorrencias, ordenarPorData } from '../utils/analisarTrecho.js'

// Recebe só as ocorrências do trecho atual: o isolamento é feito no App
function Ocorrencias({ trecho, ocorrencias, onRegistrar, onAtualizarStatus, onIrPara }) {
  const [gravidade, setGravidade] = useState('todas')
  const [tipo, setTipo] = useState('todos')

  if (!trecho) {
    return (
      <section className="pagina">
        <div className="pagina__cabecalho">
          <h2 className="pagina__titulo">Ocorrências</h2>
        </div>
        <div className="vazio">
          <p>Selecione ou cadastre um trecho para registrar e consultar ocorrências.</p>
          <button type="button" className="botao" onClick={() => onIrPara('trechos')}>
            Ir para Trechos
          </button>
        </div>
      </section>
    )
  }

  const visiveis = ordenarPorData(filtrarOcorrencias(ocorrencias, { gravidade, tipo }))
  const mensagemVazia =
    ocorrencias.length === 0
      ? 'Nenhuma ocorrência registrada neste trecho ainda.'
      : 'Nenhuma ocorrência com esses filtros.'

  return (
    <section className="pagina">
      <div className="pagina__cabecalho">
        <h2 className="pagina__titulo">Ocorrências</h2>
        <p className="pagina__intro">Registre, filtre e atualize as ocorrências do trecho selecionado.</p>
      </div>

      <PainelTrecho trecho={trecho} ocorrencias={ocorrencias} />

      <div className="duas-colunas">
        <FormOcorrencia trecho={trecho} onRegistrar={onRegistrar} />
        <div>
          <FiltroOcorrencias
            ocorrencias={ocorrencias}
            gravidade={gravidade}
            tipo={tipo}
            onGravidade={setGravidade}
            onTipo={setTipo}
          />
          <ListaOcorrencias
            ocorrencias={visiveis}
            mensagemVazia={mensagemVazia}
            onAtualizarStatus={onAtualizarStatus}
          />
        </div>
      </div>
    </section>
  )
}

export default Ocorrencias
