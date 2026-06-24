// Función para abrir el detalle con los datos correctos (Nombre corregido)
function verDetalleProducto(titulo, precio, imagenSrc) {
    // 1. Cambiamos el texto e imagen del bloque de detalle
    document.getElementById('detalle-titulo').innerText = titulo;
    document.getElementById('detalle-precio').innerText = precio;
    document.getElementById('fotoPrincipal').src = imagenSrc;

    // 2. Ocultamos el catálogo y mostramos la sección detalle
    document.getElementById('vista-inicio').style.display = 'none';
    document.getElementById('vista-detalle').style.display = 'block';

    // 3. Subimos la pantalla automáticamente al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Función para regresar a la tienda principal
function volverAlCatalogo() {
    // Ocultamos el detalle y volvemos a mostrar el catálogo entero
    document.getElementById('vista-detalle').style.display = 'none';
    document.getElementById('vista-inicio').style.display = 'block';
}