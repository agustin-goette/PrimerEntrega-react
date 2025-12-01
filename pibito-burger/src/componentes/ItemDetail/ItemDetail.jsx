import React, { useState } from 'react'
import "./ItemDetail.css"
import ItemDetailConteiner from '../itemDetailConteiner/itemDetailConteiner'
export const ItemDetail = ({ id, nombre, precio, img }) => {

    const [mostrar, setMostrar] = useState(false);

    return (
        <div>
            <ul>
                <li className="prueba">
                    <h2>{id}</h2>
                    <h3>{nombre}</h3>
                    <h3>{precio}</h3>
                    <img src={img} alt={nombre} width="300" />
                    <button onClick={() => setMostrar(true)}>
                        Comprar
                    </button>
                </li>
            </ul>

            {mostrar && (
                <ItemDetailConteiner
                    id={id}
                    nombre={nombre}
                    precio={precio}
                    img={img}
                />
            )}
        </div>
    );
};