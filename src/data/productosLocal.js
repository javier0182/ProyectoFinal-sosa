const productos = [
  {
    id: '1',
    nombre: 'Monstera deliciosa',
    categoria: 'interior',
    precio: 3500,
    descripcion: 'Planta tropical para interior.',
    stock: 5,
    imagen: "https://i.pinimg.com/1200x/75/ff/3a/75ff3aa77ee59a1e307f5daf74bfa17a.jpg"
  },
  {
    id: '2',
    nombre: 'Cactus mini',
    categoria: 'suculentas',
    precio: 1200,
    descripcion: 'Cactus pequeño, fácil de cuidar.',
    stock: 5,
    imagen: "https://i.pinimg.com/736x/87/0f/54/870f54557efe23b81d18721e1e72f2bd.jpg"
  },
  {
    id: '3',
    nombre: 'Ficus benjamina',
    categoria: 'interior',
    precio: 4200,
    descripcion: 'Ficus ideal para ambientar espacios.',
    stock: 0,
    imagen: "https://i.pinimg.com/1200x/8b/3f/bf/8b3fbf0533310d1f5f188dccf9032d8c.jpg"
  },
  {
    id: '4',
    nombre: 'Lavanda',
    categoria: 'exterior',
    precio: 2800,
    descripcion: 'Aroma relajante, ideal para exteriores.',
    stock: 5,
    imagen: "https://i.pinimg.com/1200x/ad/6a/53/ad6a537c3bb702303a88fd9662c2f6d2.jpg"
  },
]


export const getProductos = () => {
  return new Promise(resolve => {
    setTimeout(() => resolve(productos), 500)
  })
}

export const getProductoPorId = (id) => {
  return new Promise(resolve => {
    setTimeout(() => resolve(productos.find(p => p.id === id)), 500)
  })
}


export default productos;
