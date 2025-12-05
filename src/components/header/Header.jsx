import { BrowserRouter, Routes, Route, Link} from "react-router-dom"
import Inicio from "../../pages/inicio/Inicio"
import Sobre from "../../pages/sobre/Sobre"
import Contato from "../../pages/contato/Contato"
import s from './header.module.scss'

const Header = () => {
  return (
    <header className={s.header}>
      <BrowserRouter>
        <nav>
            <ul>
                <li>
                    <Link  to="/">Início</Link>
                </li>
                <li>
                    <Link to="/sobre">Sobre</Link>
                </li>
                <li>
                    <Link  to="/contato">Contato</Link>
                </li>
            </ul>
        </nav>

        <Routes>
            <Route path="/" element={<Inicio />}/>
            <Route path="/sobre" element={<Sobre />}/>
            <Route path="/contato" element={<Contato />} />
        </Routes>
      </BrowserRouter>
    </header>
  )
}

export default Header
