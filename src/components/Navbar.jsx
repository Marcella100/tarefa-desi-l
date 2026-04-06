import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex gap-4">
      <Link to="/" className="hover:text-pink-300">Home</Link>
      <Link to="/autores" className="hover:text-pink-300">Autores</Link>
    </nav>
  )
}