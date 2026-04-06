import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Cadastro from "./pages/Cadastro"
import ListPage from "./pages/List"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastrar" element={<Cadastro />} />
      <Route path="/lista" element={<ListPage />} />
    </Routes>
  )
}
