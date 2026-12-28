
import { plantas, validarPlanta } from '../data/plantas.js';
import { agregarAlCarrito, cantidadTotal, leerCarrito } from './carrito.js';

const lista = document.getElementById('catalogo');
const contador = document.getElementById('cantidadCarrito');

function actualizarContador() {
  contador.textContent = cantidadTotal(leerCarrito());
}

function formatearPrecio(precio) {
  return `$${precio.toLocaleString('es-AR')}`;
}

function renderizarPlanta(planta) {
  const li = document.createElement('li');
  li.className = 'planta';

  const img = document.createElement('img');
  img.src = planta.foto;
  img.alt = planta.nombre;

  const nombre = document.createElement('h2');
  nombre.textContent = planta.nombre;

  const precio = document.createElement('p');
  precio.textContent = formatearPrecio(planta.precio);

  const boton = document.createElement('button');
  boton.type = 'button';
  boton.textContent = 'Agregar al carrito';
  boton.addEventListener('click', () => {
    agregarAlCarrito(planta.id);
    actualizarContador();
  });

  li.append(img, nombre, precio, boton);
  return li;
}

plantas.filter(validarPlanta).forEach((planta) => lista.append(renderizarPlanta(planta)));
actualizarContador();
