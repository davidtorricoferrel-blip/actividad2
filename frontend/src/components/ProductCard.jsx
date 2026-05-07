export default function ProductCard({ producto, onComprar }) {
  const disponible = producto.stock > 0;

  return (
    <div className={`producto ${disponible ? 'disponible' : 'agotado'}`}>
      <img src={`/${producto.img}`} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <p className="precio">${producto.precio}</p>
      <p className="stock">{disponible ? `Stock: ${producto.stock}` : 'Agotado'}</p>
      <button
        className="comprar"
        disabled={!disponible}
        onClick={() => onComprar(producto)}
      >
        Comprar
      </button>
    </div>
  );
}
