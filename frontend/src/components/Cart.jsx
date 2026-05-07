export default function Cart({ carrito, onMas, onMenos, onVaciar }) {
  const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

  return (
    <div className="carrito">
      <h2>Carrito</h2>
      <ul id="listaCarrito">
        {carrito.map(item => (
          <li key={item.id}>
            {item.nombre}
            <button className="menos" onClick={() => onMenos(item.id)}>➖</button>
            <span>{item.cantidad}</span>
            <button className="mas" onClick={() => onMas(item.id)}>➕</button>
            - ${item.precio * item.cantidad}
          </li>
        ))}
      </ul>
      <h3>Total: ${total}</h3>
      <button id="vaciarCarrito" disabled={carrito.length === 0} onClick={onVaciar}>
        Vaciar carrito
      </button>
    </div>
  );
}
