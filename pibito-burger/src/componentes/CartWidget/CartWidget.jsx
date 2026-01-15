import { useCart } from "../../context/CartContext";

const CartWidget = () => {
  const { totalQuantity } = useCart();


  return (
    <div>
      🛒Carrito {totalQuantity}
    </div>
  );
};

export default CartWidget;
