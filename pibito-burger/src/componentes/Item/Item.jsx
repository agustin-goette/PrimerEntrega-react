import { Link } from "react-router-dom";

const Item = ({ id, nombre, precio, img }) => {
  return (
    <div>
      <h3>{nombre}</h3>
      <p>${precio}</p>
      <img src={img} alt={nombre} width={150} />

      <br />

      <Link to={`/item/${id}`}>
        <button>Ver detalle</button>
      </Link>
    </div>
  );
};

export default Item;
