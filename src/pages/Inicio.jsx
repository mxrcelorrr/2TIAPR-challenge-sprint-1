import VozExemplo from '../components/VozExemplo.jsx'
import { interacoes } from '../data/interacoes.js'

const PASSOS = [
  {
    id: 1,
    titulo: 'Cadastre o trecho',
    texto: 'Rodovia, km inicial e km final. Depois é só escolher em qual trecho você está.',
  },
  {
    id: 2,
    titulo: 'Registre as ocorrências',
    texto: 'Tipo, descrição e gravidade. Cada registro sai carimbado com o trecho, a data e a hora.',
  },
  {
    id: 3,
    titulo: 'Acompanhe o painel',
    texto: 'Filtre, atualize o status e veja o resumo do trecho, com alerta quando há muitas ocorrências graves.',
  },
]

function Inicio({ trechos, ocorrencias, onIrPara }) {
  const exemplo = interacoes[0]
  const pendentes = ocorrencias.filter((o) => o.status !== 'resolvida')
  const altasPendentes = pendentes.filter((o) => o.gravidade === 'alta')

  const numeros = [
    { id: 'trechos', rotulo: 'Trechos cadastrados', valor: trechos.length },
    { id: 'ocorrencias', rotulo: 'Ocorrências registradas', valor: ocorrencias.length },
    { id: 'pendentes', rotulo: 'Sem resolução', valor: pendentes.length },
    { id: 'altas', rotulo: 'Graves sem resolução', valor: altasPendentes.length },
  ]

  return (
    <section className="pagina">
      <div className="hero">
        <div className="hero__texto">
          <h2 className="hero__titulo">
            Registre ocorrências na rodovia sem tirar as mãos do volante
          </h2>
          <p className="hero__descricao">
            O VozCampo é a plataforma do profissional de campo da Motiva: cadastre os trechos que você
            inspeciona, registre as ocorrências de cada um e acompanhe o que ainda precisa de atendimento.
          </p>
          <div className="atalhos">
            <button type="button" className="botao" onClick={() => onIrPara('ocorrencias')}>
              Registrar ocorrência
            </button>
            <button type="button" className="botao botao--secundario" onClick={() => onIrPara('trechos')}>
              Ver trechos
            </button>
          </div>
        </div>
        <VozExemplo comando={exemplo.comando} resposta={exemplo.resposta} />
      </div>

      <dl className="resumo-geral">
        {numeros.map((n) => (
          <div key={n.id} className={`resumo-geral__item resumo-geral__item--${n.id}`}>
            <dt>{n.rotulo}</dt>
            <dd>{n.valor}</dd>
          </div>
        ))}
      </dl>

      <div className="contexto">
        <div>
          <h3>O problema</h3>
          <p>
            Na inspeção das rodovias, o profissional de campo está dirigindo, usando EPI ou com as
            mãos ocupadas. Registrar uma vegetação alta, um buraco ou uma placa caída exige parar,
            pegar o celular e preencher formulários. Isso atrasa o registro, gera informações
            incompletas e expõe o operador a riscos na pista.
          </p>
        </div>
        <div>
          <h3>Quem usa</h3>
          <p>
            O operador e o inspetor de rodovia, que registram e acompanham as ocorrências de cada
            trecho, e a supervisão, que vê o que está aberto e o que é mais grave.
          </p>
        </div>
      </div>

      <h3 className="secao__titulo">Como funciona</h3>
      <ol className="passos">
        {PASSOS.map((passo) => (
          <li key={passo.id} className="passo">
            <span className="passo__numero">{passo.id}</span>
            <div>
              <h4>{passo.titulo}</h4>
              <p>{passo.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Inicio
