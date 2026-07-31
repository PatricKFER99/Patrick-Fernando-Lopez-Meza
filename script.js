/* PROYECTO WEB - CAFETERÍA
   Alumno: Aissa Ramos Tasayco
   Funcionalidades implementadas:
   1. Modo Oscuro (Opción 5)
   2. Calculadora de Totales y Envíos (Opción 2) - ¡NUEVO!
   3. Contador Interactivo (Opción 3)
   4. Validación de Formulario (Opción 1)
   5. Mostrar/Ocultar Información (Opción 4)
*/

// --- CONFIGURACIÓN DE PRECIOS ---
const PRECIO_JAVA = 23;
const PRECIO_CSS = 25;
const PRECIO_HTML = 27;
const COSTO_ENVIO_BASE = 7;

// --- FUNCIONALIDAD 1: MODO OSCURO (Opción 5) ---
const botonTema = document.getElementById('btn-tema');

botonTema.addEventListener('click', () => {
    document.body.classList.toggle('modo-oscuro');
    const esOscuro = document.body.classList.contains('modo-oscuro');
    botonTema.textContent = esOscuro ? '☀️' : '🌙';
});

// --- FUNCIONALIDAD 2 y 3: CONTADOR + CALCULADORA (Opción 2 y 3) ---
function cambiarCantidad(idContador, cambio) {
    let elemento = document.getElementById(idContador);
    let valorActual = parseInt(elemento.textContent);
    let nuevoValor = valorActual + cambio;
    
    // Evitar números negativos
    if (nuevoValor >= 0) {
        elemento.textContent = nuevoValor;
        // Cada vez que cambiamos la cantidad, recalculamos el total
        actualizarTotal();
    }
}

function actualizarTotal() {
    // 1. Obtenemos las cantidades de cada café
    let cant1 = parseInt(document.getElementById('cant1').textContent);
    let cant2 = parseInt(document.getElementById('cant2').textContent);
    let cant3 = parseInt(document.getElementById('cant3').textContent);
    
    // 2. Calculamos el subtotal (Cantidad * Precio)
    let subtotal = (cant1 * PRECIO_JAVA) + (cant2 * PRECIO_CSS) + (cant3 * PRECIO_HTML);
    
    // 3. Calculamos total de productos para ver si hay envío gratis
    // "Si lleva 2 pares (4 unidades) el envío es gratuito"
    let totalProductos = cant1 + cant2 + cant3;
    let costoEnvio = 0;

    // Lógica del envío: Si hay productos y son menos de 4, cobramos envío
    if (totalProductos > 0 && totalProductos < 4) {
        costoEnvio = COSTO_ENVIO_BASE;
        document.getElementById('mensaje-promo').textContent = "¡Agrega " + (4 - totalProductos) + " café(s) más para ENVÍO GRATIS!";
        document.getElementById('mensaje-promo').style.color = "#e67e22"; // Naranja
    } else if (totalProductos >= 4) {
        costoEnvio = 0;
        document.getElementById('mensaje-promo').textContent = "¡Felicidades! Tienes ENVÍO GRATUITO por llevar 2 pares o más.";
        document.getElementById('mensaje-promo').style.color = "#27ae60"; // Verde
    } else {
        // Si no hay productos (0)
        costoEnvio = 0;
        document.getElementById('mensaje-promo').textContent = "";
    }

    // 4. Calculamos el Total Final
    let totalPagar = subtotal + costoEnvio;

    // 5. Mostramos los resultados en el HTML (toFixed(2) pone 2 decimales)
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('costo-envio').textContent = costoEnvio.toFixed(2);
    document.getElementById('total-pagar').textContent = totalPagar.toFixed(2);
}

// --- FUNCIONALIDAD 4: VALIDAR FORMULARIO (Opción 1) ---
const formulario = document.getElementById('miFormulario');
const mensajeError = document.getElementById('mensaje-error');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    let nombre = document.getElementById('nombre').value;
    let email = document.getElementById('email').value;
    
    if (nombre === '' || email === '') {
        mensajeError.textContent = "Error: Por favor completa todos los campos.";
        mensajeError.style.color = "red";
    } else if (!email.includes('@')) { 
        mensajeError.textContent = "Error: El email debe contener un '@'.";
    } else {
        mensajeError.textContent = "¡Gracias " + nombre + "! Tu mensaje ha sido enviado.";
        mensajeError.style.color = "green";
        formulario.reset();
    }
});

// --- FUNCIONALIDAD 5: MOSTRAR/OCULTAR FAQ (Opción 4) ---
const btnFaq = document.getElementById('btn-faq');
const respFaq = document.getElementById('resp-faq');

if (btnFaq) {
    btnFaq.addEventListener('click', () => {
        respFaq.classList.toggle('oculto');
        if (respFaq.classList.contains('oculto')) {
            btnFaq.textContent = "Ver respuesta";
        } else {
            btnFaq.textContent = "Ocultar respuesta";
        }
    });
}