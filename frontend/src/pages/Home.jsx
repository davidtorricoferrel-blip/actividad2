import { useState, useEffect } from 'react';
import Header from '../components/Header';
import FilterButtons from '../components/FilterButtons';
import ProductCatalog from '../components/ProductCatalog';
import Cart from '../components/Cart';
import { getProductos } from '../services/api';

export default function Home() {
  const [productos, setProductos] = useState([]);
  const [filtro, setFiltro] = useState('todos');
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    getProductos().then(setProductos).catch(console.error);
  }, []);

  const filtrados = productos.filter(p => {
    if (filtro === 'todos') return true;
    return p.categoria === filtro;
  });

  function comprar(prod) {
    if (prod.stock <= 0) return;
    setProductos(prev =>
      prev.map(p => p.id === prod.id ? { ...p, stock: p.stock - 1 } : p)
    );
    setCarrito(prev => {
      const existe = prev.find(p => p.id === prod.id);
      if (existe) {
        return prev.map(p => p.id === prod.id ? { ...p, cantidad: p.cantidad + 1 } : p);
      }
      return [...prev, { ...prod, cantidad: 1 }];
    });
  }

  function cambiarCantidad(id, delta) {
    setProductos(prev =>
      prev.map(p => p.id === id ? { ...p, stock: p.stock - delta } : p)
    );
    setCarrito(prev => {
      const next = prev.map(p => {
        if (p.id !== id) return p;
        const nuevaCant = p.cantidad + delta;
        return nuevaCant <= 0 ? null : { ...p, cantidad: nuevaCant };
      }).filter(Boolean);
      return next;
    });
  }

  function vaciarCarrito() {
    setCarrito([]);
    setProductos(prev =>
      prev.map(p => {
        const item = carrito.find(c => c.id === p.id);
        return item ? { ...p, stock: p.stock + item.cantidad } : p;
      })
    );
  }

  return (
    <>
      <Header />
      <p style={{ textAlign: 'center' }}>
        Venta de productos tecnológicos, mantenimiento y soporte técnico.
      </p>
      <FilterButtons activo={filtro} onChange={setFiltro} />
      <ProductCatalog productos={filtrados} onComprar={comprar} />
      <h3 style={{ textAlign: 'center' }}>
        {filtrados.length} productos
      </h3>
      <Cart
        carrito={carrito}
        onMas={(id) => {
          const prod = productos.find(p => p.id === id);
          if (prod && prod.stock > 0) cambiarCantidad(id, 1);
        }}
        onMenos={(id) => cambiarCantidad(id, -1)}
        onVaciar={vaciarCarrito}
      />
    </>
  );
}
