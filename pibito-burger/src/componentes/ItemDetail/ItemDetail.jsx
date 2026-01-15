import ItemCount from "../ItemCount/ItemCount";
import { useCart } from "../../context/CartContext";

const ItemDetail = ({ product }) => {
  const { addItem } = useCart();

  const handleAdd = (cantidad) => {
    addItem(product, cantidad);
  };

  return (
    <div>
      <h2>{product.nombre}</h2>
      <p>${product.precio}</p>

      <ItemCount stock={10} onAdd={handleAdd} />
    </div>
  );
};

export default ItemDetail;
