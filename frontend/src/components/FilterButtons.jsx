const FILTROS = ['todos', 'laptop', 'gabinete', 'Maus y teclado', 'Tarjeta grafica'];

export default function FilterButtons({ activo, onChange }) {
  return (
    <div className="filtros">
      {FILTROS.map(f => (
        <button
          key={f}
          className={activo === f ? 'activo' : ''}
          onClick={() => onChange(f)}
        >
          {f === 'todos' ? 'Todos' : f}
        </button>
      ))}
    </div>
  );
}
