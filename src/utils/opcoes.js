// Opções fixas das ocorrências: usadas nos formulários, nos filtros, no Selo e no painel.

export const TIPOS = [
  { id: 'vegetacao', rotulo: 'Vegetação' },
  { id: 'buraco', rotulo: 'Buraco' },
  { id: 'sinalizacao', rotulo: 'Sinalização' },
  { id: 'outro', rotulo: 'Outro' },
]

export const GRAVIDADES = [
  { id: 'baixa', rotulo: 'Baixa' },
  { id: 'media', rotulo: 'Média' },
  { id: 'alta', rotulo: 'Alta' },
]

export const STATUS_OCORRENCIA = [
  { id: 'aberta', rotulo: 'Aberta' },
  { id: 'em_atendimento', rotulo: 'Em atendimento' },
  { id: 'resolvida', rotulo: 'Resolvida' },
]

function rotuloDe(lista, id) {
  return lista.find((item) => item.id === id)?.rotulo ?? id
}

export const rotuloTipoOcorrencia = (id) => rotuloDe(TIPOS, id)
export const rotuloGravidade = (id) => rotuloDe(GRAVIDADES, id)
export const rotuloStatusOcorrencia = (id) => rotuloDe(STATUS_OCORRENCIA, id)
