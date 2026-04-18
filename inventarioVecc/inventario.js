
class Producto {
    constructor(codigo, nombre, cantidad, costo) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.costo = costo;
    }
    
    infoHtml() {
        return `Código: ${this.codigo} | Nombre: ${this.nombre} | Cantidad: ${this.cantidad} | Costo: $${this.costo.toFixed(2)}`;
    }
}


let inventario = [];


const txtCodigo = document.getElementById('txtCodigo');
const txtNombre = document.getElementById('txtNombre');
const txtCantidad = document.getElementById('txtCantidad');
const txtCosto = document.getElementById('txtCosto');
const txtCodigoOperacion = document.getElementById('txtCodigoOperacion');
const divDetalle = document.getElementById('divDetalle');


function agregarMensaje(mensaje) {
    divDetalle.innerHTML += mensaje + '<br>';
}

function limpiarDetalle() {
    divDetalle.innerHTML = '';
}


function insertarOrdenado(producto) {

    let posicion = 0;
    while (posicion < inventario.length && inventario[posicion].codigo < producto.codigo) {
        posicion++;
    }

    let nuevoInventario = [];

    for (let i = 0; i < posicion; i++) {
        nuevoInventario.push(inventario[i]);
    }

    nuevoInventario.push(producto);
    

    for (let i = posicion; i < inventario.length; i++) {
        nuevoInventario.push(inventario[i]);
    }
    
  
    inventario = nuevoInventario;
}


function eliminarPorCodigo(codigo) {
    let nuevoInventario = [];
    let encontrado = false;
    let productoEliminado = null;
    
    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].codigo === codigo && !encontrado) {
            productoEliminado = inventario[i];
            encontrado = true;
        } else {
            nuevoInventario.push(inventario[i]);
        }
    }
    
    if (encontrado) {
        inventario = nuevoInventario;
        return productoEliminado;
    }
    return null;
}

function extraerPrimero() {
    if (inventario.length === 0) {
        return null;
    }
 
    let primerElemento = inventario[0];
    

    let nuevoInventario = [];
    for (let i = 1; i < inventario.length; i++) {
        nuevoInventario.push(inventario[i]);
    }
    
  
    inventario = nuevoInventario;
    
    return primerElemento;
}


function buscarPorCodigo(codigo) {
    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].codigo === codigo) {
            return inventario[i];
        }
    }
    return null;
}


document.getElementById('btnAgregar').addEventListener('click', function() {
    let codigo = txtCodigo.value.trim();
    let nombre = txtNombre.value.trim();
    let cantidad = parseInt(txtCantidad.value);
    let costo = parseFloat(txtCosto.value);
    

    if (!codigo || !nombre) {
        agregarMensaje('Error: Código y nombre son obligatorios');
        return;
    }
    
    if (isNaN(cantidad) || cantidad < 0) {
        agregarMensaje('Error: La cantidad debe ser un número válido no negativo');
        return;
    }
    
    if (isNaN(costo) || costo < 0) {
        agregarMensaje('Error: El costo debe ser un número válido no negativo');
        return;
    }

    let productoExistente = buscarPorCodigo(codigo);
    if (productoExistente) {
        agregarMensaje(`Error: Ya existe un producto con el código ${codigo}`);
        return;
    }
    
   
    let nuevoProducto = new Producto(codigo, nombre, cantidad, costo);
    insertarOrdenado(nuevoProducto);
    
    agregarMensaje(`Producto agregado exitosamente: ${nuevoProducto.infoHtml()}`);
    

    txtCodigo.value = '';
    txtNombre.value = '';
    txtCantidad.value = '0';
    txtCosto.value = '0.00';
});

document.getElementById('btnBuscar').addEventListener('click', function() {
    let codigo = txtCodigoOperacion.value.trim();
    
    if (!codigo) {
        agregarMensaje('Error: Debe ingresar un código para buscar');
        return;
    }
    
    let producto = buscarPorCodigo(codigo);
    
    if (producto) {
        agregarMensaje(`Producto encontrado: ${producto.infoHtml()}`);
    } else {
        agregarMensaje(`No se encontró ningún producto con el código ${codigo}`);
    }
});

document.getElementById('btnEliminar').addEventListener('click', function() {
    let codigo = txtCodigoOperacion.value.trim();
    
    if (!codigo) {
        agregarMensaje('Error: Debe ingresar un código para eliminar');
        return;
    }
    
    let productoEliminado = eliminarPorCodigo(codigo);
    
    if (productoEliminado) {
        agregarMensaje(`Producto eliminado exitosamente: ${productoEliminado.infoHtml()}`);
    } else {
        agregarMensaje(`No se encontró ningún producto con el código ${codigo} para eliminar`);
    }
    
    txtCodigoOperacion.value = '';
});

document.getElementById('btnListado').addEventListener('click', function() {
    limpiarDetalle();
    
    if (inventario.length === 0) {
        agregarMensaje('El inventario está vacío');
        return;
    }
    
    agregarMensaje('=== LISTADO DE INVENTARIO ORDENADO POR CÓDIGO ===');
    for (let i = 0; i < inventario.length; i++) {
        agregarMensaje(`${i + 1}. ${inventario[i].infoHtml()}`);
    }
    agregarMensaje(`Total de productos: ${inventario.length}`);
});

document.getElementById('btnExtraerPrimero').addEventListener('click', function() {
    if (inventario.length === 0) {
        agregarMensaje('No hay productos en el inventario para extraer');
        return;
    }
    
    let productoExtraido = extraerPrimero();
    
    if (productoExtraido) {
        agregarMensaje(`Primer elemento extraído y eliminado del inventario: ${productoExtraido.infoHtml()}`);
        agregarMensaje(`El inventario ahora tiene ${inventario.length} productos`);
    } else {
        agregarMensaje('No se pudo extraer el primer elemento');
    }
});


function inicializarEjemplos() {
    let productosEjemplo = [
        new Producto('P003', 'Teclado', 15, 450.50),
        new Producto('P001', 'Mouse', 30, 250.75),
        new Producto('P005', 'Monitor', 8, 3500.00),
        new Producto('P002', 'Audífonos', 25, 850.25),
        new Producto('P004', 'Webcam', 12, 1200.00)
    ];
    
    for (let producto of productosEjemplo) {
        insertarOrdenado(producto);
    }
    
    agregarMensaje('Sistema de inventario inicializado - Productos de ejemplo cargados en orden');
    agregarMensaje(`Total de productos en inventario: ${inventario.length}`);
}


window.addEventListener('load', function() {
    limpiarDetalle();
    inicializarEjemplos();
});