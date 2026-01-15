import { useEffect, useState } from "react";
import ItemList from "./ItemList";
import { getProductos } from "../../asyncMock";


const ItemListContainer = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProductos().then(setProducts);
  }, []);

  return <ItemList products={products} />;
};

export default ItemListContainer;
