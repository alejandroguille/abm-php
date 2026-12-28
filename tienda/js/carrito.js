
export const CLAVE_CARRITO = 'tienda:carrito';

/** @returns {{id: string, cantidad: number}[]} */
export function leerCarrito(almacen = localStorage) {
  try {
    const items = JSON.parse(almacen.getItem(CLAVE_CARRITO) ?? '[]');
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

export function guardarCarrito(items, almacen = localStorage) {
  almacen.setItem(CLAVE_CARRITO, JSON.stringify(items));
}

export function agregarAlCarrito(id, almacen = localStorage) {
  const items = leerCarrito(almacen);
  const existente = items.find((i) => i.id === id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    items.push({ id, cantidad: 1 });
  }
  guardarCarrito(items, almacen);
  return items;
}

export function cantidadTotal(items) {
  return items.reduce((s, i) => s + i.cantidad, 0);
}
