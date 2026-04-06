import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Autores from "./pages/Autores"
import AutorDetalhe from "./pages/AutorDetalhe"

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/autores" element={<Autores />} />
        <Route path="/autores/:id" element={<AutorDetalhe />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App