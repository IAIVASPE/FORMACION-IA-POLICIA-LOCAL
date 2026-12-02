/*
 * practicas.js — Motor de prácticas guiadas paso a paso.
 *
 * Rutas:
 *   #/practica/01/paso/3     un paso
 *   #/practica/01/resumen    resumen final para enviar al profesorado
 *
 * Tipos de paso (campo «tipo» en contenido/curso.js):
 *   lectura      leer y marcar «Hecho»
 *   copiar       texto (fijo o salido de otro paso) para pegar en la IA
 *   texto-libre  el alumno escribe una respuesta
 *   rocotafoto   constructor de prompts con Rol, Contexto, Tarea, Formato y Tono
 *   constructor  casillas que se convierten en un prompt (otras técnicas)
 *   anonimizar   cambiar los datos personales de un texto por etiquetas
 *   verificar    lista de comprobación tras pegar el prompt en la IA
 *   clasificar   tarjetas SEGURO / MEJORABLE / INSEGURO
 *   tokenizar    marcar datos de un texto → etiquetas {{NOMBRE_1}} + tabla de equivalencias
 *   destokenizar pegar la respuesta de la IA y devolverle los datos con la tabla
 *
 * El progreso se guarda en localStorage. Si no se puede guardar,
 * la práctica sigue funcionando igual, solo que sin recordar nada.
 */
