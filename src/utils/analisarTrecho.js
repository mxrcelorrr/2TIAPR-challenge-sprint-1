// Lógica de cálculo do painel do trecho e dos filtros (sem JSX: só recebe dados e devolve dados).
import { STATUS_OCORRENCIA, TIPOS } from './opcoes.js'

// A partir de quantas ocorrências de gravidade alta ainda não resolvidas o painel alerta
export const LIMITE_ALERTA_GRAVES = 3

// Resumo de um trecho a partir das ocorrências DELE (o App já entrega a lista isolada)
export function analisarTrecho(ocorrencias) {
  const total = ocorrencias.length
  const altas = ocorrencias.filter((o) => o.gravidade === 'alta')
  const altasPendentes = altas.filter((o) => o.status !== 'resolvida').length

  const porStatus = STATUS_OCORRENCIA.map((s) => ({
    ...s,
    total: ocorrencias.filter((o) => o.status === s.id).length,
  }))

  // Tipo mais frequente (em caso de empate, mostra todos os empatados)
  const contagem = TIPOS.map((t) => ({
    ...t,
    total: ocorrencias.filter((o) => o.tipo === t.id).length,
  }))
  const maior = Math.max(0, ...contagem.map((t) => t.total))
  const tiposMaisFrequentes = maior > 0 ? contagem.filter((t) => t.total === maior) : []

  let alerta = null
  if (altasPendentes >= LIMITE_ALERTA_GRAVES) {
    alerta = `Atenção: ${altasPendentes} ocorrências de gravidade alta sem resolução neste trecho. Priorize o atendimento.`
  }

  return {
    total,
    altas: altas.length,
    altasPendentes,
    porStatus,
    tiposMaisFrequentes,
    frequenciaMaxima: maior,
    alerta,
  }
}

// Filtro da lista: "todas" não filtra; os dois filtros podem ser combinados
export function filtrarOcorrencias(ocorrencias, { gravidade = 'todas', tipo = 'todos' }) {
  return ocorrencias.filter(
    (o) => (gravidade === 'todas' || o.gravidade === gravidade) && (tipo === 'todos' || o.tipo === tipo)
  )
}

// Mais recentes primeiro
export function ordenarPorData(ocorrencias) {
  return [...ocorrencias].sort((a, b) => new Date(b.dataHora) - new Date(a.dataHora))
}
