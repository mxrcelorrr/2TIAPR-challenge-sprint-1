import FormTrecho from '../components/FormTrecho.jsx'
import ListaTrechos from '../components/ListaTrechos.jsx'

function Trechos({ trechos, trechoAtualId, ocorrencias, onAdicionar, onSelecionar, onCarregarExemplo }) {
  return (
    <section className="pagina">
      <div className="pagina__cabecalho">
        <h2 className="pagina__titulo">Trechos</h2>
        <p className="pagina__intro">
          Cadastre os trechos que você inspeciona e escolha o trecho atual. As ocorrências são
          registradas sempre no trecho selecionado.
        </p>
      </div>

      <div className="duas-colunas">
        <div>
          <FormTrecho onAdicionar={onAdicionar} />
          {trechos.length === 0 && (
            <button type="button" className="botao botao--secundario botao--bloco" onClick={onCarregarExemplo}>
              Carregar dados de exemplo
            </button>
          )}
        </div>
        <ListaTrechos
          trechos={trechos}
          trechoAtualId={trechoAtualId}
          ocorrencias={ocorrencias}
          onSelecionar={onSelecionar}
        />
      </div>
    </section>
  )
}

export default Trechos
