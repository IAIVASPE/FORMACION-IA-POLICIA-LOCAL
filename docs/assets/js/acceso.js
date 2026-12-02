/*
 * acceso.js — Pantalla de contraseña del campus.
 *
 * IMPORTANTE: esto NO es seguridad real. Solo evita que entre quien se
 * encuentre la dirección por casualidad. Cualquiera con conocimientos
 * básicos puede saltárselo o abrir un archivo con su enlace directo.
 * Por eso en el campus solo hay material del alumno.
 *
 * En el código solo se guarda el HASH SHA-256 de la contraseña
 * (campo «hashContrasena» de contenido/curso.js), nunca la contraseña.
 * Para cambiarla: abre herramientas/cambiar-clave.html.
 */
(function (global) {
  'use strict';

  var CLAVE_SESION = 'campus-acceso';
  var sesionEnMemoria = null; // por si sessionStorage no está disponible

  function bufferAHex(buffer) {
    var bytes = new Uint8Array(buffer);
    var hex = '';
    for (var i = 0; i < bytes.length; i++) hex += ('0' + bytes[i].toString(16)).slice(-2);
    return hex;
  }

  /* Calcula el SHA-256 (hex) de un texto. Devuelve una promesa.
     Se quitan los espacios del principio y del final para evitar errores
     al copiar y pegar. cambiar-clave.html hace exactamente lo mismo. */
  function calcularHash(texto) {
    var limpio = String(texto).trim();
    try {
      if (global.crypto && global.crypto.subtle && typeof TextEncoder !== 'undefined') {
        return global.crypto.subtle.digest('SHA-256', new TextEncoder().encode(limpio))
          .then(bufferAHex)
          .catch(function () { return global.sha256Respaldo(limpio); });
      }
    } catch (e) { /* seguimos con el respaldo */ }
    return Promise.resolve(global.sha256Respaldo(limpio));
  }

  function leerSesion() {
    try { return global.sessionStorage.getItem(CLAVE_SESION); } catch (e) { return sesionEnMemoria; }
  }

  function guardarSesion(valor) {
    sesionEnMemoria = valor;
    try { global.sessionStorage.setItem(CLAVE_SESION, valor); } catch (e) { /* sin sessionStorage */ }
  }

  function cerrarSesion() {
    sesionEnMemoria = null;
    try { global.sessionStorage.removeItem(CLAVE_SESION); } catch (e) { /* nada */ }
  }

  /* La sesión guarda el hash vigente: si se cambia la contraseña,
     las sesiones antiguas dejan de valer. */
  function sesionValida(hashEsperado) {
    return !!hashEsperado && leerSesion() === hashEsperado;
  }

  /* Prepara el formulario de la pantalla de entrada. */
  function montarFormulario(opciones) {
    var form = document.getElementById('form-acceso');
    var campo = document.getElementById('campo-clave');
    var mensaje = document.getElementById('mensaje-acceso');
    var botonVer = document.getElementById('ver-clave');
    var botonEntrar = document.getElementById('boton-entrar');
    if (!form || form.dataset.montado) return;
    form.dataset.montado = 'si';

    botonVer.addEventListener('click', function () {
      var oculto = campo.type === 'password';
      campo.type = oculto ? 'text' : 'password';
      botonVer.textContent = oculto ? 'Ocultar' : 'Mostrar';
      botonVer.setAttribute('aria-pressed', oculto ? 'true' : 'false');
      campo.focus();
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      mensaje.textContent = '';
      if (!campo.value.trim()) {
        mensaje.textContent = 'Escribe la contraseña.';
        campo.focus();
        return;
      }
      botonEntrar.disabled = true;
      calcularHash(campo.value).then(function (hash) {
        botonEntrar.disabled = false;
        if (hash === opciones.hashEsperado) {
          guardarSesion(hash);
          campo.value = '';
          opciones.alEntrar();
        } else {
          mensaje.textContent = 'La contraseña no es correcta. Revísala y vuelve a probar.';
          campo.select();
        }
      }, function () {
        botonEntrar.disabled = false;
        mensaje.textContent = 'No se ha podido comprobar la contraseña. Prueba con otro navegador.';
      });
    });
  }

  global.Acceso = {
    calcularHash: calcularHash,
    sesionValida: sesionValida,
    cerrarSesion: cerrarSesion,
    montarFormulario: montarFormulario
  };
})(window);
