// Persistência da plataforma: um único objeto salvo no localStorage.
// Ele é lido uma vez ao abrir a página e gravado de novo a cada mudança no estado.

export const CHAVE_ARMAZENAMENTO = 'vozcampo:dados'
const VERSAO = 1

function estadoVazio() {
  return { trechos: [], trechoAtualId: null, ocorrencias: [] }
}

export function carregarDados() {
  try {
    const texto = localStorage.getItem(CHAVE_ARMAZENAMENTO)
    if (!texto) return estadoVazio()

    const dados = JSON.parse(texto)
    const trechos = Array.isArray(dados.trechos) ? dados.trechos : []
    const ocorrencias = Array.isArray(dados.ocorrencias) ? dados.ocorrencias : []
    // Só mantém o trecho atual se ele ainda existir
    const trechoAtualId = trechos.some((t) => t.id === dados.trechoAtualId) ? dados.trechoAtualId : null

    return { trechos, trechoAtualId, ocorrencias }
  } catch {
    // JSON corrompido ou localStorage indisponível: começa vazio em vez de quebrar a tela
    return estadoVazio()
  }
}

export function salvarDados({ trechos, trechoAtualId, ocorrencias }) {
  try {
    const dados = { versao: VERSAO, trechos, trechoAtualId, ocorrencias }
    localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(dados))
  } catch {
    // Sem espaço ou em modo privado: a plataforma continua funcionando, só não persiste
  }
}

// Id único para trechos e ocorrências (ex.: "trecho-lx3k9a-4f1c")
export function gerarId(prefixo) {
  const aleatorio = Math.random().toString(36).slice(2, 6)
  return `${prefixo}-${Date.now().toString(36)}-${aleatorio}`
}
