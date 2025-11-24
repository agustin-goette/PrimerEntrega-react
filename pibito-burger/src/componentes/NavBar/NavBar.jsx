
import CartWidget from "../CartWidget/CartWidget"
import "./NavBar.css"
import { Link } from "react-router-dom"

const NavBar = (props) => {
  return (
     <header>
        <h1>Pibito Burger</h1>
        <nav>
            <ul>
                <li>
                    <Link to="/combos">Combos</Link>
                </li>
                <li>
                  <Link to="/Burgers">Burgers</Link>>
                  </li>
                <li>
                  <Link to="/Bebidas">Bebidas</Link>
                </li>
            </ul>
        </nav>
        <CartWidget/>
    </header>
  )
}

export default NavBar