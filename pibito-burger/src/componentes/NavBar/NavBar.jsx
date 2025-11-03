
import CartWidget from "../CartWidget/CartWidget"
import "./NavBar.css"

const NavBar = () => {
  return (
     <header>
        <h1>Pibito Burger</h1>
        <nav>
            <ul>
                <li>Combos</li>
                <li>Hamburguesas</li>
                <li>Bebidas</li>
            </ul>
        </nav>
        <CartWidget/>
    </header>
  )
}

export default NavBar