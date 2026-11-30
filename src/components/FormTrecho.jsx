import { useState } from 'react'

const VAZIO = { rodovia: '', kmInicial: '', kmFinal: '' }

// Formulário controlado: cada campo vive no estado e é validado antes de enviar
function FormTrecho({ onAdicionar }) {
  const [campos, setCampos] = useState(VAZIO)
  const [erro, setErro] = useState('')

  function alterar(evento) {
    const { name, value } = evento.target
    setCampos((atuais) => ({ ...atuais, [name]: value }))
  }

  function enviar(evento) {
    evento.preventDefault()
    const rodovia = campos.rodovia.trim()
    const kmInicial = Number(campos.kmInicial)
    const kmFinal = Number(campos.kmFinal)

    if (!rodovia || campos.kmInicial === '' || campos.kmFinal === '') {
      setErro('Preencha a rodovia, o km inicial e o km final.')
      return
    }
    if (kmInicial < 0 || kmFinal <= kmInicial) {
      setErro('O km final precisa ser maior que o km inicial.')
      return
    }

    onAdicionar({ rodovia, kmInicial, kmFinal })
    setCampos(VAZIO)
    setErro('')
  }

  return (
    <form className="form" onSubmit={enviar} noValidate>
      <h3 className="form__titulo">Novo trecho</h3>

      <label className="campo">
        <span className="campo__rotulo">Nome da rodovia</span>
        <input
          name="rodovia"
          value={campos.rodovia}
          onChange={alterar}
          placeholder="Ex.: SP-348 Bandeirantes"
          autoComplete="off"
        />
      </label>

      <div className="form__linha">
        <label className="campo">
          <span className="campo__rotulo">Km inicial</span>
          <input name="kmInicial" type="number" min="0" step="0.1" value={campos.kmInicial} onChange={alterar} placeholder="38" />
        </label>
        <label className="campo">
          <span className="campo__rotulo">Km final</span>
          <input name="kmFinal" type="number" min="0" step="0.1" value={campos.kmFinal} onChange={alterar} placeholder="46" />
        </label>
      </div>

      {erro && <p className="form__erro" role="alert">{erro}</p>}

      <button type="submit" className="botao">Cadastrar trecho</button>
    </form>
  )
}

export default FormTrecho
