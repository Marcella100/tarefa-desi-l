import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import axios from "axios"

export default function Autores() {
  const [autores, setAutores] = useState([])

  useEffect(() => {
    axios.get("http://localhost:3001/autores")
      .then(res => setAutores(res.data))
      .catch(err => console.error("Erro ao buscar autores:", err))
  }, [])

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {autores.map(autor => (
        <div
          key={autor.id}
          className="bg-white rounded-2xl shadow-lg p-4 hover:scale-105 transition transform"
        >
          <img
            src={autor.foto}
            alt={autor.nome}
            className="rounded-xl mb-4 w-full h-64 object-cover"
          />

          <h2 className="text-xl font-bold mb-2 text-gray-800">{autor.nome}</h2>

          <p className="text-grey-600 mb-4">{autor.descricao}</p>

          <Link
            to={`/autores/${autor.id}`}
            className="inline-block mt-2 bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition"
          >
            Ver mais
          </Link>
        </div>
      ))}
    </div>
  )
}