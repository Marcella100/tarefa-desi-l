import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"

export default function AutorDetalhe() {
  const { id } = useParams()
  const [autor, setAutor] = useState(null)

  useEffect(() => {
    axios.get(`http://localhost:3001/autores/${id}`)
      .then(res => setAutor(res.data))
  }, [id])

  if (!autor) return <p className="p-6">Carregando...</p>

  return (
    <div className="p-6 max-w-3xl mx-auto">

      <img
        src={autor.foto}
        alt={autor.nome}
        className="rounded-2xl mb-6 w-full max-w-md mx-auto h-96 object-cover"
      />

      <h1 className="text-3xl font-bold mb-4">{autor.nome}</h1>

      <p className="mb-4 text-black-700">{autor.biografia}</p>

      <p><strong>Especialidade:</strong> {autor.especialidade}</p>
      <p><strong>Cidade:</strong> {autor.cidade}</p>

    </div>
  )
}