const API = '/api';

function headers() {
  const token = localStorage.getItem('token');
  return token ? {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  } : { 'Content-Type': 'application/json' };
}

export async function getProductos() {
  const res = await fetch(`${API}/productos`);
  return res.json();
}

export async function getProductosPorCategoria(categoria) {
  const res = await fetch(`${API}/productos/${categoria}`);
  return res.json();
}

export async function getCategorias() {
  const res = await fetch(`${API}/productos/categorias`);
  return res.json();
}

export async function comprar(items) {
  const res = await fetch(`${API}/productos/comprar`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ items })
  });
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export async function register(nombre, email, password) {
  const res = await fetch(`${API}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export async function getAdminProductos() {
  const res = await fetch(`${API}/admin/productos`, { headers: headers() });
  if (!res.ok) throw new Error('No autorizado');
  return res.json();
}

export async function crearProducto(producto) {
  const res = await fetch(`${API}/admin/productos`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(producto)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export async function actualizarProducto(id, producto) {
  const res = await fetch(`${API}/admin/productos/${id}`, {
    method: 'PUT',
    headers: headers(),
    body: JSON.stringify(producto)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export async function eliminarProducto(id) {
  const res = await fetch(`${API}/admin/productos/${id}`, {
    method: 'DELETE',
    headers: headers()
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export async function getPedidos() {
  const res = await fetch(`${API}/admin/pedidos`, { headers: headers() });
  return res.json();
}