(function () {
  'use strict';

  /* ======================================================================
     DETECTOR DE DATOS PERSONALES
     ----------------------------------------------------------------------
     ES UNA AYUDA, NO UNA GARANTÍA.
     Busca con expresiones regulares formatos típicos: DNI, NIE,
     matrículas españolas, teléfonos, correos, IBAN y fechas de
     nacimiento (cuando van junto a «nacido», «nacimiento»…).
     NO reconoce nombres, apellidos, direcciones, datos de salud ni nada
     que no tenga un formato fijo, y a veces avisará de algo que no es
     un dato personal. Quien escribe el prompt sigue siendo responsable
     de no pegar datos personales en la IA.
     ====================================================================== */
  var DetectorDatos = (function () {
    // El orden importa: un NIE contiene algo parecido a un DNI, y un IBAN
    // contiene cifras que parecen un teléfono. Se queda el primero que encaja.
    var PATRONES = [
      { tipo: 'NIE', nombre: 'un NIE', re: /\b[XYZ][ .-]?\d{7}[ .-]?[A-Z]\b/gi },
      { tipo: 'DNI', nombre: 'un DNI', re: /\b\d{1,2}\.?\d{3}\.?\d{3}(?:[ -]?[A-HJ-NP-TV-Z]|-?[a-hj-np-tv-z])\b/g },
      { tipo: 'IBAN', nombre: 'un IBAN (cuenta bancaria)', re: /\b[A-Z]{2}\d{2}(?:[ -]?[A-Z0-9]{4}){4,7}(?:[ -]?[A-Z0-9]{1,3})?\b/g },
      { tipo: 'correo', nombre: 'un correo electrónico', re: /[A-Z0-9._%+-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)*\.[A-Z]{2,}/gi },
      { tipo: 'teléfono', nombre: 'un teléfono', re: /(?:\+34|0034)?[ .-]?\b[6789]\d{2}(?:[ .-]?\d{3}[ .-]?\d{3}|[ .-]?\d{2}[ .-]?\d{2}[ .-]?\d{2})\b/g },
      { tipo: 'matrícula', nombre: 'una matrícula', re: /\b\d{4}[ -]?[BCDFGHJKLMNPRSTVWXYZ]{3}\b/gi },
      { tipo: 'matrícula', nombre: 'una matrícula', re: /\b[A-Z]{1,2}-\d{4}-[A-Z]{1,2}\b/g },
      { tipo: 'fecha de nacimiento', nombre: 'una fecha de nacimiento', grupo: 1,
        re: /(?:nacid[oa]s?|nacimiento|f\.\s?nac\.?|naci[oó])\D{0,30}?(\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}|\d{1,2}\s+de\s+[a-záéíóú]+\s+de\s+\d{4})/gi }
    ];

    function normalizar(valor) {
      return valor.replace(/[\s.\-]/g, '').toUpperCase();
    }

    // Devuelve cada aparición con su posición: [{ inicio, fin, tipo, nombre, valor }]
    function buscar(texto) {
      texto = String(texto || '');
      var encontrados = [];

      function solapa(a, b) {
        for (var i = 0; i < encontrados.length; i++) if (a < encontrados[i].fin && b > encontrados[i].inicio) return true;
        return false;
      }

      PATRONES.forEach(function (p) {
        p.re.lastIndex = 0;
        var m;
        while ((m = p.re.exec(texto)) !== null) {
          if (m[0].length === 0) { p.re.lastIndex++; continue; }
          var bruto = p.grupo ? m[p.grupo] : m[0];
          var inicio = p.grupo ? m.index + m[0].lastIndexOf(bruto) : m.index;
          var valor = bruto.replace(/^\s+|\s+$/g, '');
          inicio += bruto.length - bruto.replace(/^\s+/, '').length;
          var fin = inicio + valor.length;
          if (solapa(inicio, fin)) continue;
          encontrados.push({ inicio: inicio, fin: fin, tipo: p.tipo, nombre: p.nombre, valor: valor });
        }
      });
      return encontrados.sort(function (a, b) { return a.inicio - b.inicio; });
    }

    // Agrupa las apariciones: [{ tipo, nombre, valor, veces }]
    function detectar(texto) {
      var hallazgos = [];
      var vistos = {};
      buscar(texto).forEach(function (e) {
        var clave = e.tipo + '|' + normalizar(e.valor);
        if (vistos[clave]) { vistos[clave].veces++; return; }
        vistos[clave] = { tipo: e.tipo, nombre: e.nombre, valor: e.valor, veces: 1 };
        hallazgos.push(vistos[clave]);
      });
      return hallazgos;
    }

    function lineaHallazgo(h) {
      return 'Parece ' + h.nombre + ': ' + h.valor + (h.veces > 1 ? ' (' + h.veces + ' veces)' : '');
    }

    var contador = 0;

    /* Antes de copiar: si encuentra algo, muestra el aviso en «zona» y solo
       deja copiar después de confirmar que los datos son ficticios.
       Devuelve una promesa: true = copiar, false = no copiar. */
    function confirmar(texto, zona) {
      var hallazgos = detectar(texto);
      if (!hallazgos.length) {
        if (zona) zona.textContent = '';
        return Promise.resolve(true);
      }
      if (!zona) return Promise.resolve(window.confirm('El texto parece tener datos personales. ¿Son ficticios?'));

      var el = window.Campus.el;
      return new Promise(function (resolver) {
        contador++;
        var idCasilla = 'confirmar-ficticio-' + contador;
        var casilla = el('input', { type: 'checkbox', id: idCasilla });
        var botonCopiar = el('button', { type: 'button', 'class': 'boton boton-principal', disabled: true }, 'Copiar igualmente');
        var botonCambiar = el('button', { type: 'button', 'class': 'boton boton-secundario' }, 'Voy a cambiarlos');
        casilla.addEventListener('change', function () { botonCopiar.disabled = !casilla.checked; });

        var titulo = hallazgos.length === 1
          ? 'Has escrito algo que parece ' + hallazgos[0].nombre + ': ' + hallazgos[0].valor + '.'
          : 'Has escrito ' + hallazgos.length + ' cosas que parecen datos personales:';
        var panel = el('div', { 'class': 'aviso aviso-peligro detector', role: 'alert', tabindex: '-1' }, el('div', null, [
          el('p', null, el('strong', null, titulo)),
          hallazgos.length > 1 ? el('ul', null, hallazgos.slice(0, 8).map(function (h) { return el('li', null, lineaHallazgo(h)); })) : null,
          hallazgos.length > 8 ? el('p', null, 'Y ' + (hallazgos.length - 8) + ' más.') : null,
          el('p', null, 'Recuerda: cero datos personales en el prompt. Cámbialos por etiquetas como [PERSONA 1] o [DNI 1].'),
          el('p', { 'class': 'casilla-linea' }, [casilla, el('label', { 'for': idCasilla }, 'Confirmo que son datos inventados (ficticios)')]),
          el('div', { 'class': 'botonera' }, [botonCopiar, botonCambiar])
        ]));
        zona.textContent = '';
        zona.appendChild(panel);
        panel.focus();
        botonCopiar.addEventListener('click', function () { zona.textContent = ''; resolver(true); });
        botonCambiar.addEventListener('click', function () { zona.textContent = ''; resolver(false); });
      });
    }

    return { buscar: buscar, detectar: detectar, confirmar: confirmar, lineaHallazgo: lineaHallazgo };
  })();

  window.DetectorDatos = DetectorDatos;

  /* ======================================================================
     Utilidades
     ====================================================================== */
  function K() { return window.Campus; }
  function el() { return K().el.apply(null, arguments); }

  var TEXTO_PEGAR = 'Pégalo en la IA que uses (Gemini, Claude o ChatGPT).';

  var CASILLAS_ROCOTAFOTO = [
    { id: 'rol', letras: 'RO', nombre: 'Rol', explicacion: 'Quién quieres que sea la IA: su perfil y su experiencia.' },
    { id: 'contexto', letras: 'CO', nombre: 'Contexto', explicacion: 'La situación: qué ha pasado, para qué lo necesitas y qué le adjuntas.' },
    { id: 'tarea', letras: 'TA', nombre: 'Tarea', explicacion: 'Qué tiene que hacer, con un verbo de acción: redacta, enumera, resume…' },
    { id: 'formato', letras: 'FO', nombre: 'Formato', explicacion: 'Cómo quieres la respuesta: apartados, lista, tabla, extensión.' },
    { id: 'tono', letras: 'TO', nombre: 'Tono', explicacion: 'Cómo tiene que sonar: técnico, formal, neutro, cercano…' }
  ];

  var VERBOS_VAGOS = ['habla sobre', 'habla de', 'háblame', 'hablame', 'explica', 'explícame', 'explicame', 'cuéntame', 'cuentame',
    'dime algo', 'comenta', 'trata sobre', 'info sobre', 'información sobre', 'qué opinas', 'que opinas', 'ayúdame con', 'ayudame con'];

  var PREGUNTAS_VERIFICAR = [
    '¿Sigue el formato que pediste (apartados, lista, extensión)?',
    '¿Ha inventado algún dato que no estaba en tu texto (horas, nombres, cifras, lugares)?',
    '¿Cita alguna ley, artículo o sentencia? Si es así, compruébalo en el BOE o en el CENDOJ antes de usarlo.',
    '¿Ha respetado las etiquetas como [PERSONA 1], sin cambiarlas ni inventar datos reales?'
  ];

  var ENLACES_VERIFICAR = [
    { texto: 'BOE: legislación consolidada', url: 'https://www.boe.es/buscar/legislacion.php' },
    { texto: 'CENDOJ: buscador de jurisprudencia', url: 'https://www.poderjudicial.es/search/' }
  ];

  var ETIQUETAS_RAPIDAS = ['[PERSONA 1]', '[PERSONA 2]', '[PERSONA 3]', '[DNI 1]', '[NIE 1]', '[TELÉFONO 1]', '[DIRECCIÓN 1]', '[MATRÍCULA 1]', '[FECHA 1]'];

  function enc(t) { return encodeURIComponent(t); }
  function vacio(t) { return !t || !String(t).trim(); }
  // Un texto puede ser una cadena o una lista de párrafos (también anidada)
  function unirTexto(t) { return Array.isArray(t) ? t.map(unirTexto).join('\n\n') : String(t || ''); }

  function idPaso(paso, i) { return paso.id || ('paso-' + (i + 1)); }
  function buscarIndice(practica, id) {
    for (var i = 0; i < practica.pasos.length; i++) if (idPaso(practica.pasos[i], i) === id) return i;
    return -1;
  }

  function cargarEstado(pid) {
    var e = K().Progreso.practica(pid) || {};
    e.datos = e.datos || {};
    return e;
  }
  function guardarEstado(pid, e) {
    e.actualizado = new Date().toISOString();
    K().Progreso.guardarPractica(pid, e);
  }

  function nombreAlumno() {
    try { return window.localStorage.getItem('campus-nombre') || ''; } catch (e) { return ''; }
  }
  function guardarNombreAlumno(n) {
    try { window.localStorage.setItem('campus-nombre', n); } catch (e) { /* sin guardar */ }
  }

  // Botón «Copiar» con detector de datos y aviso de «Copiado»
  function botonCopiar(obtenerTexto, etiqueta, principal) {
    var zona = el('div', { 'class': 'zona-detector' });
    var estado = el('span', { 'class': 'copiado', 'aria-live': 'polite' });
    var boton = el('button', { type: 'button', 'class': 'boton ' + (principal === false ? 'boton-secundario' : 'boton-principal') }, etiqueta || 'Copiar');
    boton.addEventListener('click', function () {
      var texto = obtenerTexto();
      if (vacio(texto)) { estado.textContent = 'No hay nada que copiar todavía.'; return; }
      K().copiarConComprobacion(texto, zona, estado);
    });
    return el('div', { 'class': 'bloque-copiar' }, [el('div', { 'class': 'copiable-acciones' }, [boton, estado]), zona]);
  }

  function campoTexto(opciones) {
    // opciones: id, etiqueta, ayuda, valor, lineas, alCambiar
    var area = el('textarea', {
      id: opciones.id, rows: String(opciones.lineas || 3),
      'aria-describedby': opciones.ayuda ? opciones.id + '-ayuda' : null,
      spellcheck: 'true'
    });
    area.value = opciones.valor || '';
    area.addEventListener('input', function () { opciones.alCambiar(area.value); });
    return { area: area, nodo: el('div', { 'class': 'campo' }, [
      el('label', { 'for': opciones.id }, opciones.etiqueta),
      opciones.ayuda ? el('p', { 'class': 'nota', id: opciones.id + '-ayuda' }, opciones.ayuda) : null,
      area
    ]) };
  }

  function pista(texto, titulo) {
    if (!texto) return null;
    return el('details', { 'class': 'pista' }, [
      el('summary', null, titulo || 'Necesito una pista'),
      el('div', { 'class': 'pista-texto' }, K().parrafos(texto))
    ]);
  }

  /* ======================================================================
     Constructor de casillas (lo usan «rocotafoto», «constructor» y
     el botón ROCOTAFOTO de «clasificar»)
     ====================================================================== */
  function constructorCasillas(campos, valores, prefijoId, alCambiar) {
    var nodos = campos.map(function (c) {
      var idCampo = prefijoId + '-' + c.id;
      var cabecera = [
        c.letras ? el('span', { 'class': 'casilla-letras', 'aria-hidden': 'true' }, c.letras) : null,
        el('label', { 'for': idCampo }, c.nombre || c.etiqueta),
        c.opcional ? el('span', { 'class': 'etiqueta' }, 'Opcional') : null
      ];
      var area = el('textarea', { id: idCampo, rows: String(c.lineas || 2), 'aria-describedby': idCampo + '-ayuda' });
      area.value = valores[c.id] || '';
      area.addEventListener('input', function () { valores[c.id] = area.value; alCambiar(); });
      var partes = [
        el('div', { 'class': 'casilla-cabecera' }, cabecera),
        el('p', { 'class': 'nota', id: idCampo + '-ayuda' }, c.explicacion || ''),
        area
      ];
      if (c.ejemplo) {
        var usar = el('button', { type: 'button', 'class': 'boton boton-pequeno' }, ['Usar el ejemplo', el('span', { 'class': 'solo-lector' }, ' en ' + (c.nombre || c.etiqueta))]);
        usar.addEventListener('click', function () {
          if (!vacio(area.value) && !window.confirm('¿Cambiar lo que has escrito por el ejemplo?')) return;
          area.value = c.ejemplo; valores[c.id] = c.ejemplo; alCambiar(); area.focus();
        });
        partes.push(el('div', { 'class': 'casilla-ejemplo' }, [el('p', null, [el('strong', null, 'Ejemplo: '), c.ejemplo]), usar]));
      }
      if (c.pista) partes.push(pista(c.pista));
      return el('div', { 'class': 'casilla' }, partes);
    });
    return el('div', { 'class': 'casillas' }, nodos);
  }

  function casillasRocotafoto(config) {
    config = config || {};
    return CASILLAS_ROCOTAFOTO.map(function (c) {
      var extra = config[c.id] || {};
      return {
        id: c.id, letras: c.letras, nombre: c.nombre,
        explicacion: extra.explicacion || c.explicacion,
        ejemplo: extra.ejemplo, pista: extra.pista, lineas: extra.lineas || 2
      };
    });
  }

  function montarRocotafoto(valores) {
    var lineas = [];
    CASILLAS_ROCOTAFOTO.forEach(function (c) {
      if (!vacio(valores[c.id])) lineas.push(c.nombre + ': ' + String(valores[c.id]).trim());
    });
    return lineas.join('\n');
  }

  function avisosRocotafoto(valores) {
    var avisos = [];
    var faltan = CASILLAS_ROCOTAFOTO.filter(function (c) { return vacio(valores[c.id]); }).map(function (c) { return c.nombre; });
    if (faltan.length) avisos.push('Te falta: ' + faltan.join(', ') + '.');
    var tarea = String(valores.tarea || '').toLowerCase();
    if (tarea) {
      var vagos = VERBOS_VAGOS.filter(function (v) { return tarea.indexOf(v) !== -1; });
      if (vagos.length) {
        avisos.push('La tarea usa «' + vagos[0] + '», que es poco concreto. Prueba con un verbo de acción: redacta, enumera, compara, resume en cinco líneas…');
      } else if (tarea.trim().length < 15) {
        avisos.push('La tarea es muy corta. Di exactamente qué quieres que haga.');
      }
    }
    return avisos;
  }

  function rellenarPlantilla(plantilla, campos, valores) {
    var texto = unirTexto(plantilla);
    campos.forEach(function (c) {
      var v = vacio(valores[c.id]) ? (c.opcional ? '' : '[falta: ' + c.etiqueta + ']') : String(valores[c.id]).trim();
      texto = texto.split('{{' + c.id + '}}').join(v);
    });
    return texto.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  /* ======================================================================
     Tipos de paso
     Cada tipo tiene:
       pintar(ctx)    → nodos del ejercicio
       completo(ctx)  → { ok: true/false, falta: 'qué falta' }
       salida(ctx)    → texto que pueden usar otros pasos (opcional)
       resumen(ctx)   → texto para el resumen final (opcional)
       manual         → true si se completa marcando «Hecho»
     ====================================================================== */
  var TIPOS = {};

  TIPOS.lectura = {
    manual: true,
    pintar: function () { return null; },
    completo: function (ctx) { return ctx.datos.hecho ? { ok: true } : { ok: false, falta: 'marca la casilla «Hecho».' }; }
  };

  TIPOS.copiar = {
    manual: true,
    etiquetaHecho: 'Hecho: ya lo he pegado en mi IA',
    // textoAntes (opcional): instrucción que va delante del texto que sale de otro paso
    texto: function (ctx) {
      if (ctx.paso.textoCopiable) return unirTexto(ctx.paso.textoCopiable);
      if (ctx.paso.desde) {
        var t = ctx.salida(ctx.paso.desde);
        if (vacio(t)) return '';
        return ctx.paso.textoAntes ? unirTexto(ctx.paso.textoAntes) + '\n\n' + t : t;
      }
      return '';
    },
    pintar: function (ctx) {
      var texto = TIPOS.copiar.texto(ctx);
      if (vacio(texto)) {
        var i = buscarIndice(ctx.practica, ctx.paso.desde);
        return K().aviso('Todavía no hay nada que copiar. Primero completa el **paso ' + (i + 1) + '**.', 'info');
      }
      return el('section', { 'class': 'bloque' }, [
        el('h2', null, 'Texto para copiar'),
        el('pre', { 'class': 'texto-copiable', tabindex: '0' }, texto),
        botonCopiar(function () { return TIPOS.copiar.texto(ctx); }, ctx.paso.etiquetaBoton || 'Copiar'),
        el('p', { 'class': 'pegar' }, ctx.paso.textoPegar || TEXTO_PEGAR),
        ctx.paso.nota ? K().aviso(ctx.paso.nota, 'info') : null
      ]);
    },
    completo: function (ctx) {
      if (vacio(TIPOS.copiar.texto(ctx))) return { ok: false, falta: 'completa antes el paso del que sale el texto.' };
      return ctx.datos.hecho ? { ok: true } : { ok: false, falta: 'pega el texto en tu IA y marca la casilla «Hecho».' };
    }
  };

  TIPOS['texto-libre'] = {
    pintar: function (ctx) {
      // Si el paso lleva «adjunto», se ve en directo lo que se va a copiar: petición + texto del otro paso
      var previa = ctx.paso.adjunto ? el('pre', { 'class': 'texto-copiable prompt-montado', tabindex: '0' }) : null;
      function actualizarPrevia() {
        if (!previa) return;
        previa.textContent = TIPOS['texto-libre'].salida(ctx).trim() || 'Escribe tu petición arriba.';
      }
      var campo = campoTexto({
        id: 'respuesta-' + ctx.id, etiqueta: ctx.paso.pregunta || 'Tu respuesta', ayuda: ctx.paso.ayuda,
        valor: ctx.datos.texto, lineas: ctx.paso.lineas || 5,
        alCambiar: function (v) { ctx.datos.texto = v; actualizarPrevia(); ctx.cambio(); }
      });
      var partes = [campo.nodo];
      if (ctx.paso.adjunto) {
        var i = buscarIndice(ctx.practica, ctx.paso.adjunto);
        var origen = i >= 0 ? 'el paso ' + (i + 1) + (ctx.practica.pasos[i].titulo ? ' («' + ctx.practica.pasos[i].titulo + '»)' : '') : 'un paso anterior';
        partes.push(el('h3', null, 'Así se copiará'));
        partes.push(el('p', { 'class': 'nota' }, 'Tu petición y, debajo, el texto anonimizado en ' + origen + '. No hace falta que lo pegues tú: va incluido.'));
        partes.push(previa);
        partes.push(botonCopiar(function () { return TIPOS['texto-libre'].salida(ctx); }, 'Copiar tu petición con el texto'));
        partes.push(el('p', { 'class': 'pegar' }, TEXTO_PEGAR));
        actualizarPrevia();
      }
      return el('section', { 'class': 'bloque' }, partes);
    },
    salida: function (ctx) {
      var t = String(ctx.datos.texto || '').trim();
      if (ctx.paso.adjunto) {
        var adj = ctx.salida(ctx.paso.adjunto);
        if (!vacio(adj)) t += '\n\n' + (ctx.paso.etiquetaAdjunto || 'TEXTO:') + '\n' + adj;
      }
      return t;
    },
    completo: function (ctx) {
      var minimo = ctx.paso.minimo || 3;
      if (String(ctx.datos.texto || '').trim().length < minimo) return { ok: false, falta: 'escribe tu respuesta en el recuadro.' };
      var adj = faltaAdjunto(ctx);
      return adj ? { ok: false, falta: adj } : { ok: true };
    },
    resumen: function (ctx) { return String(ctx.datos.texto || '').trim(); }
  };

  TIPOS.rocotafoto = {
    pintar: function (ctx) {
      var valores = ctx.datos.valores = ctx.datos.valores || {};
      var previa = el('pre', { 'class': 'texto-copiable prompt-montado', tabindex: '0' });
      var avisos = el('div', { 'class': 'avisos-prompt', 'aria-live': 'polite' });
      function actualizar() {
        var prompt = TIPOS.rocotafoto.salida(ctx);
        previa.textContent = prompt || 'Aquí irá apareciendo tu prompt a medida que rellenes las casillas.';
        var lista = avisosRocotafoto(valores);
        avisos.textContent = '';
        if (lista.length) K().anadir(avisos, el('ul', null, lista.map(function (a) { return el('li', null, a); })));
        else K().anadir(avisos, el('p', { 'class': 'correcto' }, '✓ Tu prompt tiene las cinco piezas.'));
      }
      var casillas = constructorCasillas(casillasRocotafoto(ctx.paso.casillas), valores, 'roco-' + ctx.id, function () { actualizar(); ctx.cambio(); });
      actualizar();
      return [
        el('section', { 'class': 'bloque' }, [el('h2', null, 'Las cinco piezas'), casillas]),
        el('section', { 'class': 'bloque bloque-prompt' }, [
          el('h2', null, 'Tu prompt, montado'),
          ctx.paso.adjunto ? el('p', { 'class': 'nota' }, 'Al final se añade el texto anonimizado del paso anterior.') : null,
          avisos, previa
        ])
      ];
    },
    salida: function (ctx) {
      var valores = ctx.datos.valores || {};
      var t = montarRocotafoto(valores);
      if (ctx.paso.adjunto && t) {
        var adj = ctx.salida(ctx.paso.adjunto);
        if (!vacio(adj)) t += '\n\n' + (ctx.paso.etiquetaAdjunto || 'TEXTO:') + '\n' + adj;
      }
      return t;
    },
    completo: function (ctx) {
      var valores = ctx.datos.valores || {};
      var faltan = CASILLAS_ROCOTAFOTO.filter(function (c) { return vacio(valores[c.id]); }).map(function (c) { return c.nombre; });
      if (faltan.length) return { ok: false, falta: 'rellena ' + faltan.join(', ') + '.' };
      var adj = faltaAdjunto(ctx);
      return adj ? { ok: false, falta: adj } : { ok: true };
    },
    resumen: function (ctx) { return montarRocotafoto(ctx.datos.valores || {}); }
  };

  TIPOS.constructor = {
    pintar: function (ctx) {
      var valores = ctx.datos.valores = ctx.datos.valores || {};
      var previa = el('pre', { 'class': 'texto-copiable prompt-montado', tabindex: '0' });
      var avisos = el('div', { 'class': 'avisos-prompt', 'aria-live': 'polite' });
      function actualizar() {
        previa.textContent = TIPOS.constructor.salida(ctx);
        var r = TIPOS.constructor.completo(ctx);
        avisos.textContent = '';
        K().anadir(avisos, r.ok ? el('p', { 'class': 'correcto' }, '✓ Están todas las casillas.') : el('p', null, 'Te falta: ' + r.faltan.join(', ') + '.'));
      }
      var campos = (ctx.paso.campos || []).map(function (c) { return { id: c.id, nombre: c.etiqueta, etiqueta: c.etiqueta, explicacion: c.explicacion, ejemplo: c.ejemplo, pista: c.pista, lineas: c.lineas, opcional: c.opcional }; });
      var casillas = constructorCasillas(campos, valores, 'cons-' + ctx.id, function () { actualizar(); ctx.cambio(); });
      actualizar();
      return [
        el('section', { 'class': 'bloque' }, [el('h2', null, ctx.paso.tituloCasillas || 'Rellena las casillas'), casillas]),
        el('section', { 'class': 'bloque bloque-prompt' }, [el('h2', null, 'Tu prompt, montado'), avisos, previa])
      ];
    },
    salida: function (ctx) {
      var valores = ctx.datos.valores || {};
      var campos = ctx.paso.campos || [];
      var t = rellenarPlantilla(ctx.paso.plantilla || '', campos, valores);
      if (ctx.paso.adjunto) {
        var adj = ctx.salida(ctx.paso.adjunto) || '[falta: ' + faltaAdjunto(ctx) + ']';
        if (t.indexOf('{{adjunto}}') !== -1) t = t.split('{{adjunto}}').join(adj);
        else t += '\n\n' + (ctx.paso.etiquetaAdjunto || 'TEXTO:') + '\n' + adj;
      }
      return t;
    },
    completo: function (ctx) {
      var valores = ctx.datos.valores || {};
      var faltan = (ctx.paso.campos || []).filter(function (c) { return !c.opcional && vacio(valores[c.id]); }).map(function (c) { return c.etiqueta; });
      if (faltan.length) return { ok: false, faltan: faltan, falta: 'rellena ' + faltan.join(', ') + '.' };
      var adj = faltaAdjunto(ctx);
      return adj ? { ok: false, faltan: [adj], falta: adj } : { ok: true };
    },
    resumen: function (ctx) {
      var valores = ctx.datos.valores || {};
      return (ctx.paso.campos || []).filter(function (c) { return !vacio(valores[c.id]); })
        .map(function (c) { return c.etiqueta + ': ' + String(valores[c.id]).trim(); }).join('\n');
    }
  };

  function textoAnonimizar(ctx) {
    return typeof ctx.datos.texto === 'string' ? ctx.datos.texto.trim() : unirTexto(ctx.paso.texto).trim();
  }

  // Si un paso usa el texto de otro («adjunto») y ese paso no está hecho, lo dice
  function faltaAdjunto(ctx) {
    if (!ctx.paso.adjunto || !vacio(ctx.salida(ctx.paso.adjunto))) return null;
    var i = buscarIndice(ctx.practica, ctx.paso.adjunto);
    return 'completa antes el paso ' + (i + 1) + (i >= 0 && ctx.practica.pasos[i].titulo ? ' («' + ctx.practica.pasos[i].titulo + '»)' : '') + '.';
  }

  TIPOS.anonimizar = {
    pintar: function (ctx) {
      var original = unirTexto(ctx.paso.texto);
      if (typeof ctx.datos.texto !== 'string') ctx.datos.texto = original;

      var area = el('textarea', { id: 'anon-' + ctx.id, rows: '16', 'class': 'area-grande', spellcheck: 'false' });
      area.value = ctx.datos.texto;
      var informe = el('div', { 'class': 'informe-detector', 'aria-live': 'polite' });
      var resultadoCambio = el('p', { 'class': 'nota', 'aria-live': 'polite' });

      function revisar() {
        var hallazgos = DetectorDatos.detectar(area.value);
        informe.textContent = '';
        if (hallazgos.length) {
          K().anadir(informe, el('div', { 'class': 'aviso aviso-peligro' }, el('div', null, [
            el('p', null, el('strong', null, 'Todavía parece que quedan ' + (hallazgos.length === 1 ? 'este dato' : 'estos datos') + ':')),
            el('ul', null, hallazgos.map(function (h) { return el('li', null, DetectorDatos.lineaHallazgo(h)); }))
          ])));
        } else {
          K().anadir(informe, el('p', { 'class': 'correcto' }, '✓ No encuentro DNI, NIE, matrículas, teléfonos, correos, IBAN ni fechas de nacimiento.'));
        }
        K().anadir(informe, el('p', { 'class': 'nota' }, 'Ojo: el detector no reconoce nombres ni direcciones. Esos tienes que buscarlos tú.'));
      }
      area.addEventListener('input', function () { ctx.datos.texto = area.value; revisar(); ctx.cambio(); });

      // Buscar y cambiar
      var buscar = el('input', { type: 'text', id: 'buscar-' + ctx.id, autocomplete: 'off' });
      var cambiarPor = el('input', { type: 'text', id: 'cambiar-' + ctx.id, autocomplete: 'off', placeholder: '[PERSONA 1]' });
      var botonCambiar = el('button', { type: 'button', 'class': 'boton boton-principal' }, 'Cambiar todos');
      botonCambiar.addEventListener('click', function () {
        var b = buscar.value;
        if (vacio(b)) { resultadoCambio.textContent = 'Escribe en «Buscar» el dato que quieres cambiar.'; buscar.focus(); return; }
        var exp = new RegExp(b.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
        var veces = (area.value.match(exp) || []).length;
        if (!veces) { resultadoCambio.textContent = 'No encuentro «' + b.trim() + '» en el texto. Revisa cómo está escrito.'; return; }
        area.value = area.value.replace(exp, function () { return cambiarPor.value; });
        ctx.datos.texto = area.value;
        resultadoCambio.textContent = 'Cambiado ' + veces + (veces === 1 ? ' vez.' : ' veces.');
        buscar.value = '';
        revisar(); ctx.cambio(); buscar.focus();
      });
      [buscar, cambiarPor].forEach(function (c) {
        c.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); botonCambiar.click(); } });
      });
      var chips = el('div', { 'class': 'chips', role: 'group', 'aria-label': 'Etiquetas rápidas para «Cambiar por»' },
        ETIQUETAS_RAPIDAS.map(function (t) {
          var b = el('button', { type: 'button', 'class': 'chip' }, t);
          b.addEventListener('click', function () { cambiarPor.value = t; cambiarPor.focus(); });
          return b;
        }));

      var revisado = el('input', { type: 'checkbox', id: 'revisado-' + ctx.id });
      revisado.checked = !!ctx.datos.revisado;
      revisado.addEventListener('change', function () { ctx.datos.revisado = revisado.checked; ctx.cambio(); });

      var restaurar = el('button', { type: 'button', 'class': 'boton boton-secundario' }, 'Volver al texto original');
      restaurar.addEventListener('click', function () {
        if (!window.confirm('Se perderán los cambios que has hecho en el texto. ¿Seguro?')) return;
        area.value = original; ctx.datos.texto = original; ctx.datos.revisado = false; revisado.checked = false;
        revisar(); ctx.cambio();
      });

      revisar();
      return [
        el('section', { 'class': 'bloque' }, [
          el('h2', null, 'Buscar y cambiar'),
          el('p', { 'class': 'nota' }, 'Escribe el dato tal como aparece en el texto, elige la etiqueta y pulsa «Cambiar todos». También puedes escribir directamente en el texto.'),
          el('div', { 'class': 'buscar-cambiar' }, [
            el('div', { 'class': 'campo' }, [el('label', { 'for': 'buscar-' + ctx.id }, 'Buscar'), buscar]),
            el('div', { 'class': 'campo' }, [el('label', { 'for': 'cambiar-' + ctx.id }, 'Cambiar por'), cambiarPor]),
            botonCambiar
          ]),
          chips, resultadoCambio
        ]),
        el('section', { 'class': 'bloque' }, [
          el('h2', null, el('label', { 'for': 'anon-' + ctx.id }, ctx.paso.etiquetaTexto || 'El texto')),
          el('p', { 'class': 'nota' }, 'Este texto no sale de tu navegador.'),
          area, informe,
          el('p', { 'class': 'casilla-linea' }, [revisado, el('label', { 'for': 'revisado-' + ctx.id }, 'He revisado también nombres, apellidos, direcciones y cualquier otro dato que identifique a alguien')]),
          restaurar
        ])
      ];
    },
    // Solo se pasa el texto a otros pasos cuando está anonimizado y revisado:
    // así el original con datos nunca acaba dentro de un prompt.
    salida: function (ctx) {
      return TIPOS.anonimizar.completo(ctx).ok ? textoAnonimizar(ctx) : '';
    },
    completo: function (ctx) {
      var texto = textoAnonimizar(ctx);
      var quedan = DetectorDatos.detectar(texto).length;
      if (quedan) return { ok: false, falta: 'quedan ' + quedan + (quedan === 1 ? ' dato que parece personal.' : ' datos que parecen personales.') };
      if (!ctx.datos.revisado) return { ok: false, falta: 'marca la casilla de que has revisado nombres y direcciones.' };
      return { ok: true };
    },
    resumen: function (ctx) {
      var texto = textoAnonimizar(ctx);
      var etiquetas = (texto.match(/\[[^\]\n]{1,40}\]|\{\{[^}\n]{1,40}\}\}/g) || []).length;
      var quedan = DetectorDatos.detectar(texto).length;
      return 'Etiquetas puestas: ' + etiquetas + '. Datos detectados que quedan: ' + quedan + '. Revisión manual: ' + (ctx.datos.revisado ? 'sí' : 'no') + '.';
    }
  };

  TIPOS.verificar = {
    preguntas: function (ctx) { return (ctx.paso.preguntas || PREGUNTAS_VERIFICAR).concat(ctx.paso.preguntasExtra || []); },
    pintar: function (ctx) {
      var marcadas = ctx.datos.marcadas = ctx.datos.marcadas || {};
      var lista = el('ul', { 'class': 'lista-comprobacion' }, TIPOS.verificar.preguntas(ctx).map(function (pregunta, i) {
        var idCasilla = 'ver-' + ctx.id + '-' + i;
        var casilla = el('input', { type: 'checkbox', id: idCasilla });
        casilla.checked = !!marcadas[i];
        casilla.addEventListener('change', function () { marcadas[i] = casilla.checked; ctx.cambio(); });
        return el('li', null, [casilla, el('label', { 'for': idCasilla }, K().enLinea(pregunta))]);
      }));
      var notas = campoTexto({
        id: 'notas-' + ctx.id, etiqueta: '¿Qué has encontrado? (opcional)', valor: ctx.datos.notas, lineas: 4,
        alCambiar: function (v) { ctx.datos.notas = v; ctx.cambio(); }
      });
      // enlaces: [] → sin enlaces (por ejemplo, cuando no se revisa una respuesta jurídica)
      var enlaces = ctx.paso.enlaces || ENLACES_VERIFICAR;
      return el('section', { 'class': 'bloque' }, [
        el('h2', null, 'Lista de comprobación'),
        el('p', { 'class': 'nota' }, ctx.paso.notaLista || 'Marca cada punto cuando lo hayas comprobado en la respuesta de tu IA.'),
        lista, notas.nodo,
        enlaces.length ? el('h3', null, 'Dónde comprobar') : null,
        enlaces.length ? el('ul', { 'class': 'lista-enlaces' }, enlaces.map(function (e) {
          return el('li', null, el('a', { href: e.url, target: '_blank', rel: 'noopener' }, [e.texto, el('span', { 'class': 'solo-lector' }, ' (se abre en otra pestaña)')]));
        })) : null
      ]);
    },
    completo: function (ctx) {
      var marcadas = ctx.datos.marcadas || {};
      var total = TIPOS.verificar.preguntas(ctx).length;
      var hechas = 0;
      for (var i = 0; i < total; i++) if (marcadas[i]) hechas++;
      return hechas === total ? { ok: true } : { ok: false, falta: 'marca los ' + total + ' puntos de la lista (llevas ' + hechas + ').' };
    },
    resumen: function (ctx) {
      var marcadas = ctx.datos.marcadas || {};
      var total = TIPOS.verificar.preguntas(ctx).length;
      var hechas = 0;
      for (var i = 0; i < total; i++) if (marcadas[i]) hechas++;
      var t = 'Puntos comprobados: ' + hechas + ' de ' + total + '.';
      if (!vacio(ctx.datos.notas)) t += '\nLo que ha encontrado: ' + String(ctx.datos.notas).trim();
      return t;
    }
  };

  var CLASES = [
    { id: 'SEGURO', texto: 'Seguro' },
    { id: 'MEJORABLE', texto: 'Mejorable' },
    { id: 'INSEGURO', texto: 'Inseguro' }
  ];

  TIPOS.clasificar = {
    pintar: function (ctx) {
      var tarjetas = ctx.paso.tarjetas || [];
      var datos = ctx.datos.tarjetas = ctx.datos.tarjetas || [];
      var contador = el('p', { 'class': 'contador-tarjetas', 'aria-live': 'polite' });
      function contar() {
        var hechas = tarjetas.filter(function (t, i) { return tarjetaCompleta(datos[i]); }).length;
        contador.textContent = 'Llevas ' + hechas + ' de ' + tarjetas.length + ' tarjetas.';
      }

      var nodos = tarjetas.map(function (t, i) {
        var d = datos[i] = datos[i] || {};
        var nombreGrupo = 'clase-' + ctx.id + '-' + i;
        var bloqueReescribir;
        var opciones = el('div', { 'class': 'opciones-clase' }, CLASES.map(function (c) {
          var idOpcion = nombreGrupo + '-' + c.id;
          var radio = el('input', { type: 'radio', name: nombreGrupo, id: idOpcion, value: c.id });
          radio.checked = d.clase === c.id;
          radio.addEventListener('change', function () {
            d.clase = c.id;
            bloqueReescribir.hidden = c.id === 'SEGURO';
            contar(); ctx.cambio();
          });
          return el('label', { 'for': idOpcion, 'class': 'opcion-clase opcion-' + c.id.toLowerCase() }, [radio, ' ' + c.texto]);
        }));

        var motivo = campoTexto({
          id: 'motivo-' + ctx.id + '-' + i, etiqueta: '¿Por qué?', valor: d.motivo, lineas: 2,
          alCambiar: function (v) { d.motivo = v; contar(); ctx.cambio(); }
        });
        var reescribir = campoTexto({
          id: 'reescribe-' + ctx.id + '-' + i, etiqueta: 'Reescríbelo para que sea seguro y eficaz', valor: d.reescritura, lineas: 4,
          alCambiar: function (v) { d.reescritura = v; contar(); ctx.cambio(); }
        });

        // Constructor ROCOTAFOTO opcional para reescribir
        var zonaRoco = el('div', { 'class': 'roco-en-tarjeta' });
        zonaRoco.hidden = true;
        var abrirRoco = el('button', { type: 'button', 'class': 'boton boton-secundario', 'aria-expanded': 'false' }, 'Abrir el constructor ROCOTAFOTO');
        abrirRoco.addEventListener('click', function () {
          if (zonaRoco.hidden && !zonaRoco.firstChild) {
            d.roco = d.roco || {};
            var previa = el('pre', { 'class': 'texto-copiable prompt-montado' });
            var actualizarPrevia = function () { previa.textContent = montarRocotafoto(d.roco) || 'Aquí aparecerá el prompt.'; };
            var usar = el('button', { type: 'button', 'class': 'boton boton-principal' }, 'Usar este prompt');
            usar.addEventListener('click', function () {
              var p = montarRocotafoto(d.roco);
              if (vacio(p)) return;
              reescribir.area.value = p; d.reescritura = p; contar(); ctx.cambio(); reescribir.area.focus();
            });
            K().anadir(zonaRoco, [
              constructorCasillas(casillasRocotafoto(), d.roco, 'roco-' + ctx.id + '-' + i, function () { actualizarPrevia(); ctx.cambio(); }),
              el('h4', null, 'Prompt montado'), previa, usar
            ]);
            actualizarPrevia();
          }
          zonaRoco.hidden = !zonaRoco.hidden;
          abrirRoco.setAttribute('aria-expanded', zonaRoco.hidden ? 'false' : 'true');
          abrirRoco.textContent = zonaRoco.hidden ? 'Abrir el constructor ROCOTAFOTO' : 'Cerrar el constructor ROCOTAFOTO';
        });

        bloqueReescribir = el('div', { 'class': 'reescribir' }, [reescribir.nodo, abrirRoco, zonaRoco]);
        bloqueReescribir.hidden = !d.clase || d.clase === 'SEGURO';

        return el('article', { 'class': 'tarjeta-clasificar', 'aria-labelledby': nombreGrupo + '-titulo' }, [
          el('h3', { id: nombreGrupo + '-titulo' }, 'Prompt ' + (i + 1)),
          el('pre', { 'class': 'texto-tarjeta' }, t.texto || t),
          el('fieldset', null, [el('legend', null, '¿Cómo es este prompt?'), opciones]),
          motivo.nodo,
          bloqueReescribir
        ]);
      });
      contar();
      return [
        ctx.paso.criterios ? el('section', { 'class': 'bloque' }, [el('h2', null, 'Recuerda las tres etiquetas'), K().lista(ctx.paso.criterios)]) : null,
        contador
      ].concat(nodos);
    },
    completo: function (ctx) {
      var tarjetas = ctx.paso.tarjetas || [];
      var datos = ctx.datos.tarjetas || [];
      var faltan = [];
      tarjetas.forEach(function (t, i) { if (!tarjetaCompleta(datos[i])) faltan.push(i + 1); });
      if (!faltan.length) return { ok: true };
      return { ok: false, falta: faltan.length === 1 ? 'te falta la tarjeta ' + faltan[0] + '.'
        : faltan.length <= 3 ? 'te faltan las tarjetas ' + faltan.join(', ') + '.'
        : 'te faltan ' + faltan.length + ' tarjetas.' };
    },
    resumen: function (ctx) {
      var tarjetas = ctx.paso.tarjetas || [];
      var datos = ctx.datos.tarjetas || [];
      return tarjetas.map(function (t, i) {
        var d = datos[i] || {};
        var lineas = ['Prompt ' + (i + 1) + ': ' + (d.clase || 'sin clasificar')];
        if (!vacio(d.motivo)) lineas.push('  Motivo: ' + String(d.motivo).trim());
        if (d.clase && d.clase !== 'SEGURO' && !vacio(d.reescritura)) lineas.push('  Reescrito: ' + String(d.reescritura).trim().replace(/\n/g, '\n    '));
        return lineas.join('\n');
      }).join('\n');
    }
  };

  function tarjetaCompleta(d) {
    if (!d || !d.clase || vacio(d.motivo)) return false;
    return d.clase === 'SEGURO' || !vacio(d.reescritura);
  }

  /* ----------------------------------------------------------------------
     TOKENIZAR y DESTOKENIZAR
     El texto original y la tabla de equivalencias se quedan en el
     navegador (en este equipo). Nunca se envían a ningún sitio.
     ---------------------------------------------------------------------- */
  var CATEGORIAS_TOKEN = [
    { id: 'NOMBRE', texto: 'Nombre' },
    { id: 'DNI', texto: 'DNI' },
    { id: 'NIE', texto: 'NIE' },
    { id: 'MATRICULA', texto: 'Matrícula' },
    { id: 'TELEFONO', texto: 'Teléfono' },
    { id: 'CORREO', texto: 'Correo' },
    { id: 'DIRECCION', texto: 'Dirección' },
    { id: 'FECHA', texto: 'Fecha' },
    { id: 'HORA', texto: 'Hora' },
    { id: 'OTRO', texto: 'Otro dato' }
  ];
  var DETECTOR_A_CATEGORIA = { 'DNI': 'DNI', 'NIE': 'NIE', 'matrícula': 'MATRICULA', 'teléfono': 'TELEFONO', 'correo': 'CORREO', 'IBAN': 'OTRO', 'fecha de nacimiento': 'FECHA' };
  var LETRAS = 'A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñÀÈÌÒÙàèìòùÇç';
  var RE_ETIQUETA = /\{\{\s*([A-Za-zÁÉÍÓÚÑáéíóúñ]+)[_ ]?(\d+)\s*\}\}/g;

  function escaparRegExp(t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function sinTildes(t) {
    return t.normalize ? t.normalize('NFD').replace(/[̀-ͯ]/g, '') : t;
  }
  function normalizarDato(t) { return sinTildes(String(t)).replace(/[\s.,\-\/ºª]/g, '').toUpperCase(); }
  function claveEtiqueta(cat, num) { return sinTildes(cat).toUpperCase() + '_' + parseInt(num, 10); }

  // Sustituye «buscado» por «etiqueta» en todo el texto, sin tocar las etiquetas ya puestas
  // y sin cortar palabras (marcar «Ana» no cambia «mañana»).
  function sustituirDato(texto, buscado, etiqueta) {
    var partes = texto.split(/(\{\{[^{}]*\}\})/);
    var exp = new RegExp('(^|[^' + LETRAS + '])(' + escaparRegExp(buscado) + ')(?![' + LETRAS + '])', 'gi');
    var veces = 0;
    for (var i = 0; i < partes.length; i += 2) {
      partes[i] = partes[i].replace(exp, function (m, antes) { veces++; return antes + etiqueta; });
    }
    return { texto: partes.join(''), veces: veces };
  }

  function destokenizarTexto(texto, tabla) {
    var mapa = {};
    tabla.forEach(function (f) { mapa[f.clave] = f.original; });
    var usadas = {};
    var inventadas = {};
    var restituidas = 0;
    var resultado = String(texto).replace(RE_ETIQUETA, function (m, cat, num) {
      var k = claveEtiqueta(cat, num);
      if (Object.prototype.hasOwnProperty.call(mapa, k)) { usadas[k] = true; restituidas++; return mapa[k]; }
      inventadas[m] = true;
      return m;
    });
    return {
      texto: resultado,
      restituidas: restituidas,
      faltan: tabla.filter(function (f) { return !usadas[f.clave]; }).map(function (f) { return f.etiqueta; }),
      inventadas: Object.keys(inventadas)
    };
  }

  // Tokenizador activo en pantalla: la selección de texto rellena el campo «Dato»
  var tokenizadorActivo = null;
  document.addEventListener('selectionchange', function () {
    if (!tokenizadorActivo || !document.body.contains(tokenizadorActivo.caja)) return;
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || !sel.rangeCount || !tokenizadorActivo.caja.contains(sel.anchorNode)) return;
    var t = sel.toString().replace(/\s+/g, ' ').trim();
    if (t && t.length <= 120 && t.indexOf('{{') === -1) tokenizadorActivo.campo.value = t;
  });

  function tablaEquivalencias(tabla, alQuitar) {
    if (!tabla.length) return el('p', { 'class': 'nota' }, 'Todavía no has marcado ningún dato.');
    return el('div', { 'class': 'tabla-desplazable' }, el('table', { 'class': 'tabla-equivalencias' }, [
      el('caption', { 'class': 'solo-lector' }, 'Tabla de equivalencias'),
      el('thead', null, el('tr', null, [
        el('th', { scope: 'col' }, 'Etiqueta'),
        el('th', { scope: 'col' }, 'Dato original'),
        alQuitar ? el('th', { scope: 'col' }, el('span', { 'class': 'solo-lector' }, 'Acciones')) : null
      ])),
      el('tbody', null, tabla.map(function (f) {
        var quitar = null;
        if (alQuitar) {
          quitar = el('button', { type: 'button', 'class': 'boton boton-pequeno boton-secundario' }, ['Quitar', el('span', { 'class': 'solo-lector' }, ' ' + f.etiqueta)]);
          quitar.addEventListener('click', function () { alQuitar(f); });
        }
        return el('tr', null, [
          el('td', null, el('code', null, f.etiqueta)),
          el('td', null, f.original + ((f.variantes && f.variantes.length) ? ' (también: ' + f.variantes.join(', ') + ')' : '')),
          alQuitar ? el('td', null, quitar) : null
        ]);
      }))
    ]));
  }

  TIPOS.tokenizar = {
    original: function (ctx) { return unirTexto(ctx.paso.texto); },
    pintar: function (ctx) {
      var d = ctx.datos;
      if (typeof d.texto !== 'string') d.texto = TIPOS.tokenizar.original(ctx);
      d.tabla = d.tabla || [];
      d.historial = d.historial || [];

      var campo = el('input', { type: 'text', id: 'dato-' + ctx.id, autocomplete: 'off', spellcheck: 'false' });
      var mensaje = el('p', { 'class': 'mensaje-token', 'aria-live': 'polite' });
      var caja = el('div', { 'class': 'texto-tokenizar', id: 'texto-' + ctx.id, tabindex: '0', 'aria-label': ctx.paso.etiquetaTexto || 'Texto para tokenizar' });
      var informe = el('div', { 'class': 'informe-detector', 'aria-live': 'polite' });
      var zonaTabla = el('div');
      var contador = el('p', { 'class': 'contador-tarjetas' });
      tokenizadorActivo = { caja: caja, campo: campo };

      var botones = {};
      var grupo = el('div', { 'class': 'categorias-token', role: 'group', 'aria-label': 'Categoría del dato' }, CATEGORIAS_TOKEN.map(function (c) {
        var b = el('button', { type: 'button', 'class': 'boton boton-categoria' }, c.texto);
        b.addEventListener('click', function () { marcar(c.id); });
        botones[c.id] = b;
        return b;
      }));

      function sugerir(cat) {
        Object.keys(botones).forEach(function (k) { botones[k].classList.toggle('sugerida', k === cat); });
      }

      function guardarHistorial() {
        d.historial.push(JSON.stringify({ texto: d.texto, tabla: d.tabla }));
        if (d.historial.length > 15) d.historial.shift();
      }

      function marcar(categoria) {
        var valor = campo.value.replace(/\s+/g, ' ').trim();
        if (!valor) { mensaje.textContent = 'Primero selecciona un dato en el texto o escríbelo en «Dato».'; campo.focus(); return; }
        if (valor.indexOf('{{') !== -1 || valor.indexOf('}}') !== -1) { mensaje.textContent = 'Eso ya es una etiqueta.'; return; }
        if (valor.length < 2) { mensaje.textContent = 'El dato es demasiado corto.'; return; }

        // El mismo dato (aunque esté escrito distinto) lleva siempre la misma etiqueta
        var norm = normalizarDato(valor);
        var fila = null;
        d.tabla.forEach(function (f) {
          if (normalizarDato(f.original) === norm || (f.variantes || []).some(function (v) { return normalizarDato(v) === norm; })) fila = f;
        });
        var nueva = !fila;
        if (nueva) {
          var maximo = 0;
          d.tabla.forEach(function (f) { if (f.categoria === categoria) maximo = Math.max(maximo, f.numero); });
          fila = { categoria: categoria, numero: maximo + 1, original: valor, variantes: [] };
          fila.etiqueta = '{{' + categoria + '_' + fila.numero + '}}';
          fila.clave = claveEtiqueta(categoria, fila.numero);
        }
        var r = sustituirDato(d.texto, valor, fila.etiqueta);
        if (!r.veces) {
          mensaje.textContent = nueva
            ? 'No encuentro «' + valor + '» en el texto. Cópialo tal como aparece.'
            : '«' + valor + '» ya está cambiado por ' + fila.etiqueta + '.';
          return;
        }
        guardarHistorial();
        if (nueva) d.tabla.push(fila);
        else if (fila.original !== valor && fila.variantes.indexOf(valor) === -1) fila.variantes.push(valor);
        d.texto = r.texto;
        mensaje.textContent = '«' + valor + '» → ' + fila.etiqueta + (r.veces > 1 ? ' (' + r.veces + ' veces)' : '') + (nueva ? '' : '. Ya estaba en la tabla: se usa la misma etiqueta.');
        campo.value = '';
        sugerir(null);
        if (window.getSelection) window.getSelection().removeAllRanges();
        actualizar(); ctx.cambio();
      }

      function quitar(fila) {
        guardarHistorial();
        d.texto = d.texto.split(fila.etiqueta).join(fila.original);
        d.tabla = d.tabla.filter(function (f) { return f !== fila; });
        mensaje.textContent = fila.etiqueta + ' quitada: vuelve a aparecer «' + fila.original + '».';
        actualizar(); ctx.cambio();
      }

      function pintarTexto() {
        caja.textContent = '';
        var texto = d.texto;
        var marcas = [];
        var m;
        RE_ETIQUETA.lastIndex = 0;
        while ((m = RE_ETIQUETA.exec(texto)) !== null) marcas.push({ inicio: m.index, fin: m.index + m[0].length, etiqueta: true });
        DetectorDatos.buscar(texto).forEach(function (s) { marcas.push(s); });
        marcas.sort(function (a, b) { return a.inicio - b.inicio; });
        var pos = 0;
        marcas.forEach(function (mk) {
          if (mk.inicio < pos) return;
          if (mk.inicio > pos) caja.appendChild(document.createTextNode(texto.slice(pos, mk.inicio)));
          var trozo = texto.slice(mk.inicio, mk.fin);
          if (mk.etiqueta) {
            caja.appendChild(el('mark', { 'class': 'etiqueta-token' }, trozo));
          } else {
            var b = el('mark', { 'class': 'sospecha', role: 'button', tabindex: '0', title: 'Parece ' + mk.nombre + '. Pulsa para seleccionarlo.' }, trozo);
            var elegir = function () {
              campo.value = mk.valor;
              var cat = DETECTOR_A_CATEGORIA[mk.tipo] || 'OTRO';
              sugerir(cat);
              mensaje.textContent = 'Parece ' + mk.nombre + '. Pulsa «' + CATEGORIAS_TOKEN.filter(function (c) { return c.id === cat; })[0].texto + '» para cambiarlo por una etiqueta.';
              botones[cat].focus();
            };
            b.addEventListener('click', elegir);
            b.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); elegir(); } });
            caja.appendChild(b);
          }
          pos = mk.fin;
        });
        if (pos < texto.length) caja.appendChild(document.createTextNode(texto.slice(pos)));
      }

      function actualizar() {
        pintarTexto();
        var hallazgos = DetectorDatos.detectar(d.texto);
        informe.textContent = '';
        if (hallazgos.length) {
          K().anadir(informe, el('div', { 'class': 'aviso aviso-peligro' }, el('div', null, [
            el('p', null, el('strong', null, 'Se te ha escapado algo: ' + (hallazgos.length === 1 ? 'este dato parece personal' : 'estos datos parecen personales') + '.')),
            el('ul', null, hallazgos.map(function (h) { return el('li', null, DetectorDatos.lineaHallazgo(h)); }))
          ])));
        } else {
          K().anadir(informe, el('p', { 'class': 'correcto' }, '✓ El detector no encuentra DNI, NIE, matrículas, teléfonos, correos, IBAN ni fechas de nacimiento.'));
        }
        K().anadir(informe, el('p', { 'class': 'nota' }, 'El detector no reconoce nombres, direcciones, fechas ni horas: búscalos tú.'));
        zonaTabla.textContent = '';
        K().anadir(zonaTabla, tablaEquivalencias(d.tabla, quitar));
        contador.textContent = d.tabla.length === 1 ? '1 dato en la tabla.' : d.tabla.length + ' datos en la tabla.';
        deshacer.disabled = !d.historial.length;
      }

      campo.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') { ev.preventDefault(); mensaje.textContent = 'Ahora pulsa la categoría del dato.'; botones.NOMBRE.focus(); }
      });

      var deshacer = el('button', { type: 'button', 'class': 'boton boton-secundario' }, 'Deshacer');
      deshacer.addEventListener('click', function () {
        if (!d.historial.length) return;
        var previo = JSON.parse(d.historial.pop());
        d.texto = previo.texto; d.tabla = previo.tabla;
        mensaje.textContent = 'Deshecho el último cambio.';
        actualizar(); ctx.cambio();
      });
      var reiniciar = el('button', { type: 'button', 'class': 'boton boton-secundario' }, 'Volver al texto original');
      reiniciar.addEventListener('click', function () {
        if (!window.confirm('Se borrarán todas las etiquetas y la tabla. ¿Seguro?')) return;
        d.texto = TIPOS.tokenizar.original(ctx); d.tabla = []; d.historial = []; d.revisado = false; revisado.checked = false;
        mensaje.textContent = 'Texto original recuperado.';
        actualizar(); ctx.cambio();
      });

      var revisado = el('input', { type: 'checkbox', id: 'revisado-' + ctx.id });
      revisado.checked = !!d.revisado;
      revisado.addEventListener('change', function () { d.revisado = revisado.checked; ctx.cambio(); });

      actualizar();
      return [
        K().aviso('**El texto original y la tabla de equivalencias no salen de tu navegador.** No se envían a ningún sitio: solo copiarás el texto con etiquetas.', 'info'),
        el('section', { 'class': 'bloque panel-tokenizar' }, [
          el('h2', null, ctx.paso.etiquetaTexto || 'El texto'),
          el('ol', { 'class': 'pasos-lista' }, [
            el('li', null, 'Selecciona con el ratón un dato del texto (o escríbelo en «Dato»). Lo que sale en rojo parece un dato personal: púlsalo para seleccionarlo.'),
            el('li', null, 'Pulsa su categoría, debajo del texto. El campus lo cambia en todo el texto por una etiqueta y lo apunta en la tabla.')
          ]),
          el('p', { 'class': 'leyenda' }, [el('mark', { 'class': 'etiqueta-token' }, '{{ETIQUETA}}'), ' ya cambiado · ', el('mark', { 'class': 'sospecha' }, 'en rojo'), ' parece un dato personal']),
          caja,
          el('div', { 'class': 'campo campo-dato' }, [el('label', { 'for': 'dato-' + ctx.id }, 'Dato'), campo]),
          grupo, mensaje,
          el('div', { 'class': 'botonera' }, [deshacer, reiniciar]),
          informe
        ]),
        el('section', { 'class': 'bloque' }, [
          el('h2', null, 'Tabla de equivalencias'),
          el('p', { 'class': 'nota' }, 'Esta tabla es la que te permitirá recuperar los datos. Se queda en tu equipo: nunca la pegues en la IA.'),
          contador, zonaTabla,
          el('p', { 'class': 'casilla-linea' }, [revisado, el('label', { 'for': 'revisado-' + ctx.id }, 'He revisado también nombres, direcciones, fechas y horas')])
        ])
      ];
    },
    salida: function (ctx) {
      return TIPOS.tokenizar.completo(ctx).ok ? String(ctx.datos.texto || '').trim() : '';
    },
    completo: function (ctx) {
      var d = ctx.datos;
      var minimo = ctx.paso.minimoDatos || 1;
      var tabla = d.tabla || [];
      if (tabla.length < minimo) return { ok: false, falta: 'marca al menos ' + minimo + (minimo === 1 ? ' dato.' : ' datos.') + ' Llevas ' + tabla.length + '.' };
      var quedan = DetectorDatos.detectar(typeof d.texto === 'string' ? d.texto : TIPOS.tokenizar.original(ctx)).length;
      if (quedan) return { ok: false, falta: 'quedan ' + quedan + (quedan === 1 ? ' dato en rojo.' : ' datos en rojo.') };
      if (!d.revisado) return { ok: false, falta: 'marca la casilla de que has revisado nombres, direcciones, fechas y horas.' };
      return { ok: true };
    },
    // En el resumen no van los datos originales: solo cuántos y de qué tipo
    resumen: function (ctx) {
      var tabla = ctx.datos.tabla || [];
      var porTipo = {};
      tabla.forEach(function (f) { porTipo[f.categoria] = (porTipo[f.categoria] || 0) + 1; });
      var detalle = Object.keys(porTipo).map(function (k) { return k + ': ' + porTipo[k]; }).join(', ');
      var quedan = DetectorDatos.detectar(String(ctx.datos.texto || '')).length;
      return 'Datos tokenizados: ' + tabla.length + (detalle ? ' (' + detalle + ')' : '') + '. Datos detectados que quedan: ' + quedan + '. Revisión manual: ' + (ctx.datos.revisado ? 'sí' : 'no') + '.';
    }
  };

  TIPOS.destokenizar = {
    tabla: function (ctx) { return ctx.datosDe(ctx.paso.desde).tabla || []; },
    pintar: function (ctx) {
      var d = ctx.datos;
      var tabla = TIPOS.destokenizar.tabla(ctx);
      if (!tabla.length) {
        var i = buscarIndice(ctx.practica, ctx.paso.desde);
        return K().aviso('No hay tabla de equivalencias. Primero completa el **paso ' + (i + 1) + '**.', 'importante');
      }
      var area = el('textarea', { id: 'respuesta-ia-' + ctx.id, rows: '10' });
      area.value = d.respuesta || '';
      var zonaResultado = el('div', { 'aria-live': 'polite' });

      function pintarResultado() {
        zonaResultado.textContent = '';
        if (!d.resultado) return;
        var r = d.resultado;
        var avisos = [el('p', { 'class': 'correcto' }, '✓ Etiquetas devueltas a su dato: ' + r.restituidas + '.')];
        if (r.inventadas.length) avisos.push(el('div', { 'class': 'aviso aviso-peligro' }, el('div', null, [
          el('p', null, el('strong', null, 'La IA ha puesto etiquetas que no están en tu tabla:')),
          el('p', null, r.inventadas.join(', ')),
          el('p', null, 'Se las ha inventado. Corrígelas a mano en el documento final.')
        ])));
        if (r.faltan.length) avisos.push(el('div', { 'class': 'aviso aviso-importante' }, el('div', null, [
          el('p', null, el('strong', null, 'Estas etiquetas de tu tabla no aparecen en la respuesta:')),
          el('p', null, r.faltan.join(', ')),
          el('p', null, 'Puede que la IA las haya quitado o cambiado por otras palabras. Revisa que no falte ningún dato.')
        ])));
        var estado = el('span', { 'class': 'copiado', 'aria-live': 'polite' });
        var copiar = el('button', { type: 'button', 'class': 'boton boton-secundario' }, 'Copiar documento final');
        copiar.addEventListener('click', function () {
          K().copiarTexto(r.texto).then(function (ok) {
            estado.textContent = ok ? 'Copiado' : 'No se ha podido copiar. Selecciona el texto y pulsa Ctrl+C.';
            setTimeout(function () { estado.textContent = ''; }, 3000);
          });
        });
        K().anadir(zonaResultado, [
          el('h3', null, 'Documento final, con los datos'),
          avisos,
          el('pre', { 'class': 'texto-copiable', tabindex: '0' }, r.texto),
          el('div', { 'class': 'copiable-acciones' }, [copiar, estado]),
          K().aviso('**Este texto ya lleva los datos.** Úsalo en tu equipo: no lo pegues en la IA.', 'importante')
        ]);
      }

      var boton = el('button', { type: 'button', 'class': 'boton boton-principal' }, 'Destokenizar');
      boton.addEventListener('click', function () {
        if (vacio(area.value)) { d.resultado = null; zonaResultado.textContent = ''; K().anadir(zonaResultado, el('p', { 'class': 'mensaje-error' }, 'Primero pega la respuesta de tu IA.')); area.focus(); return; }
        var r = destokenizarTexto(area.value, tabla);
        d.resultado = { restituidas: r.restituidas, faltan: r.faltan, inventadas: r.inventadas, texto: r.texto };
        pintarResultado(); ctx.cambio();
      });
      area.addEventListener('input', function () {
        d.respuesta = area.value;
        if (d.resultado) { d.resultado = null; zonaResultado.textContent = ''; }
        ctx.cambio();
      });

      pintarResultado();
      return [
        el('section', { 'class': 'bloque' }, [
          el('h2', null, el('label', { 'for': 'respuesta-ia-' + ctx.id }, 'Pega aquí la respuesta de tu IA')),
          el('p', { 'class': 'nota' }, 'Copia la respuesta completa de tu IA, con las etiquetas, y pégala aquí (Ctrl+V).'),
          area,
          el('div', { 'class': 'botonera' }, [boton]),
          zonaResultado
        ]),
        el('details', { 'class': 'pista' }, [
          el('summary', null, 'Ver mi tabla de equivalencias'),
          el('div', { 'class': 'pista-texto' }, [
            el('p', { 'class': 'nota' }, 'Solo está en este navegador.'),
            tablaEquivalencias(tabla, null)
          ])
        ])
      ];
    },
    completo: function (ctx) {
      if (!TIPOS.destokenizar.tabla(ctx).length) return { ok: false, falta: 'completa antes el paso de tokenizar.' };
      if (vacio(ctx.datos.respuesta)) return { ok: false, falta: 'pega la respuesta de tu IA.' };
      if (!ctx.datos.resultado) return { ok: false, falta: 'pulsa «Destokenizar».' };
      return { ok: true };
    },
    resumen: function (ctx) {
      var r = ctx.datos.resultado;
      if (!r) return '';
      return 'Etiquetas restituidas: ' + r.restituidas + '. Inventadas por la IA: ' + r.inventadas.length + '. De la tabla que no aparecían: ' + r.faltan.length + '.';
    }
  };

  var TIPO_DESCONOCIDO = {
    manual: true,
    pintar: function (ctx) {
      return K().aviso('Este paso usa un tipo que el campus no conoce: «' + ctx.paso.tipo + '». Revisa contenido/curso.js.', 'importante');
    },
    completo: function (ctx) { return ctx.datos.hecho ? { ok: true } : { ok: false, falta: 'marca la casilla «Hecho».' }; }
  };

  function tipoDe(paso) { return TIPOS[paso.tipo] || TIPO_DESCONOCIDO; }

  /* ======================================================================
     Contexto de un paso
     ====================================================================== */
  function crearContexto(pid, practica, estado, indice, alCambiar) {
    var paso = practica.pasos[indice];
    var id = idPaso(paso, indice);
    estado.datos[id] = estado.datos[id] || {};
    var ctx = {
      pid: pid, practica: practica, paso: paso, indice: indice, id: id,
      estado: estado, datos: estado.datos[id],
      cambio: alCambiar || function () {},
      // Datos guardados de otro paso (por su id)
      datosDe: function (ref) { return estado.datos[ref] || {}; },
      // Texto de salida de otro paso (por su id)
      salida: function (ref) {
        var j = buscarIndice(practica, ref);
        if (j < 0) return '';
        var otro = crearContexto(pid, practica, estado, j);
        var t = tipoDe(otro.paso);
        return t.salida ? t.salida(otro) : '';
      }
    };
    return ctx;
  }

  function pasoCompleto(pid, practica, estado, i) {
    var ctx = crearContexto(pid, practica, estado, i);
    return tipoDe(ctx.paso).completo(ctx).ok;
  }

  /* ======================================================================
     Pantalla de un paso
     ====================================================================== */
  function cabeceraPractica(pid, practica, textoMiga) {
    var m = K().buscarModulo(practica.modulo);
    return K().migas([
      { texto: 'Inicio', href: '#/' },
      m ? { texto: 'Módulo ' + m.id, href: '#/modulo/' + enc(m.id) } : null,
      { texto: 'Práctica ' + pid, href: '#/practica/' + enc(pid) },
      { texto: textoMiga }
    ].filter(Boolean));
  }

  function avisoProvisional(practica) {
    if (!practica.provisional) return null;
    return K().aviso(practica.provisional === true
      ? '**Versión provisional.** El contenido de esta práctica es de prueba. El profesorado lo sustituirá por el definitivo.'
      : practica.provisional, 'importante');
  }

  var temporizadorGuardar = null;

  function pintarPaso(pid, practica, textoN) {
    var pasos = practica.pasos;
    var total = pasos.length;
    var estado = cargarEstado(pid);

    if (textoN === 'continuar' || textoN === undefined) {
      var destino = Math.min(Math.max(parseInt(estado.paso, 10) || 1, 1), total);
      window.location.replace('#/practica/' + enc(pid) + '/paso/' + destino);
      return [];
    }
    var n = parseInt(textoN, 10);
    if (!(n >= 1 && n <= total)) {
      window.location.replace('#/practica/' + enc(pid) + '/paso/1');
      return [];
    }

    var indice = n - 1;
    var paso = pasos[indice];
    var tipo = tipoDe(paso);
    estado.paso = n;
    estado.inicio = estado.inicio || new Date().toISOString();

    var botonSiguiente = el('button', { type: 'button', 'class': 'boton boton-principal boton-grande', 'aria-describedby': 'estado-paso' },
      n === total ? 'Terminar y ver el resumen →' : 'Siguiente →');
    var estadoPaso = el('p', { 'class': 'estado-paso', id: 'estado-paso', 'aria-live': 'polite' });

    function guardarYa() {
      clearTimeout(temporizadorGuardar);
      guardarEstado(pid, estado);
    }
    function actualizarNavegacion() {
      var r = tipo.completo(ctx);
      botonSiguiente.disabled = !r.ok;
      estadoPaso.className = 'estado-paso' + (r.ok ? ' estado-ok' : '');
      estadoPaso.textContent = r.ok ? '✓ Paso completado. Ya puedes seguir.' : 'Para seguir: ' + r.falta;
    }
    function cambio() {
      actualizarNavegacion();
      clearTimeout(temporizadorGuardar);
      temporizadorGuardar = setTimeout(function () { temporizadorGuardar = null; guardarEstado(pid, estado); }, 300);
    }

    var ctx = crearContexto(pid, practica, estado, indice, cambio);
    guardarYa();

    botonSiguiente.addEventListener('click', function () {
      if (!tipo.completo(ctx).ok) return;
      guardarYa();
      window.location.hash = n === total ? '#/practica/' + enc(pid) + '/resumen' : '#/practica/' + enc(pid) + '/paso/' + (n + 1);
    });

    // Contenido común del paso
    var cuerpo = [];
    cuerpo.push(el('section', { 'class': 'bloque bloque-instruccion' }, [
      el('h2', null, 'Qué tienes que hacer'),
      K().parrafos(paso.instruccion || 'Sigue las indicaciones de esta pantalla.')
    ]));

    // En «anonimizar» y «tokenizar», el campo «texto» es el material del ejercicio, no una lectura
    var textoEsLectura = paso.texto && paso.tipo !== 'anonimizar' && paso.tipo !== 'tokenizar';
    if (textoEsLectura || paso.lista || paso.ejemplo) {
      var lectura = [];
      if (paso.tituloTexto) lectura.push(el('h2', null, paso.tituloTexto));
      if (textoEsLectura) lectura.push(K().parrafos(unirTexto(paso.texto)));
      if (paso.lista) lectura.push(K().lista(paso.lista));
      if (paso.ejemplo) {
        lectura.push(el('figure', { 'class': 'ejemplo-temario' }, [
          el('figcaption', null, paso.tituloEjemplo || 'Ejemplo del temario'),
          el('blockquote', null, K().parrafos(unirTexto(paso.ejemplo)))
        ]));
      }
      cuerpo.push(el('section', { 'class': 'bloque' }, lectura));
    }

    if (paso.material && paso.material.length) {
      cuerpo.push(el('section', { 'class': 'bloque' }, [
        el('h2', null, 'Material'),
        el('ul', { 'class': 'lista-recursos' }, paso.material.map(K().itemRecurso))
      ]));
    }

    cuerpo.push(tipo.pintar(ctx));

    if (paso.textoCopiable && paso.tipo !== 'copiar') {
      cuerpo.push(el('section', { 'class': 'bloque' }, [
        el('h2', null, paso.tituloCopiable || 'Texto para copiar'),
        el('pre', { 'class': 'texto-copiable', tabindex: '0' }, unirTexto(paso.textoCopiable)),
        botonCopiar(function () { return unirTexto(paso.textoCopiable); }, 'Copiar'),
        el('p', { 'class': 'pegar' }, TEXTO_PEGAR)
      ]));
    }

    if (paso.queDeberiasVer) {
      cuerpo.push(el('section', { 'class': 'que-ver' }, [el('h2', null, 'Qué deberías ver si vas bien'), K().parrafos(paso.queDeberiasVer)]));
    }
    if (paso.pista) cuerpo.push(pista(paso.pista));

    // «Hecho» para los pasos que se completan a mano
    if (tipo.manual) {
      var idHecho = 'hecho-' + ctx.id;
      var hecho = el('input', { type: 'checkbox', id: idHecho });
      hecho.checked = !!ctx.datos.hecho;
      hecho.addEventListener('change', function () { ctx.datos.hecho = hecho.checked; cambio(); });
      cuerpo.push(el('p', { 'class': 'casilla-hecho' }, [hecho, el('label', { 'for': idHecho }, paso.etiquetaHecho || tipo.etiquetaHecho || 'Hecho: lo he leído')]));
    }

    // Navegación
    var anterior = n > 1
      ? el('a', { 'class': 'boton boton-secundario', href: '#/practica/' + enc(pid) + '/paso/' + (n - 1) }, '← Anterior')
      : el('a', { 'class': 'boton boton-secundario', href: '#/practica/' + enc(pid) }, '← Ficha de la práctica');
    var reiniciar = el('button', { type: 'button', 'class': 'boton-enlace' }, 'Empezar de nuevo');
    reiniciar.addEventListener('click', function () { empezarDeNuevo(pid); });
    var m = K().buscarModulo(practica.modulo);

    actualizarNavegacion();

    var pct = Math.round(n * 100 / total);
    return [
      cabeceraPractica(pid, practica, 'Paso ' + n),
      el('header', { 'class': 'cabecera-pagina cabecera-paso' }, [
        el('p', { 'class': 'antetitulo' }, 'Práctica ' + pid + ' · ' + practica.titulo),
        el('div', { 'class': 'progreso-paso' }, [
          el('p', { 'class': 'progreso-paso-texto' }, 'Paso ' + n + ' de ' + total),
          el('div', { 'class': 'progreso-barra', role: 'progressbar', 'aria-label': 'Avance de la práctica', 'aria-valuemin': '1', 'aria-valuemax': String(total), 'aria-valuenow': String(n), 'aria-valuetext': 'Paso ' + n + ' de ' + total },
            el('span', { style: 'width:' + pct + '%' }))
        ]),
        el('h1', { tabindex: '-1' }, paso.titulo || 'Paso ' + n)
      ]),
      avisoProvisional(practica),
      cuerpo,
      el('div', { 'class': 'nav-paso' }, [
        estadoPaso,
        el('div', { 'class': 'botonera' }, [anterior, botonSiguiente])
      ]),
      el('div', { 'class': 'acciones-secundarias' }, [
        m ? el('a', { href: '#/modulo/' + enc(m.id) }, 'Volver al módulo') : null,
        reiniciar
      ])
    ];
  }

  function empezarDeNuevo(pid) {
    if (!window.confirm('¿Seguro que quieres empezar de nuevo? Se borrará todo lo que has escrito en esta práctica.')) return;
    clearTimeout(temporizadorGuardar);
    temporizadorGuardar = null;
    K().Progreso.borrarPractica(pid);
    var destino = '#/practica/' + enc(pid) + '/paso/1';
    if (window.location.hash === destino) K().repintar();
    else window.location.hash = destino;
  }

  /* ======================================================================
     Resumen final
     ====================================================================== */
  function fechaLegible(d) {
    try {
      return d.toLocaleString('es-ES', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); }
  }

  function textoResumen(pid, practica, estado, nombre) {
    var C = window.CURSO;
    var m = K().buscarModulo(practica.modulo);
    var completos = 0;
    var partes = [];
    practica.pasos.forEach(function (paso, i) {
      var ctx = crearContexto(pid, practica, estado, i);
      var tipo = tipoDe(paso);
      if (tipo.completo(ctx).ok) completos++;
      if (!tipo.resumen || paso.enResumen === false) return;
      var t = tipo.resumen(ctx);
      if (vacio(t)) return;
      partes.push('— Paso ' + (i + 1) + ' · ' + (paso.titulo || '') + ' —\n' + t);
    });
    var cabecera = [
      'Práctica ' + pid + ' · ' + practica.titulo + (m ? ' (Módulo ' + m.id + ' · ' + m.titulo + ')' : ''),
      'Alumno/a: ' + (vacio(nombre) ? '(sin nombre)' : nombre.trim()),
      'Fecha: ' + fechaLegible(new Date()),
      'Pasos completados: ' + completos + ' de ' + practica.pasos.length
    ];
    return cabecera.join('\n') + '\n\n' + partes.join('\n\n') + '\n\n' + (C.titulo || '');
  }

  function correoValido(c) {
    return !!c && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) && !/@example\.(com|org|net)$/i.test(c);
  }

  // mailto con el cuerpo recortado para no pasar de ~1900 caracteres
  function enlaceCorreo(correo, asunto, cuerpo) {
    var base = 'mailto:' + correo + '?subject=' + encodeURIComponent(asunto) + '&body=';
    var MAX = 1900;
    var crlf = function (t) { return t.replace(/\r?\n/g, '\r\n'); };
    var completo = encodeURIComponent(crlf(cuerpo));
    if (base.length + completo.length <= MAX) return { href: base + completo, recortado: false };
    var nota = '\n\n[Resumen recortado. El texto completo se copia con el botón «Copiar resumen».]';
    var bajo = 0, alto = cuerpo.length;
    while (bajo < alto) {
      var medio = Math.ceil((bajo + alto) / 2);
      var prueba = encodeURIComponent(crlf(cuerpo.slice(0, medio) + nota));
      if (base.length + prueba.length <= MAX) bajo = medio; else alto = medio - 1;
    }
    return { href: base + encodeURIComponent(crlf(cuerpo.slice(0, bajo) + nota)), recortado: true };
  }

  function pintarResumen(pid, practica) {
    var C = window.CURSO;
    var estado = cargarEstado(pid);
    var total = practica.pasos.length;
    var faltan = [];
    for (var i = 0; i < total; i++) if (!pasoCompleto(pid, practica, estado, i)) faltan.push(i + 1);
    if (!faltan.length && !estado.terminada) {
      estado.terminada = true;
      estado.fin = new Date().toISOString();
    }
    if (typeof estado.nombre !== 'string') estado.nombre = nombreAlumno();
    guardarEstado(pid, estado);

    var correo = C.correoProfesorado;
    var hayCorreo = correoValido(correo);
    var asunto = function () { return 'Práctica ' + pid + ' · ' + practica.titulo + (vacio(estado.nombre) ? '' : ' · ' + estado.nombre.trim()); };

    var previa = el('pre', { 'class': 'texto-copiable resumen-previa', tabindex: '0' });
    var enviar = el('a', { 'class': 'boton boton-principal boton-grande' }, 'Enviar al profesor');
    var notaRecorte = el('p', { 'class': 'nota', 'aria-live': 'polite' });
    var estadoCopia = el('span', { 'class': 'copiado', 'aria-live': 'polite' });
    var copiar = el('button', { type: 'button', 'class': 'boton boton-secundario boton-grande' }, 'Copiar resumen');

    function actualizar() {
      var texto = textoResumen(pid, practica, estado, estado.nombre);
      previa.textContent = texto;
      if (hayCorreo) {
        var enlace = enlaceCorreo(correo, asunto(), texto);
        enviar.setAttribute('href', enlace.href);
        notaRecorte.textContent = enlace.recortado ? 'El resumen es largo: en el correo irá recortado. Para enviarlo entero, usa «Copiar resumen».' : '';
      }
    }
    copiar.addEventListener('click', function () {
      K().copiarTexto(previa.textContent).then(function (ok) {
        estadoCopia.textContent = ok ? 'Copiado' : 'No se ha podido copiar. Selecciona el texto y pulsa Ctrl+C.';
        setTimeout(function () { estadoCopia.textContent = ''; }, 3000);
      });
    });
    if (!hayCorreo) {
      enviar.setAttribute('aria-disabled', 'true');
      enviar.setAttribute('role', 'link');
      enviar.addEventListener('click', function (ev) { ev.preventDefault(); });
    }

    var nombre = campoTexto({
      id: 'nombre-alumno', etiqueta: 'Tu nombre y apellidos', valor: estado.nombre, lineas: 1,
      ayuda: 'Para que el profesorado sepa de quién es el resumen.',
      alCambiar: function (v) { estado.nombre = v.replace(/\n/g, ' '); guardarNombreAlumno(estado.nombre); guardarEstado(pid, estado); actualizar(); }
    });
    nombre.area.setAttribute('rows', '1');
    nombre.area.classList.add('area-una-linea');
    nombre.area.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') ev.preventDefault(); });

    actualizar();
    var m = K().buscarModulo(practica.modulo);

    return [
      cabeceraPractica(pid, practica, 'Resumen'),
      el('header', { 'class': 'cabecera-pagina' }, [
        el('p', { 'class': 'antetitulo' }, 'Práctica ' + pid + ' · ' + practica.titulo),
        el('h1', { tabindex: '-1' }, faltan.length ? 'Resumen (te faltan pasos)' : '¡Práctica terminada!')
      ]),
      faltan.length
        ? el('div', { 'class': 'aviso aviso-importante', role: 'note' }, el('div', null, [
            el('p', null, 'Te faltan estos pasos. Puedes enviar el resumen igualmente, pero irá incompleto:'),
            el('ul', { 'class': 'lista-enlaces' }, faltan.map(function (k) {
              return el('li', null, el('a', { href: '#/practica/' + enc(pid) + '/paso/' + k }, 'Paso ' + k + ': ' + (practica.pasos[k - 1].titulo || '')));
            }))
          ]))
        : K().aviso('Has completado los ' + total + ' pasos. Escribe tu nombre y envía el resumen al profesorado.', 'info'),
      el('section', { 'class': 'bloque' }, [nombre.nodo]),
      el('section', { 'class': 'bloque' }, [
        el('h2', null, 'Tu resumen'),
        previa,
        el('div', { 'class': 'botonera' }, [enviar, copiar, estadoCopia]),
        notaRecorte,
        hayCorreo
          ? el('p', { 'class': 'nota' }, ['Si al pulsar «Enviar al profesor» no se abre tu programa de correo, pulsa «Copiar resumen» y pégalo en un correo nuevo para: ', el('strong', null, correo)])
          : K().aviso('El profesorado todavía no ha puesto su correo en el campus. Pulsa «Copiar resumen» y entrégalo como te indiquen en clase.', 'importante')
      ]),
      el('div', { 'class': 'acciones-pagina' }, [
        el('a', { 'class': 'boton boton-secundario', href: '#/practica/' + enc(pid) + '/paso/' + total }, '← Volver al último paso'),
        m ? el('a', { 'class': 'boton boton-secundario', href: '#/modulo/' + enc(m.id) }, 'Volver al módulo') : null
      ]),
      el('div', { 'class': 'acciones-secundarias' }, [
        (function () {
          var b = el('button', { type: 'button', 'class': 'boton-enlace' }, 'Empezar de nuevo');
          b.addEventListener('click', function () { empezarDeNuevo(pid); });
          return b;
        })()
      ])
    ];
  }

  /* ======================================================================
     Entrada desde app.js
     ====================================================================== */
  function pintar(pid, practica, resto) {
    if (resto[0] === 'resumen') return pintarResumen(pid, practica);
    return pintarPaso(pid, practica, resto[1]);
  }

  // Guarda lo pendiente si se cierra la pestaña o se cambia de página
  // (el estado de la práctica es el mismo objeto que guarda Progreso)
  window.addEventListener('pagehide', function () {
    if (temporizadorGuardar) {
      clearTimeout(temporizadorGuardar);
      temporizadorGuardar = null;
      K().Progreso.guardar();
    }
  });

  window.Practicas = { pintar: pintar, avisoProvisional: avisoProvisional };
})();
