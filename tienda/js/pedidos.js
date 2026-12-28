
import { plantas, validarPlanta } from '../data/plantas.js';
import { leerCarrito, guardarCarrito } from './carrito.js';
import { CLAVE_PEDIDOS, migrarEsquema, validarPedido } from './almacenamiento.js';

const lista = document.getElementById('items');
const totalEl = document.getElementById('total');
const form = document.getElementById('formPedido');
const mensaje = document.getElementById('mensaje');

const catalogo = new Map(plantas.filter(validarPlanta).map((p) => [p.id, p]));

const formatear = (n) => `$${n.toLocaleString('es-AR')}`;
const calcularTotal = (items) => items.reduce((s, i) => s + i.precio * i.cantidad, 0);

function construirItems() {
  return leerCarrito()
    .filter((i) => catalogo.has(i.id) && Number.isInteger(i.cantidad) && i.cantidad > 0)
    .map((i) => {
      const planta = catalogo.get(i.id);
      return { id: planta.id, nombre: planta.nombre, precio: planta.precio, cantidad: i.cantidad };
    });
}

function renderizarCarrito(items) {
  lista.replaceChildren(...items.map((i) => {
    const li = document.createElement('li');
    li.textContent = `${i.nombre} x${i.cantidad} - ${formatear(i.precio * i.cantidad)}`;
    return li;
  }));
  totalEl.textContent = formatear(calcularTotal(items));
}

function guardarPedido(pedido) {
  migrarEsquema(localStorage);
  const pedidos = JSON.parse(localStorage.getItem(CLAVE_PEDIDOS) ?? '[]');
  localStorage.setItem(CLAVE_PEDIDOS, JSON.stringify([...pedidos, pedido]));
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const items = construirItems();
  const datos = new FormData(form);
  const pedido = {
    nombre: String(datos.get('nombre') ?? '').trim(),
    telefono: String(datos.get('telefono') ?? '').trim(),
    items: items.map(({ id, precio, cantidad }) => ({ id, precio, cantidad })),
    total: calcularTotal(items),
    fecha: new Date().toISOString(),
  };
  if (!validarPedido(pedido)) {
    mensaje.textContent = 'Completá nombre y teléfono y agregá productos al carrito.';
    return;
  }
  guardarPedido(pedido);
  guardarCarrito([]);
  form.reset();
  renderizarCarrito([]);
  mensaje.textContent = `Pedido confirmado. Total: ${formatear(pedido.total)}`;
});

renderizarCarrito(construirItems());
