Simple PHP-MySQL CRUD (Add, Edit, Delete, View) using PDO
========

'''
sudo apt install php-sqlite3
'''

A simple and basic system to add, edit, delete and view using PHP and MySQL. 

Blog Article: [Simple PHP-MySQL CRUD (Add, Edit, Delete, View) using PDO](http://blog.chapagain.com.np/php-mysql-simple-crud-add-edit-delete-view-using-pdo/)

SQL script to create database and tables is present in **database.sql** file.


## Tienda de plantas: arquitectura

**Stack**
- Frontend: HTML5, CSS3 y JavaScript vanilla (ES modules), sin frameworks ni build.
- Persistencia de pedidos y carrito: `localStorage` del navegador.
- Datos del catálogo: archivo JS fijo (`tienda/data/plantas.js`).
- El ABM PHP + SQLite existente (`config.php`, `add.php`, `edit.php`, `delete.php`, `index.php`) no forma parte de la tienda y no se modifica.

**Estructura de carpetas (tienda)**
```
tienda/
  index.html          # catálogo
  carrito.html        # carrito y confirmación del pedido
  css/estilos.css
  js/
    catalogo.js       # render del catálogo
    carrito.js        # lógica del carrito
    pedidos.js        # confirmación y guardado del pedido
    almacenamiento.js # wrapper de localStorage
  data/plantas.js     # catálogo fijo: nombre, foto, precio
  img/                # fotos de las plantas
```

**Convenciones**
- Nombres de archivos en minúsculas, sin espacios.
- Funciones y variables en camelCase, en español.
- Claves de localStorage con prefijo `tienda:` (ej.: `tienda:carrito`, `tienda:pedidos`).
- Precios en enteros (unidad monetaria menor) para evitar errores de punto flotante.
- Sin login y sin pagos en línea.
- Cambios mínimos y fuera del alcance del ABM PHP.

## Tienda de plantas: setup y operación

**Cómo abrir la app**
- No requiere instalar dependencias ni build. Los módulos ES no cargan desde `file://`, así que hay que servir la carpeta `tienda/` con un servidor estático:
  ```
  cd tienda
  python3 -m http.server 8000 --bind 0.0.0.0
  ```
- Abrir `http://localhost:8000/index.html` (catálogo) o `http://localhost:8000/carrito.html` (carrito y confirmación).

**Cómo editar el catálogo**
- Las plantas están en `tienda/data/plantas.js`, en el arreglo `plantas`.
- Cada planta tiene `id` (único, texto), `nombre`, `foto` (ruta relativa, por ejemplo `img/monstera.svg`) y `precio` (entero en unidad monetaria menor, sin decimales).
- Las fotos van en `tienda/img/`. Agregar una planta nueva implica sumar su objeto al arreglo y copiar su imagen.

**Tests**
- Requiere Node.js (`node --test`):
  ```
  node --test tienda/tests/
  ```

**Límite de almacenamiento**
- Los carritos y pedidos se guardan en `localStorage` con claves `tienda:*`.
- El límite es aproximado: alrededor de 5 MB por origen, según el navegador. Al superarlo, el guardado falla. Los pedidos son texto pequeño, así que el límite se alcanza con muchos pedidos acumulados en el mismo navegador.
- Para liberar espacio, borrar los datos del sitio desde el navegador o eliminar la clave `tienda:pedidos` desde la consola.

**Transferencia segura**
- Los pedidos quedan solo en el navegador del comprador; no hay backend, login ni pagos en línea.
- Antes de transferir la app, revisar que `tienda/data/plantas.js` no contenga datos sensibles y que no se incluyan pedidos reales (teléfonos, nombres) en el repositorio.
