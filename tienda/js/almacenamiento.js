
/**
 * @typedef {Object} ItemPedido
 * @property {string} id
 * @property {string} nombre
 * @property {number} precio
 * @property {number} cantidad
 */

/**
 * @typedef {Object} Pedido
 * @property {string} nombre
 * @property {string} telefono
 * @property {ItemPedido[]} items
 * @property {number} total
 * @property {string} fecha - ISO 8601.
 */

export const CLAVE_PEDIDOS = 'tienda:pedidos';
export const CLAVE_VERSION = 'tienda:esquemaVersion';
export const VERSION_ESQUEMA = 2;

/** @returns {boolean} */
export function validarPedido(pedido) {
  return (
    typeof pedido?.nombre === 'string' && pedido.nombre.trim().length > 0 &&
    typeof pedido.telefono === 'string' && pedido.telefono.trim().length > 0 &&
    Array.isArray(pedido.items) && pedido.items.length > 0 &&
    pedido.items.every((i) => typeof i?.id === 'string' && Number.isInteger(i.precio) && Number.isInteger(i.cantidad) && i.cantidad > 0) &&
    Number.isInteger(pedido.total) && pedido.total >= 0 &&
    typeof pedido.fecha === 'string' && !Number.isNaN(Date.parse(pedido.fecha))
  );
}

/** Migraciones en orden: la posición i lleva de la versión i a i+1. */
const migraciones = [
  // v0 -> v1: pedidos sin teléfono se guardaban como 'telefono' ausente; se normaliza a cadena vacía.
  (pedidos) => pedidos.map((p) => ({ ...p, telefono: p.telefono ?? '' })),
  // v1 -> v2: total calculado a partir de los ítems si faltaba.
  (pedidos) => pedidos.map((p) => ({
    ...p,
    total: Number.isInteger(p.total) ? p.total : p.items.reduce((s, i) => s + i.precio * i.cantidad, 0),
  })),
];

/**
 * Aplica las migraciones pendientes sobre los pedidos guardados.
 * @param {Storage} almacen
 * @returns {number} versión resultante
 */
export function migrarEsquema(almacen) {
  const versionActual = Number(almacen.getItem(CLAVE_VERSION) ?? 0);
  if (versionActual >= VERSION_ESQUEMA) return versionActual;

  let pedidos = JSON.parse(almacen.getItem(CLAVE_PEDIDOS) ?? '[]');
  for (let v = versionActual; v < VERSION_ESQUEMA; v++) {
    pedidos = migraciones[v](pedidos);
  }
  almacen.setItem(CLAVE_PEDIDOS, JSON.stringify(pedidos));
  almacen.setItem(CLAVE_VERSION, String(VERSION_ESQUEMA));
  return VERSION_ESQUEMA;
}

