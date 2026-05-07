import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getAdminProductos, crearProducto, actualizarProducto, eliminarProducto, getPedidos } from '../services/api';

const CATEGORIAS = ['todos', 'laptop', 'gabinete', 'Maus y teclado', 'Tarjeta grafica'];
const SIN_CATEGORIA = { id: null, nombre: '-- Seleccionar --' };

export default function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('productos');
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ nombre: '', precio: '', stock: '', img: '', categoria: '' });

  useEffect(() => {
    if (!user || user.rol !== 'admin') { navigate('/login'); return; }
    cargarProductos();
    cargarPedidos();
  }, []);

  async function cargarProductos() {
    try { setProductos(await getAdminProductos()); } catch { navigate('/login'); }
  }

  async function cargarPedidos() {
    try { setPedidos(await getPedidos()); } catch { /* ignore */ }
  }

  function resetForm() {
    setEditando(null);
    setForm({ nombre: '', precio: '', stock: '', img: '', categoria: '' });
  }

  function editar(p) {
    setEditando(p);
    setForm({ nombre: p.nombre, precio: p.precio, stock: p.stock, img: p.img, categoria: p.categoria });
  }

  async function guardar(e) {
    e.preventDefault();
    try {
      if (editando) {
        await actualizarProducto(editando.id, form);
      } else {
        await crearProducto(form);
      }
      resetForm();
      await cargarProductos();
    } catch (err) { alert(err.message); }
  }

  async function eliminar(id) {
    if (!confirm('¿Eliminar este producto?')) return;
    try {
      await eliminarProducto(id);
      await cargarProductos();
    } catch (err) { alert(err.message); }
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Panel Admin - {user?.nombre}</h1>
        <button onClick={() => { logout(); navigate('/'); }}>Cerrar sesión</button>
      </div>

      <div className="admin-tabs">
        <button className={tab === 'productos' ? 'activo' : ''} onClick={() => setTab('productos')}>Productos</button>
        <button className={tab === 'pedidos' ? 'activo' : ''} onClick={() => setTab('pedidos')}>Pedidos</button>
      </div>

      {tab === 'productos' && (
        <div className="admin-productos">
          <h2>{editando ? 'Editar Producto' : 'Nuevo Producto'}</h2>
          <form className="admin-form" onSubmit={guardar}>
            <input placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required />
            <input type="number" step="0.01" placeholder="Precio" value={form.precio} onChange={e => setForm({...form, precio: e.target.value})} required />
            <input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} required />
            <input placeholder="Ruta imagen (ej: Imagenes1/maus.jfif)" value={form.img} onChange={e => setForm({...form, img: e.target.value})} required />
            <select value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})} required>
              <option value="">-- Categoría --</option>
              {CATEGORIAS.filter(c => c !== 'todos').map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="admin-form-btns">
              <button type="submit">{editando ? 'Actualizar' : 'Crear'}</button>
              {editando && <button type="button" onClick={resetForm}>Cancelar</button>}
            </div>
          </form>

          <table className="admin-table">
            <thead>
              <tr><th>ID</th><th>Nombre</th><th>Precio</th><th>Stock</th><th>Categoría</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {productos.map(p => (
                <tr key={p.id}>
                  <td>{p.id}</td><td>{p.nombre}</td><td>${p.precio}</td>
                  <td>{p.stock}</td><td>{p.categoria}</td>
                  <td>
                    <button onClick={() => editar(p)}>Editar</button>
                    <button className="btn-danger" onClick={() => eliminar(p.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'pedidos' && (
        <div className="admin-pedidos">
          <h2>Pedidos</h2>
          <table className="admin-table">
            <thead><tr><th>ID</th><th>Productos</th><th>Total</th><th>Fecha</th></tr></thead>
            <tbody>
              {pedidos.map(p => (
                <tr key={p.id}>
                  <td>{p.id}</td><td>{p.productos}</td><td>${p.total}</td><td>{new Date(p.fecha).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
