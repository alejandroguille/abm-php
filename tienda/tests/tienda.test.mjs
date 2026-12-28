import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLAVE_CARRITO, leerCarrito, guardarCarrito, agregarAlCarrito, cantidadTotal } from '../js/carrito.js';
import { CLAVE_PEDIDOS, CLAVE_VERSION, VERSION_ESQUEMA, validarPedido, migrarEsquema } from '../js/almacenamiento.js';

class AlmacenFalso {
  constructor() { this.datos = new Map(); }
  getItem(k) { return this.datos.has(k) ? this.datos.get(k) : null; }
  setItem(k, v) { this.datos.set(k, String(v)); }
}

const pedidoValido = () => ({
  nombre: 'Ana',
  telefono: '1155551234',
  items: [{ id: 'monstera', precio: 3500, cantidad: 2 }],
  total: 7000,
  fecha: '2026-12-28T10:00:00.000Z',
});

test('carrito: agregar crea y luego incrementa la cantidad', () => {
  const almacen = new AlmacenFalso();
  agregarAlCarrito('cactus', almacen);
  const items = agregarAlCarrito('cactus', almacen);
  assert.deepEqual(items, [{ id: 'cactus', cantidad: 2 }]);
  assert.deepEqual(leerCarrito(almacen), [{ id: 'cactus', cantidad: 2 }]);
});

test('carrito: persiste en la clave esperada', () => {
  const almacen = new AlmacenFalso();
  guardarCarrito([{ id: 'suculenta', cantidad: 3 }], almacen);
  assert.equal(almacen.getItem(CLAVE_CARRITO), '[{"id":"suculenta","cantidad":3}]');
});

test('carrito: JSON inválido o no-array devuelve carrito vacío', () => {
  const almacen = new AlmacenFalso();
  almacen.setItem(CLAVE_CARRITO, '{no json');
  assert.deepEqual(leerCarrito(almacen), []);
  almacen.setItem(CLAVE_CARRITO, '{"a":1}');
  assert.deepEqual(leerCarrito(almacen), []);
});

test('carrito: cantidadTotal suma todas las unidades', () => {
  assert.equal(cantidadTotal([{ id: 'a', cantidad: 2 }, { id: 'b', cantidad: 5 }]), 7);
  assert.equal(cantidadTotal([]), 0);
});

test('validarPedido: acepta un pedido completo', () => {
  assert.equal(validarPedido(pedidoValido()), true);
});

test('validarPedido: rechaza nombre o teléfono vacíos o solo espacios', () => {
  assert.equal(validarPedido({ ...pedidoValido(), nombre: '   ' }), false);
  assert.equal(validarPedido({ ...pedidoValido(), telefono: '' }), false);
  assert.equal(validarPedido({ ...pedidoValido(), telefono: undefined }), false);
});

test('validarPedido: rechaza carrito vacío, cantidades inválidas y total negativo', () => {
  assert.equal(validarPedido({ ...pedidoValido(), items: [] }), false);
  assert.equal(validarPedido({ ...pedidoValido(), items: [{ id: 'x', precio: 1, cantidad: 0 }] }), false);
  assert.equal(validarPedido({ ...pedidoValido(), total: -1 }), false);
  assert.equal(validarPedido({ ...pedidoValido(), fecha: 'no-es-fecha' }), false);
});

test('migrarEsquema: en almacén vacío deja versión actual y pedidos vacíos', () => {
  const almacen = new AlmacenFalso();
  assert.equal(migrarEsquema(almacen), VERSION_ESQUEMA);
  assert.equal(almacen.getItem(CLAVE_VERSION), String(VERSION_ESQUEMA));
  assert.equal(almacen.getItem(CLAVE_PEDIDOS), '[]');
});

test('migrarEsquema: completa teléfono y total de pedidos antiguos', () => {
  const almacen = new AlmacenFalso();
  almacen.setItem(CLAVE_PEDIDOS, JSON.stringify([
    { nombre: 'Luis', items: [{ id: 'cactus', precio: 1800, cantidad: 2 }], fecha: '2026-01-01T00:00:00.000Z' },
  ]));
  migrarEsquema(almacen);
  const [p] = JSON.parse(almacen.getItem(CLAVE_PEDIDOS));
  assert.equal(p.telefono, '');
  assert.equal(p.total, 3600);
});

test('migrarEsquema: no modifica pedidos si ya está en la versión actual', () => {
  const almacen = new AlmacenFalso();
  almacen.setItem(CLAVE_VERSION, String(VERSION_ESQUEMA));
  almacen.setItem(CLAVE_PEDIDOS, '[{"nombre":"X"}]');
  migrarEsquema(almacen);
  assert.equal(almacen.getItem(CLAVE_PEDIDOS), '[{"nombre":"X"}]');
});
