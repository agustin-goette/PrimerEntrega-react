import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUnProducto } from "../../asyncmock";
import ItemDetail from "../ItemDetail/ItemDetail";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getUnProducto(Number(id)).then(res => setProduct(res));
  }, [id]);

  if (!product) return <p>Cargando...</p>;

  return <ItemDetail product={product} />;
};

export default ItemDetailContainer;
