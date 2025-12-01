
import React, { useEffect, useState } from 'react'
import { getProductos } from '../../asyncmock'
import { ItemDetail } from '../ItemDetail/ItemDetail'
import "./ItemDetailConteiner.css"

const ItemDetailConteiner = ({ id, nombre, precio, img }) => {
  return (
    <div className="detalle">
      <h2>Detalle del producto</h2>
      <p>ID: {id}</p>
      <p>Nombre: {nombre}</p>
      <p>Precio: {precio}</p>
      <img src={img} width="300" />
    </div>
  );
};

export default ItemDetailConteiner;