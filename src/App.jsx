import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Nav from './components/Nav.jsx'
import Inicio from './pages/Inicio.jsx'
import Trechos from './pages/Trechos.jsx'
import Ocorrencias from './pages/Ocorrencias.jsx'
import Interacoes from './pages/Interacoes.jsx'
import { carregarDados, gerarId, salvarDados } from './utils/armazenamento.js'
import { criarDadosExemplo } from './data/exemplo.js'

const ITENS_MENU = [
  { id: 'inicio', rotulo: 'Início' },
  { id: 'trechos', rotulo: 'Trechos' },
  { id: 'ocorrencias', rotulo: 'Ocorrências' },
  { id: 'interacoes', rotulo: 'Interações' },
]

function App() {
  // Navegação simples com useState (sem React Router)
  const [telaAtual, setTelaAtual] = useState('inicio')

  // Estado da plataforma: lido do localStorage uma única vez, ao abrir
  const [dadosSalvos] = useState(carregarDados)
  const [trechos, setTrechos] = useState(dadosSalvos.trechos)
  const [trechoAtualId, setTrechoAtualId] = useState(dadosSalvos.trechoAtualId)
  const [ocorrencias, setOcorrencias] = useState(dadosSalvos.ocorrencias)

  // A cada mudança, grava o objeto inteiro de novo (F5 não apaga nada)
  useEffect(() => {
    salvarDados({ trechos, trechoAtualId, ocorrencias })
  }, [trechos, trechoAtualId, ocorrencias])

  function adicionarTrecho({ rodovia, kmInicial, kmFinal }) {
    const novo = {
      id: gerarId('trecho'),
      rodovia,
      kmInicial,
      kmFinal,
      criadoEm: new Date().toISOString(),
    }
    setTrechos((atuais) => [...atuais, novo])
    setTrechoAtualId(novo.id) // o trecho recém-cadastrado já vira o atual
  }

  function selecionarTrecho(id) {
    setTrechoAtualId(id)
  }

  // Toda ocorrência é carimbada com o trecho atual, a data/hora e começa "aberta"
  function registrarOcorrencia({ tipo, descricao, gravidade }) {
    if (!trechoAtualId) return
    const nova = {
      id: gerarId('oc'),
      trechoId: trechoAtualId,
      tipo,
      descricao,
      gravidade,
      status: 'aberta',
      dataHora: new Date().toISOString(),
    }
    setOcorrencias((atuais) => [nova, ...atuais])
  }

  function atualizarStatus(ocorrenciaId, status) {
    setOcorrencias((atuais) =>
      atuais.map((o) =>
        o.id === ocorrenciaId ? { ...o, status, atualizadoEm: new Date().toISOString() } : o
      )
    )
  }

  function carregarExemplo() {
    const exemplo = criarDadosExemplo()
    setTrechos(exemplo.trechos)
    setOcorrencias(exemplo.ocorrencias)
    setTrechoAtualId(exemplo.trechos[0].id)
  }

  // Isolamento: cada tela só recebe as ocorrências do trecho selecionado
  const trechoAtual = trechos.find((t) => t.id === trechoAtualId) ?? null
  const ocorrenciasDoTrecho = ocorrencias.filter((o) => o.trechoId === trechoAtualId)

  function renderizarTela() {
    switch (telaAtual) {
      case 'trechos':
        return (
          <Trechos
            trechos={trechos}
            trechoAtualId={trechoAtualId}
            ocorrencias={ocorrencias}
            onAdicionar={adicionarTrecho}
            onSelecionar={selecionarTrecho}
            onCarregarExemplo={carregarExemplo}
          />
        )
      case 'ocorrencias':
        return (
          <Ocorrencias
            key={trechoAtualId} // trocar de trecho zera os filtros
            trecho={trechoAtual}
            ocorrencias={ocorrenciasDoTrecho}
            onRegistrar={registrarOcorrencia}
            onAtualizarStatus={atualizarStatus}
            onIrPara={setTelaAtual}
          />
        )
      case 'interacoes':
        return <Interacoes />
      default:
        return <Inicio trechos={trechos} ocorrencias={ocorrencias} onIrPara={setTelaAtual} />
    }
  }

  return (
    <div className="app">
      <Header titulo="VozCampo" subtitulo="Assistente de voz para o profissional de campo da Motiva" />
      <Nav itens={ITENS_MENU} telaAtual={telaAtual} onTrocarTela={setTelaAtual} />
      <main className="conteudo">{renderizarTela()}</main>
    </div>
  )
}

export default App
