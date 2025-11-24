import React from 'react'
import NavBar from './componentes/NavBar/NavBar';
import ItemListConteiner from './componentes/ItemListConteiner/ItemListConteiner';
import ItemDetailConteiner from './componentes/itemDetailConteiner/itemDetailConteiner';







const App = () => {
  
  return (<>

    <NavBar />

   <ItemListConteiner bienvenida="Bienvenidos a Pibito Burger"/>

   
   <ItemDetailConteiner />
 


  </>)
}

export default App