
const CartItem = ({ item, onRemove }) => {
  return (
    <div>
      <h4>{item.nombre}</h4>
      <p>Cantidad: {item.quantity}</p>
      <p>Precio unitario: ${item.precio}</p>
      <p>Subtotal: ${item.precio * item.quantity}</p>

      <button onClick={() => onRemove(item.id)}>
        Eliminar
      </button>

      <hr />
    </div>
  );
};

export default CartItem;