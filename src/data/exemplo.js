// Dados de exemplo para demonstração (fictícios, inspirados nas rodovias da Motiva).
// Só entram no estado quando o usuário clica em "Carregar dados de exemplo".

export function criarDadosExemplo() {
  const trechos = [
    { id: 'trecho-ex-1', rodovia: 'SP-348 Bandeirantes', kmInicial: 38, kmFinal: 46, criadoEm: '2026-11-24T07:00:00' },
    { id: 'trecho-ex-2', rodovia: 'SP-330 Anhanguera', kmInicial: 60, kmFinal: 72, criadoEm: '2026-11-24T07:05:00' },
    { id: 'trecho-ex-3', rodovia: 'BR-116 Via Dutra', kmInicial: 210, kmFinal: 225, criadoEm: '2026-11-24T07:10:00' },
  ]

  const ocorrencias = [
    {
      id: 'oc-ex-1', trechoId: 'trecho-ex-1', tipo: 'vegetacao', gravidade: 'media', status: 'aberta',
      descricao: 'Vegetação alta no acostamento entre o km 41 e o km 43, cobrindo a placa de velocidade.',
      dataHora: '2026-11-25T07:12:00',
    },
    {
      id: 'oc-ex-2', trechoId: 'trecho-ex-1', tipo: 'buraco', gravidade: 'alta', status: 'em_atendimento',
      descricao: 'Buraco na faixa 1 no km 44, sentido Interior. Veículos desviando para a faixa 2.',
      dataHora: '2026-11-25T08:40:00',
    },
    {
      id: 'oc-ex-3', trechoId: 'trecho-ex-1', tipo: 'sinalizacao', gravidade: 'baixa', status: 'resolvida',
      descricao: 'Tacha refletiva solta no km 39. Recolocada pela equipe de conservação.',
      dataHora: '2026-11-24T16:20:00',
    },
    {
      id: 'oc-ex-4', trechoId: 'trecho-ex-2', tipo: 'sinalizacao', gravidade: 'alta', status: 'aberta',
      descricao: 'Placa de desvio da obra caída no km 63, sentido Capital. Motoristas sem orientação.',
      dataHora: '2026-11-25T06:55:00',
    },
    {
      id: 'oc-ex-5', trechoId: 'trecho-ex-2', tipo: 'buraco', gravidade: 'alta', status: 'aberta',
      descricao: 'Sequência de buracos na faixa 2 entre o km 66 e o km 67 após a chuva.',
      dataHora: '2026-11-25T07:30:00',
    },
    {
      id: 'oc-ex-6', trechoId: 'trecho-ex-2', tipo: 'buraco', gravidade: 'alta', status: 'em_atendimento',
      descricao: 'Buraco profundo no acostamento do km 70. Cones colocados no local.',
      dataHora: '2026-11-25T09:05:00',
    },
    {
      id: 'oc-ex-7', trechoId: 'trecho-ex-2', tipo: 'outro', gravidade: 'media', status: 'aberta',
      descricao: 'Drenagem obstruída por entulho no km 68, com água acumulando na pista.',
      dataHora: '2026-11-25T09:40:00',
    },
  ]

  return { trechos, ocorrencias }
}
