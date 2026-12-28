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
