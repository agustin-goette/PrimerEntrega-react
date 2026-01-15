import { useCart } from "../../context/CartContext";
import CartItem from "../CartItem/CartItem";
import { Link } from "react-router-dom";



const Cart = () => {
  const { cart, removeItem, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div>
        <h2>El carrito está vacío</h2>
        <Link to="/">
          <button>Volver al catálogo</button>
        </Link>
      </div>
    );
  }

  


  return (
    <div>
      <h2>Tu carrito</h2>

      {cart.map(item => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={removeItem}
        />
      ))}

      <h3>Total: ${totalPrice}</h3>

      <button onClick={clearCart}>Vaciar carrito</button>
    </div>
  );
};

export default Cart;
