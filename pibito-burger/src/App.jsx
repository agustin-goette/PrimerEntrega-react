import React from 'react'
import NavBar from './componentes/NavBar/NavBar';
import ItemListConteiner from './componentes/ItemListConteiner/ItemListConteiner';
import ItemDetailConteiner from './componentes/itemDetailConteiner/itemDetailConteiner';
import { Routes, Route } from 'react-router-dom';







const App = () => {

  return (<>

    <NavBar />

    <ItemListConteiner bienvenida="Bienvenidos a Pibito Burger" />


    <ItemDetailConteiner />

    <Routes>
      <Route path="/" element={<h1>Pibito Burger</h1>} />
      <Route path="/combos" element={<h1>Combos</h1>} />
      <Route path="/burgers" element={<h1>Burger</h1>} />
      <Route path="/bebidas" element={<h1>Bebidas</h1>} />
      
    </Routes>

  </>)
}

export default App