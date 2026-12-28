/**
 * @typedef {Object} Planta
 * @property {string} id
 * @property {string} nombre
 * @property {string} foto
 * @property {number} precio - Entero en unidad monetaria menor.
 */

/** @returns {boolean} */
export function validarPlanta(planta) {
  return (
    typeof planta?.id === 'string' && planta.id.length > 0 &&
    typeof planta.nombre === 'string' && planta.nombre.trim().length > 0 &&
    typeof planta.foto === 'string' && planta.foto.length > 0 &&
    Number.isInteger(planta.precio) && planta.precio >= 0
  );
}

/** @type {Planta[]} */
export const plantas = [
  { id: 'monstera', nombre: 'Monstera', foto: 'img/monstera.svg', precio: 3500 },
  { id: 'suculenta', nombre: 'Suculenta', foto: 'img/suculenta.svg', precio: 1200 },
  { id: 'cactus', nombre: 'Cactus', foto: 'img/cactus.svg', precio: 1800 },
];
