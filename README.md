# VozCampo — Challenge Motiva (Front End & Mobile Development · 2TIAPR)

Plataforma web do profissional de campo da Motiva: ele cadastra os trechos que inspeciona, registra as ocorrências de cada trecho e acompanha o que ainda precisa de atendimento.

> **Sprint 2:** o MVP da Sprint 1 virou uma plataforma funcional. Os dados saíram do array fixo, passaram a viver no estado do React e ficam salvos no navegador (`localStorage`). O agente de voz continua simulado na tela **Interações**.

## Problema escolhido

Durante as inspeções nas rodovias, o profissional de campo está dirigindo, usando EPI ou com as mãos ocupadas. Registrar uma ocorrência (vegetação alta, buraco, placa caída) ou consultar a situação de um trecho exige parar, pegar o celular e preencher formulários. Isso atrasa os registros, gera dados incompletos e aumenta a exposição do operador a riscos na pista.

Nossa proposta é um **agente de voz** que registra e consulta ocorrências apenas pela fala, e esta plataforma é onde essas informações ficam organizadas por trecho.

## O que a plataforma faz

| Tela | O que dá para fazer |
|------|---------------------|
| **Início** | Apresenta a solução e mostra o resumo geral: trechos cadastrados, ocorrências, quantas estão sem resolução e quantas são graves. |
| **Trechos** | Cadastrar um trecho (nome da rodovia, km inicial e km final) e escolher o **trecho atual**. Cada trecho mostra quantas ocorrências tem. |
| **Ocorrências** | Ver o **painel do trecho atual**, registrar ocorrências (tipo, descrição e gravidade), filtrar por gravidade e/ou tipo e atualizar o status de cada uma. |
| **Interações** | Histórico simulado de comandos de voz (Sprint 1). |

Regras importantes:

- **Isolamento por trecho:** toda ocorrência é gravada com o `trechoId` do trecho atual. A tela de ocorrências só recebe as do trecho selecionado, então o histórico de um trecho nunca mostra ocorrências de outro.
- **Carimbo:** cada ocorrência sai com `trechoId`, data e hora (`dataHora`) e status inicial **aberta**.
- **Status:** aberta → em atendimento → resolvida (pode ser trocado a qualquer momento na lista).
- **Painel:** total, quantas são de gravidade alta, tipo mais frequente (com empate, mostra os dois) e um **alerta** quando o trecho tem 3 ou mais ocorrências de gravidade alta sem resolução.
- **Estado vazio:** mensagens quando não há trecho, não há ocorrências ou nenhum item passa nos filtros.
- **Dados de exemplo:** com a plataforma vazia, o botão *Carregar dados de exemplo* (tela Trechos) preenche trechos e ocorrências fictícios para demonstração.

## Como o estado está organizado

O `App.jsx` concentra o estado da plataforma e passa tudo por props:

```js
const [trechos, setTrechos] = useState(...)            // lista de trechos
const [trechoAtualId, setTrechoAtualId] = useState(...) // id do trecho selecionado
const [ocorrencias, setOcorrencias] = useState(...)    // ocorrências de todos os trechos
```

Formato de cada item:

```js
// trecho
{ id: 'trecho-mx0w...', rodovia: 'SP-348 Bandeirantes', kmInicial: 38, kmFinal: 46, criadoEm: '2026-11-25T10:00:00.000Z' }

// ocorrência
{
  id: 'oc-mx0w...',
  trechoId: 'trecho-mx0w...',   // a que trecho pertence (isolamento)
  tipo: 'buraco',               // vegetacao | buraco | sinalizacao | outro
  descricao: 'Buraco na faixa 1 no km 44',
  gravidade: 'alta',            // baixa | media | alta
  status: 'aberta',             // aberta | em_atendimento | resolvida
  dataHora: '2026-11-25T10:12:00.000Z'
}
```

As funções que mudam o estado ficam no `App.jsx` (`adicionarTrecho`, `selecionarTrecho`, `registrarOcorrencia`, `atualizarStatus`, `carregarExemplo`). Os componentes só recebem dados e callbacks por props. O isolamento é feito no próprio `App`:

```js
const ocorrenciasDoTrecho = ocorrencias.filter((o) => o.trechoId === trechoAtualId)
```

A lógica de cálculo do painel e dos filtros fica em `src/utils/analisarTrecho.js` (`analisarTrecho`, `filtrarOcorrencias`, `ordenarPorData`), separada dos componentes.

## Como o localStorage está organizado

Um **único objeto** é salvo na chave `vozcampo:dados`:

```json
{
  "versao": 1,
  "trechos": [ ... ],
  "trechoAtualId": "trecho-mx0w...",
  "ocorrencias": [ ... ]
}
```

