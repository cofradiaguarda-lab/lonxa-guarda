// Función para añadir una nueva línea de pescado
function añadirEspecie() {
    const lista = document.getElementById('lista-productos');
    const nuevaFila = document.createElement('li');

    nuevaFila.innerHTML = `
        <span class="especie" contenteditable="true">NUEVO PESCADO</span>
        <span class="puntos"></span>
        <span class="precio" contenteditable="true">0,00 €/kg</span>
        <button class="btn-borrar" onclick="borrarFila(this)">✕</button>
    `;

    lista.appendChild(nuevaFila);
}

// Función para eliminar una línea
function borrarFila(boton) {
    const fila = boton.parentElement;
    fila.remove();
}

// Función para generar y descargar la imagen
function descargarImagen() {
    const tarjeta = document.getElementById('tarjeta');
    
    // Ocultar temporalmente los botones de borrar para que no salgan en la foto
    document.body.classList.add('modo-captura');

    html2canvas(tarjeta, {
        scale: 2, // Mayor calidad de imagen
        useCORS: true,
        backgroundColor: "#ffffff"
    }).then(canvas => {
        const enlace = document.createElement('a');
        enlace.download = `Lonxa_Guarda_${new Date().toISOString().slice(0,10)}.png`;
        enlace.href = canvas.toDataURL('image/png');
        enlace.click();

        // Volver a mostrar los botones de borrar
        document.body.classList.remove('modo-captura');
    });
}