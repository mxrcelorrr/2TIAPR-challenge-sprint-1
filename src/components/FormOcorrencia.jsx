import { useState } from 'react'
import { GRAVIDADES, TIPOS } from '../utils/opcoes.js'

const VAZIO = { tipo: 'vegetacao', descricao: '', gravidade: 'baixa' }

// Formulário controlado de ocorrência. O trecho, a data/hora e o status quem carimba é o App.
function FormOcorrencia({ trecho, onRegistrar }) {
  const [campos, setCampos] = useState(VAZIO)
  const [erro, setErro] = useState('')

  function alterar(evento) {
    const { name, value } = evento.target
    setCampos((atuais) => ({ ...atuais, [name]: value }))
  }

  function enviar(evento) {
    evento.preventDefault()
    const descricao = campos.descricao.trim()
    if (descricao.length < 5) {
      setErro('Descreva a ocorrência (pelo menos 5 caracteres).')
      return
    }
    onRegistrar({ ...campos, descricao })
    setCampos(VAZIO)
    setErro('')
  }

  return (
    <form className="form" onSubmit={enviar} noValidate>
      <h3 className="form__titulo">Registrar ocorrência</h3>
      <p className="form__ajuda">
        Será registrada em <strong>{trecho.rodovia}</strong> (km {trecho.kmInicial}–{trecho.kmFinal}).
      </p>

      <label className="campo">
        <span className="campo__rotulo">Tipo</span>
        <select name="tipo" value={campos.tipo} onChange={alterar}>
          {TIPOS.map((t) => (
            <option key={t.id} value={t.id}>{t.rotulo}</option>
          ))}
        </select>
      </label>

      <label className="campo">
        <span className="campo__rotulo">Descrição</span>
        <textarea
          name="descricao"
          value={campos.descricao}
          onChange={alterar}
          placeholder="Ex.: Buraco na faixa 1 no km 44, veículos desviando."
        />
      </label>

      <fieldset className="campo campo--grupo">
        <legend className="campo__rotulo">Gravidade</legend>
        <div className="opcoes">
          {GRAVIDADES.map((g) => (
            <label key={g.id} className={`opcao opcao--${g.id}`}>
              <input
                type="radio"
                name="gravidade"
                value={g.id}
                checked={campos.gravidade === g.id}
                onChange={alterar}
              />
              {g.rotulo}
            </label>
          ))}
        </div>
      </fieldset>

      {erro && <p className="form__erro" role="alert">{erro}</p>}

      <button type="submit" className="botao">Registrar ocorrência</button>
    </form>
  )
}

export default FormOcorrencia