- **Leitura:** uma vez, ao abrir a página (`carregarDados()` no `useState` inicial do `App`). Se o JSON estiver corrompido, a plataforma começa vazia em vez de quebrar.
- **Gravação:** a cada mudança em `trechos`, `trechoAtualId` ou `ocorrencias` (`useEffect` que chama `salvarDados()`).
- Por isso o **F5 não apaga os dados**. Para zerar, apague a chave `vozcampo:dados` nas ferramentas do navegador (Application → Local Storage).

O código fica em `src/utils/armazenamento.js`.

## Componentes

| Componente | Props principais | Função |
|------------|------------------|--------|
| `FormTrecho` | `onAdicionar` | Formulário controlado de trecho, com validação (km final maior que o inicial) |
| `ListaTrechos` | `trechos`, `trechoAtualId`, `ocorrencias`, `onSelecionar` | Lista os trechos e permite escolher o atual |
| `FormOcorrencia` | `trecho`, `onRegistrar` | Formulário controlado de ocorrência (tipo, descrição, gravidade) |
| `FiltroOcorrencias` | `ocorrencias`, `gravidade`, `tipo`, `onGravidade`, `onTipo` | Filtros por gravidade e por tipo, com contador |
| `ListaOcorrencias` | `ocorrencias`, `mensagemVazia`, `onAtualizarStatus` | Lista do trecho com troca de status |
| `PainelTrecho` | `trecho`, `ocorrencias` | Resumo calculado + alerta de ocorrências graves |
| `Selo` | `gravidade` | Mostra a gravidade com cor diferente (verde, laranja, vermelho) |
| `Header`, `Nav`, `PlacaKm`, `VozExemplo`, `CardInteracao`, `StatusBadge` | — | Identidade visual e telas da Sprint 1 |

Todas as listas usam `key` com o `id` do item.

## Estrutura

```
src/
  assets/       logo.png
  components/   FormTrecho, ListaTrechos, FormOcorrencia, FiltroOcorrencias,
                ListaOcorrencias, PainelTrecho, Selo, Header, Nav, PlacaKm,
                VozExemplo, CardInteracao, StatusBadge
  pages/        Inicio, Trechos, Ocorrencias, Interacoes
  data/         exemplo.js (dados de demonstração), interacoes.js
  utils/        armazenamento.js (localStorage), analisarTrecho.js (painel e filtros),
                opcoes.js (tipos, gravidades e status), formatters.js
  App.jsx       estado da plataforma
  main.jsx
  index.css
docs/prints/    prints das telas usados neste README
```

## Como rodar

Pré-requisito: Node.js 18+.

```bash
npm install
npm run dev
```

Depois, abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Prints das telas

**Início** — resumo geral calculado a partir do estado.

![Tela Início](docs/prints/01-inicio.png)

**Trechos** — cadastro e seleção do trecho atual.

![Tela Trechos](docs/prints/02-trechos.png)

**Ocorrências** — painel do trecho com alerta de ocorrências graves, formulário e lista.

![Tela Ocorrências com painel](docs/prints/03-ocorrencias-painel.png)

**Filtro e status** — filtrando por tipo *Buraco* e marcando uma ocorrência como resolvida (o alerta some).

![Filtro e atualização de status](docs/prints/04-filtro-e-status.png)

**No celular** — layout responsivo.

<img src="docs/prints/05-celular.png" alt="Tela no celular" width="320">

## Vídeo

Fluxo completo (cadastrar trecho, registrar ocorrências, filtrar, ver o painel, atualizar status e F5): **[Assistir no YouTube](https://youtu.be/_ow6TJh2HIE)**

## Integrantes e divisão de tarefas (Sprint 2)

| Nome | RM | Responsabilidades |
|------|----|-------------------|
| Leonardo Barros | RM566788 | Estado e persistência: estado central no `App.jsx` (`trechos`, `trechoAtualId`, `ocorrencias`), funções que alteram o estado, `utils/armazenamento.js` (localStorage), dados de exemplo, `.gitignore` e a ordem dos commits do grupo |
| Gabriel Muniz | RM568237 | Lógica e painel: `utils/opcoes.js`, `utils/analisarTrecho.js` (resumo, filtros, ordenação), componentes `Selo` e `PainelTrecho` |
| Yuri Quirino | RM568512 | Trechos: `FormTrecho`, `ListaTrechos` e a tela `Trechos`, substituindo a tela Consultas e o array fixo da Sprint 1 |
| Rafael Tavares | RM567357 | Ocorrências: `FormOcorrencia`, `FiltroOcorrencias`, `ListaOcorrencias` (com atualização de status) e a tela `Ocorrencias` |
| Marcelo Augusto | RM567176 | Organização e README: tela Início com o resumo geral, prints das telas e este README |
