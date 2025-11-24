
import React, { useEffect, useState } from 'react'
import { getProductos } from '../../asyncmock'
import { ItemDetail } from '../ItemDetail/ItemDetail'
import "./ItemDetailConteiner.css"

const ItemDetailConteiner = () => {

    const [productos, setProductos] = useState([])

    useEffect(() => {
        getProductos()
            .then(respuesta => setProductos(respuesta))
    }, [])

    return (
        <div className="tarjetas">
            {productos.map(prod => (
                <ItemDetail 
                    key={prod.id}
                    {...prod}
                />
            ))}
        </div>
    )
}

export default ItemDetailConteiner