

const menu = [
    {id:1, nombre:"Cheese bacon", precio: 13000, img:"/cheese-bacon.jpg"},
    {id:2, nombre:"Cheese ", precio: 13000, img:"/cheese.jpg"},
    {id:3, nombre:"Americana", precio: 13000, img:"/americana.jpg"}
]


export const getProductos= () => {
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(menu)
        }, 2000)
    })
}

export const getUnProducto = (id) =>{
    return new Promise ((resolve)=>{
        setTimeout(()=>{
            const producto = menu.find(item=>item.id ===id)
            resolve (producto)
        },2000)
    })
}