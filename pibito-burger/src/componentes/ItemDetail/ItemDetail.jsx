import React from 'react'
import "./ItemDetail.css"
export const ItemDetail = ({ id, nombre, precio, img }) => {
    return (
        <div>
            <ul>
                <li className= "prueba">
                    <h2> {id} </h2>
                    <h3> {nombre} </h3>
                    <h3> {precio} </h3>

                    <img src={img} alt={nombre} width="300" />
                </li>
            </ul>
        </div>
    )
}

