import ProductCard from './ProductCard';

export default function ProductCatalog({ productos, onComprar }) {
  return (
    <div className="catalogo">
      {productos.map(p => (
        <ProductCard key={p.id} producto={p} onComprar={onComprar} />
      ))}
    </div>
  );
}
