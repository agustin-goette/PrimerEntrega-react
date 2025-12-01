import React, { useEffect, useState } from 'react';
import { getProductos } from "../../asyncmock";
import { ItemDetail } from "../itemDetail/itemDetail";

const ItemListContainer = () => {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        getProductos().then(res => setProductos(res));
    }, []);

    return (
        <div className="tarjetas">
            {productos.map(prod => (
                <ItemDetail 
                    key={prod.id}
                    {...prod}
                />
            ))}
        </div>
    );
};

export default ItemListContainer;