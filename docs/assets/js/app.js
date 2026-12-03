/*
 * app.js — Navegación, pantallas y progreso del campus.
 *
 * Aplicación de una sola página con navegación por #hash:
 *   #/                 portada
 *   #/modulo/1         página de un módulo
 *   #/practica/01      ficha (o inicio) de una práctica
 *
 * Todo el contenido sale de contenido/curso.js (window.CURSO).
 * No hay que tocar este archivo para cambiar textos.
 */
(function () {
  'use strict';

  var C = window.CURSO;
  var main, campus, pantallaAcceso;
  var primeraPintura = true;

  /* ======================================================================
     Utilidades para crear HTML de forma segura (sin innerHTML)
     ====================================================================== */
  function el(etiqueta, atributos, hijos) {
    var nodo = document.createElement(etiqueta);
    if (atributos) {
      Object.keys(atributos).forEach(function (k) {
        var v = atributos[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') nodo.className = v;
        else if (k.indexOf('on') === 0 && typeof v === 'function') nodo.addEventListener(k.slice(2), v);
        else nodo.setAttribute(k, v === true ? '' : String(v));
      });
    }
    anadir(nodo, hijos);
    return nodo;
  }

  function anadir(nodo, hijos) {
    if (hijos === null || hijos === undefined || hijos === false) return;
    if (!Array.isArray(hijos)) hijos = [hijos];
    hijos.forEach(function (h) {
      if (h === null || h === undefined || h === false) return;
      if (Array.isArray(h)) { anadir(nodo, h); return; }
      nodo.appendChild(typeof h === 'string' || typeof h === 'number' ? document.createTextNode(String(h)) : h);
    });
  }

  // Texto con **negrita** → nodos
  function enLinea(texto) {
    return String(texto).split(/\*\*(.+?)\*\*/g).map(function (parte, i) {
      return i % 2 ? el('strong', null, parte) : parte;
    });
  }

  // Texto con párrafos separados por una línea en blanco → <p>
  function parrafos(texto, clase) {
    if (!texto) return null;
    var lista = Array.isArray(texto) ? texto : String(texto).split(/\n\s*\n/);
    return lista.map(function (t) { return el('p', clase ? { 'class': clase } : null, enLinea(t.trim())); });
  }

  function lista(elementos, clase, ordenada) {
    return el(ordenada ? 'ol' : 'ul', clase ? { 'class': clase } : null,
      (elementos || []).map(function (t) { return el('li', null, enLinea(t)); }));
  }

  function seccion(titulo, contenido, clase) {
    return el('section', { 'class': 'bloque' + (clase ? ' ' + clase : '') }, [el('h2', null, titulo), contenido]);
  }

  function aviso(texto, tipo) {
    var titulo = tipo === 'importante' ? 'Importante' : 'Información';
    return el('div', { 'class': 'aviso aviso-' + (tipo || 'info'), role: 'note' }, [
      el('span', { 'class': 'solo-lector' }, titulo + ': '),
      el('div', null, parrafos(texto))
    ]);
  }

  function soloLector(texto) {
    return el('span', { 'class': 'solo-lector' }, texto);
  }

  /* ======================================================================
     Progreso (localStorage). Si falla, el campus sigue sin guardar.
     ====================================================================== */
  var Progreso = (function () {
    var CLAVE = 'campus-progreso-v1';
    var datos = null;

    function leer() {
      if (datos) return datos;
      try { datos = JSON.parse(window.localStorage.getItem(CLAVE)) || {}; } catch (e) { datos = {}; }
      if (typeof datos !== 'object') datos = {};
      datos.modulos = datos.modulos || {};
      datos.practicas = datos.practicas || {};
      return datos;
    }

    function guardar() {
      try { window.localStorage.setItem(CLAVE, JSON.stringify(leer())); } catch (e) { /* sin guardar */ }
    }

    return {
      guardar: guardar,
      moduloLeido: function (id) { return !!leer().modulos[id]; },
      marcarModulo: function (id, valor) { leer().modulos[id] = !!valor; guardar(); },
      practica: function (id) { return leer().practicas[id] || null; },
      guardarPractica: function (id, estado) { leer().practicas[id] = estado; guardar(); },
      borrarPractica: function (id) { delete leer().practicas[id]; guardar(); },
      practicaTerminada: function (id) { var p = leer().practicas[id]; return !!(p && p.terminada); }
    };
  })();

  /* ======================================================================
     Copiar al portapapeles (con respaldo para navegadores antiguos)
     ====================================================================== */
  function copiarTexto(texto) {
    return new Promise(function (resolver) {
      function respaldo() {
        var area = document.createElement('textarea');
        area.value = texto;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '0';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(area);
        resolver(ok);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(function () { resolver(true); }, respaldo);
      } else {
        respaldo();
      }
    });
  }

  /* Copia pasando antes por el detector de datos personales (practicas.js).
     Si encuentra algo, pide confirmar que es ficticio en «zona». */
  function copiarConComprobacion(texto, zona, estado) {
    var permiso = window.DetectorDatos ? window.DetectorDatos.confirmar(texto, zona) : Promise.resolve(true);
    return permiso.then(function (seguir) {
      if (!seguir) {
        if (estado) estado.textContent = 'No se ha copiado. Cambia los datos y vuelve a intentarlo.';
        return false;
      }
      return copiarTexto(texto).then(function (ok) {
        if (estado) {
          estado.textContent = ok ? 'Copiado' : 'No se ha podido copiar. Selecciona el texto y pulsa Ctrl+C.';
          setTimeout(function () { estado.textContent = ''; }, 3000);
        }
        return ok;
      });
    });
  }

  // Bloque de texto con botón «Copiar» (con detector de datos)
  function bloqueCopiable(texto, opciones) {
    opciones = opciones || {};
    var estado = el('span', { 'class': 'copiado', 'aria-live': 'polite' });
    var zona = el('div', { 'class': 'zona-detector' });
    var boton = el('button', {
      type: 'button',
      'class': 'boton boton-principal',
      onclick: function () { copiarConComprobacion(texto, zona, estado); }
    }, [opciones.textoBoton || 'Copiar', opciones.etiqueta ? soloLector(' ' + opciones.etiqueta) : null]);
    return el('div', { 'class': 'copiable' }, [
      el('pre', { 'class': 'texto-copiable', tabindex: '0' }, texto),
      el('div', { 'class': 'copiable-acciones' }, [boton, estado]),
      zona
    ]);
  }

  /* ======================================================================
     Ayudas sobre el contenido
     ====================================================================== */
  function buscarModulo(id) {
    for (var i = 0; i < C.modulos.length; i++) if (String(C.modulos[i].id) === String(id)) return C.modulos[i];
    return null;
  }

  function practicaGuiada(p) {
    return !!(p && Array.isArray(p.pasos) && p.pasos.length > 0);
  }

  // Un módulo con «temario» o «practicas» tiene los dos apartados; si no (Módulo 0), es una página de lectura
  function tieneApartados(m) {
    return !!(m.temario || m.practicas);
  }

  var ICONOS = { pdf: 1, txt: 1, csv: 1, enlace: 1, docx: 1, pptx: 1 };
  // Tipos que el navegador sabe mostrar: llevan «Abrir». El resto (Word, PowerPoint, CSV) solo «Descargar».
  var SE_ABREN = { pdf: 1, txt: 1, enlace: 1, html: 1 };

  // Nombre de cada formato en los botones y en la línea de detalles
  var NOMBRE_FORMATO = { docx: 'Word', pptx: 'PowerPoint', pdf: 'PDF', txt: 'Texto', csv: 'CSV' };

  // Un mismo documento en varios formatos (por ejemplo, Word y .txt): una fila con un botón por formato
  function itemVariosFormatos(r) {
    var formatos = r.formatos;
    var tipo0 = String(formatos[0].tipo || 'doc').toLowerCase();
    var icono = el('img', {
      src: 'assets/img/recurso-' + (ICONOS[tipo0] ? tipo0 : 'doc') + '.svg',
      alt: '', 'class': 'recurso-icono', width: '40', height: '48'
    });
    var meta = formatos.map(function (f) {
      var t = String(f.tipo || '').toLowerCase();
      return (NOMBRE_FORMATO[t] || t.toUpperCase()) + (f.tamano ? ' · ' + f.tamano : '');
    }).join('   |   ');
    var info = el('div', { 'class': 'recurso-info' }, [
      el('span', { 'class': 'recurso-titulo' }, r.titulo),
      r.descripcion ? el('span', { 'class': 'recurso-desc' }, r.descripcion) : null,
      el('span', { 'class': 'recurso-meta' }, meta)
    ]);
    var acciones = formatos.filter(function (f) { return f.archivo && !f.pendiente; }).map(function (f) {
      var t = String(f.tipo || '').toLowerCase();
      var nombre = NOMBRE_FORMATO[t] || t.toUpperCase();
      return el('a', { 'class': 'boton boton-secundario', href: f.archivo, download: '' },
        ['Descargar ' + (t === 'txt' ? 'texto' : nombre), soloLector(' · ' + r.titulo + (t === 'txt' ? ' (archivo .txt)' : ''))]);
    });
    if (!acciones.length) {
      return el('li', { 'class': 'recurso recurso-pendiente' }, [icono, info, el('span', { 'class': 'etiqueta' }, 'Próximamente')]);
    }
    return el('li', { 'class': 'recurso' }, [icono, info, el('div', { 'class': 'recurso-acciones' }, acciones)]);
  }

  function itemRecurso(r) {
    if (r.formatos && r.formatos.length) return itemVariosFormatos(r);
    var tipo = String(r.tipo || 'doc').toLowerCase();
    var icono = el('img', {
      src: 'assets/img/recurso-' + (ICONOS[tipo] ? tipo : 'doc') + '.svg',
      alt: '', 'class': 'recurso-icono', width: '40', height: '48'
    });
    var meta = tipo === 'enlace' ? 'Página web' : tipo.toUpperCase() + (r.tamano ? ' · ' + r.tamano : '');
    var info = el('div', { 'class': 'recurso-info' }, [
      el('span', { 'class': 'recurso-titulo' }, r.titulo),
      r.descripcion ? el('span', { 'class': 'recurso-desc' }, r.descripcion) : null,
      el('span', { 'class': 'recurso-meta' }, meta)
    ]);
    if (r.pendiente || !r.archivo) {
      return el('li', { 'class': 'recurso recurso-pendiente' }, [icono, info, el('span', { 'class': 'etiqueta' }, 'Próximamente')]);
    }
    var acciones = [];
    if (SE_ABREN[tipo]) {
      acciones.push(el('a', { 'class': 'boton boton-secundario', href: r.archivo, target: '_blank', rel: 'noopener' },
        ['Abrir', soloLector(' ' + r.titulo + ' (se abre en otra pestaña)')]));
    }
    if (tipo !== 'enlace') {
      acciones.push(el('a', { 'class': 'boton boton-secundario', href: r.archivo, download: '' },
        ['Descargar', soloLector(' ' + r.titulo)]));
    }
    return el('li', { 'class': 'recurso' }, [icono, info, el('div', { 'class': 'recurso-acciones' }, acciones)]);
  }

  function listaEnlaces(enlaces) {
    return el('ul', { 'class': 'lista-enlaces' }, enlaces.map(function (e) {
      return el('li', null, el('a', { href: e.url, target: '_blank', rel: 'noopener' },
        [e.texto, soloLector(' (se abre en otra pestaña)')]));
    }));
  }

  function migas(elementos) {
    return el('nav', { 'class': 'migas', 'aria-label': 'Estás aquí' }, el('ol', null, elementos.map(function (m, i) {
      var ultimo = i === elementos.length - 1;
      return el('li', null, ultimo || !m.href ? el('span', { 'aria-current': ultimo ? 'page' : null }, m.texto) : el('a', { href: m.href }, m.texto));
    })));
  }

  function textoPracticas(n) {
    return n === 0 ? 'Sin prácticas' : n === 1 ? '1 práctica' : n + ' prácticas';
  }

  /* ======================================================================
     Pantallas
     ====================================================================== */
  function resumenModulo(m) {
    if (!tieneApartados(m)) return 'Para empezar';
    return 'Temario · ' + textoPracticas((m.practicas || []).length);
  }

  function pintarPortada() {
    document.title = C.titulo;
    var rejilla = el('ul', { 'class': 'rejilla-modulos' }, C.modulos.map(function (m) {
      var leido = Progreso.moduloLeido(m.id);
      return el('li', null, el('a', { 'class': 'tarjeta-modulo', href: '#/modulo/' + encodeURIComponent(m.id) }, [
        el('span', { 'class': 'modulo-numero' }, 'Módulo ' + m.id),
        el('span', { 'class': 'modulo-titulo' }, m.titulo),
        el('span', { 'class': 'modulo-practicas' }, [
          resumenModulo(m),
          leido ? el('span', { 'class': 'etiqueta etiqueta-terminada etiqueta-leido' }, '✓ Leído') : null
        ])
      ]));
    }));
    var extras = C.otrosApartados || [];
    return [
      el('section', { 'class': 'portada' }, [
        el('h1', { tabindex: '-1' }, C.titulo),
        C.subtitulo ? el('p', { 'class': 'subtitulo' }, C.subtitulo) : null,
        parrafos(C.bienvenida, 'bienvenida')
      ]),
      C.avisoDatos ? aviso(C.avisoDatos, 'importante') : null,
      el('h2', { 'class': 'titulo-rejilla' }, 'Módulos del curso'),
      rejilla,
      extras.length ? el('h2', { 'class': 'titulo-rejilla' }, 'Más material') : null,
      extras.length ? el('ul', { 'class': 'rejilla-modulos rejilla-apartados' }, extras.map(function (a) {
        return el('li', null, el('a', { 'class': 'tarjeta-modulo tarjeta-apartado', href: '#/apartado/' + encodeURIComponent(a.id) }, [
          el('span', { 'class': 'modulo-numero' }, a.etiqueta || ''),
          el('span', { 'class': 'modulo-titulo' }, a.titulo),
          el('span', { 'class': 'modulo-practicas' }, resumenApartado(a))
        ]));
      })) : null
    ];
  }

  /* ---------- Otros apartados (Test Alumnos, Otros datos de interés…) ---------- */
  function buscarApartado(id) {
    var lista = C.otrosApartados || [];
    for (var i = 0; i < lista.length; i++) if (String(lista[i].id) === String(id)) return lista[i];
    return null;
  }

  function gruposConContenido(a) {
    return (a.grupos || []).filter(function (g) {
      return g && ((g.archivos || []).length || (g.enlaces || []).length || g.texto);
    });
  }

  // «11 test», «3 recursos» o «Próximamente»
  function resumenApartado(a) {
    var n = 0;
    gruposConContenido(a).forEach(function (g) { n += (g.archivos || []).length + (g.enlaces || []).length; });
    if (!n) return 'Próximamente';
    var unidad = a.unidad || 'recurso';
    var plural = n === 1 || !/[aeiouáéíóú]$/i.test(unidad) ? unidad : unidad + 's';
    return n + ' ' + plural;
  }

  function pintarOtroApartado(id) {
    var a = buscarApartado(id);
    if (!a) return pintarNoEncontrado();
    document.title = a.titulo + ' · ' + C.titulo;
    var grupos = gruposConContenido(a);
    var salida = [
      migas([{ texto: 'Inicio', href: '#/' }, { texto: a.titulo }]),
      el('header', { 'class': 'cabecera-pagina' }, [
        a.etiqueta ? el('p', { 'class': 'antetitulo' }, a.etiqueta) : null,
        el('h1', { tabindex: '-1' }, a.titulo),
        parrafos(a.resumen, 'entradilla')
      ])
    ];
    if (a.texto) salida.push(aviso(a.texto, 'info'));
    if (!grupos.length) {
      salida.push(aviso('Todavía no hay nada en este apartado. El profesorado irá añadiendo aquí información útil.', 'info'));
    }
    grupos.forEach(function (g) {
      salida.push(seccion(g.titulo || a.titulo, [
        parrafos(g.texto),
        (g.archivos || []).length ? el('ul', { 'class': 'lista-recursos' }, g.archivos.map(itemRecurso)) : null,
        (g.enlaces || []).length ? listaEnlaces(g.enlaces) : null
      ]));
    });
    if (grupos.some(function (g) { return (g.archivos || []).some(function (r) { return /^(docx|pptx)$/i.test(r.tipo || (r.formatos && r.formatos[0] && r.formatos[0].tipo) || ''); }); })) {
      salida.push(el('p', { 'class': 'nota' }, 'Si tu ordenador no tiene Word, descarga el texto (.txt) o abre el Word en el móvil.'));
    }
    salida.push(navegacionModulos('#/apartado/' + encodeURIComponent(a.id)));
    return salida;
  }

  function pintarSeccionPropia(s) {
    // Una sección que solo lleva un aviso se muestra sin caja alrededor
    if (s.aviso && !s.titulo && !s.texto && !s.lista && !s.pasos && !s.textoCopiable && !s.enlaces) {
      return aviso(s.aviso, 'importante');
    }
    var partes = [];
    if (s.titulo) partes.push(el('h2', null, s.titulo));
    if (s.texto) partes.push(parrafos(s.texto));
    if (s.enlaces && s.enlaces.length) partes.push(listaEnlaces(s.enlaces));
    if (s.lista && s.lista.length) partes.push(lista(s.lista));
    if (s.pasos && s.pasos.length) partes.push(lista(s.pasos, 'pasos-lista', true));
    if (s.textoCopiable) partes.push(bloqueCopiable(s.textoCopiable));
    if (s.queDeberiasVer) {
      partes.push(el('div', { 'class': 'que-ver' }, [el('h3', null, 'Qué deberías ver'), parrafos(s.queDeberiasVer)]));
    }
    if (s.aviso) partes.push(aviso(s.aviso, 'importante'));
    return el('section', { 'class': 'bloque' }, partes);
  }

  // Botón principal de una práctica: abre el HTML tal cual (pestaña nueva) o la práctica guiada del campus
  function botonPractica(pid, p, grande) {
    var clase = 'boton boton-principal' + (grande ? ' boton-grande' : '');
    if (p.abrir) {
      return el('a', { 'class': clase, href: p.abrir, target: '_blank', rel: 'noopener' },
        ['Abrir la práctica', soloLector(' ' + pid + ': ' + p.titulo + ' (se abre en otra pestaña)')]);
    }
    if (practicaGuiada(p)) {
      var terminada = Progreso.practicaTerminada(pid);
      var enCurso = !terminada && !!Progreso.practica(pid);
      return el('a', { 'class': clase, href: '#/practica/' + encodeURIComponent(pid) },
        [enCurso ? 'Continuar' : terminada ? 'Repasar' : 'Empezar', soloLector(' · Práctica ' + pid + ': ' + p.titulo)]);
    }
    return null;
  }

  function tarjetaPractica(pid) {
    var p = C.practicas[pid];
    if (!p) {
      return el('li', { 'class': 'tarjeta-practica' }, el('p', null, 'Práctica ' + pid + ': no está definida en contenido/curso.js.'));
    }
    var meta = [p.duracion, p.formato].filter(Boolean).join(' · ');
    var boton = botonPractica(pid, p, false);
    return el('li', { 'class': 'tarjeta-practica' }, [
      el('div', { 'class': 'practica-cabecera' }, [
        el('span', { 'class': 'practica-numero' }, 'Práctica ' + pid)
      ]),
      el('h3', null, p.titulo),
      meta ? el('p', { 'class': 'practica-meta' }, meta) : null,
      p.descripcion ? parrafos(p.descripcion, 'practica-desc') : null,
      boton ? el('div', { 'class': 'practica-acciones' }, [boton, p.abrir ? el('span', { 'class': 'nota' }, 'Se abre en una pestaña nueva.') : null]) : null,
      p.materiales && p.materiales.length
        ? el('div', { 'class': 'practica-materiales' }, [
            el('h4', null, p.materiales.length === 1 ? 'Archivo' : 'Archivos'),
            el('ul', { 'class': 'lista-recursos' }, p.materiales.map(itemRecurso))
          ])
        : null
    ]);
  }

  function botonLeido(m) {
    var boton = el('button', { type: 'button', 'class': 'boton boton-secundario' });
    function actualizar() {
      var leido = Progreso.moduloLeido(m.id);
      boton.textContent = leido ? '✓ Módulo leído (pulsa para desmarcar)' : 'Marcar el módulo como leído';
      boton.setAttribute('aria-pressed', leido ? 'true' : 'false');
    }
    boton.addEventListener('click', function () { Progreso.marcarModulo(m.id, !Progreso.moduloLeido(m.id)); actualizar(); });
    actualizar();
    return el('div', { 'class': 'bloque bloque-leido' }, boton);
  }

  // Orden de «anterior / siguiente»: los módulos y, detrás, los otros apartados
  function recorrido() {
    return C.modulos.map(function (m) {
      return { href: '#/modulo/' + encodeURIComponent(m.id), texto: 'Módulo ' + m.id };
    }).concat((C.otrosApartados || []).map(function (a) {
      return { href: '#/apartado/' + encodeURIComponent(a.id), texto: a.titulo };
    }));
  }

  function navegacionModulos(hrefActual) {
    var lista = recorrido(), i = -1;
    lista.forEach(function (x, k) { if (x.href === hrefActual) i = k; });
    var anterior = i > 0 ? lista[i - 1] : null;
    var siguiente = i >= 0 ? lista[i + 1] : null;
    return el('nav', { 'class': 'nav-modulos', 'aria-label': 'Anterior y siguiente' }, [
      anterior ? el('a', { 'class': 'boton boton-secundario', href: anterior.href }, '← ' + anterior.texto) : el('span'),
      el('a', { 'class': 'boton boton-secundario', href: '#/' }, 'Inicio'),
      siguiente ? el('a', { 'class': 'boton boton-secundario', href: siguiente.href }, siguiente.texto + ' →') : el('span')
    ]);
  }

  var APARTADOS = {
    temario: { titulo: 'Temario', desc: 'El tema y la presentación del módulo' },
    practicas: { titulo: 'Prácticas', desc: '' }
  };

  // Las dos opciones del módulo: «Temario» y «Prácticas»
  function opcionesModulo(m, activo) {
    var nPracticas = (m.practicas || []).length;
    return el('nav', { 'class': 'opciones-modulo' + (activo ? ' opciones-compactas' : ''), 'aria-label': 'Apartados del módulo' },
      ['temario', 'practicas'].map(function (clave) {
        var desc = clave === 'temario' ? APARTADOS.temario.desc : (nPracticas ? textoPracticas(nPracticas) : 'Sin prácticas en el campus');
        return el('a', {
          'class': 'opcion-modulo' + (activo === clave ? ' activa' : ''),
          href: '#/modulo/' + encodeURIComponent(m.id) + '/' + clave,
          'aria-current': activo === clave ? 'page' : null
        }, [
          el('img', { src: 'assets/img/apartado-' + clave + '.svg', alt: '', width: '44', height: '44', 'class': 'opcion-icono' }),
          el('span', { 'class': 'opcion-textos' }, [
            el('span', { 'class': 'opcion-titulo' }, APARTADOS[clave].titulo),
            el('span', { 'class': 'opcion-desc' }, desc)
          ])
        ]);
      }));
  }

  function pintarApartadoTemario(m) {
    var salida = [];
    if (m.objetivos && m.objetivos.length) salida.push(seccion('En este módulo aprenderás a', lista(m.objetivos)));
    var archivos = m.temario || [];
    salida.push(seccion('El tema y la presentación', archivos.length
      ? [
          el('ul', { 'class': 'lista-recursos' }, archivos.map(itemRecurso)),
          el('p', { 'class': 'nota' }, 'El tema está en Word y la presentación en PowerPoint. Si tu ordenador no tiene esos programas, ábrelos en el móvil o en otro equipo.')
        ]
      : el('p', null, 'El temario de este módulo estará disponible próximamente.')));
    if (m.ideasClave && m.ideasClave.length) salida.push(seccion('Ideas clave', lista(m.ideasClave, 'ideas-clave', true)));
    salida.push(botonLeido(m));
    return salida;
  }

  function pintarApartadoPracticas(m) {
    var ps = m.practicas || [];
    if (!ps.length) {
      return [aviso('Este módulo no tiene prácticas en el campus. Las prácticas de este módulo se hacen en clase con el profesorado.', 'info')];
    }
    return [
      C.avisoDatos ? aviso(C.avisoDatos, 'importante') : null,
      el('ul', { 'class': 'lista-practicas lista-practicas-ancha' }, ps.map(tarjetaPractica))
    ];
  }

  function pintarModulo(id, apartado) {
    var m = buscarModulo(id);
    if (!m) return pintarNoEncontrado();
    if (apartado && !APARTADOS[apartado]) return pintarNoEncontrado();
    var conApartados = tieneApartados(m);
    if (!conApartados) apartado = undefined;
    document.title = (apartado ? APARTADOS[apartado].titulo + ' · ' : '') + 'Módulo ' + m.id + ' · ' + m.titulo + ' · ' + C.titulo;

    var miga = [{ texto: 'Inicio', href: '#/' }, { texto: 'Módulo ' + m.id, href: apartado ? '#/modulo/' + encodeURIComponent(m.id) : null }];
    if (apartado) miga.push({ texto: APARTADOS[apartado].titulo });

    var salida = [
      migas(miga),
      el('header', { 'class': 'cabecera-pagina' }, [
        el('p', { 'class': 'antetitulo' }, 'Módulo ' + m.id + (apartado ? ' · ' + APARTADOS[apartado].titulo : '')),
        el('h1', { tabindex: '-1' }, m.titulo),
        parrafos(m.resumen, 'entradilla')
      ])
    ];

    if (!conApartados) {
      // Página de lectura (Módulo 0)
      if (m.objetivos && m.objetivos.length) salida.push(seccion('En este módulo aprenderás a', lista(m.objetivos)));
      (m.secciones || []).forEach(function (s) { salida.push(pintarSeccionPropia(s)); });
      if (m.ideasClave && m.ideasClave.length) salida.push(seccion('Ideas clave', lista(m.ideasClave, 'ideas-clave', true)));
      salida.push(botonLeido(m));
    } else {
      if (!apartado) salida.push(el('p', { 'class': 'elige-apartado' }, 'Elige un apartado:'));
      salida.push(opcionesModulo(m, apartado));
      (m.secciones || []).forEach(function (s) { if (!apartado) salida.push(pintarSeccionPropia(s)); });
      if (apartado === 'temario') salida = salida.concat(pintarApartadoTemario(m));
      if (apartado === 'practicas') salida = salida.concat(pintarApartadoPracticas(m));
    }

    salida.push(navegacionModulos('#/modulo/' + encodeURIComponent(m.id)));
    return salida;
  }

  function pintarFicha(pid, p) {
    var m = buscarModulo(p.modulo);
    var guiada = practicaGuiada(p);
    var meta = [];
    if (p.duracion) meta.push(el('li', null, [el('strong', null, 'Duración: '), p.duracion]));
    if (p.formato) meta.push(el('li', null, [el('strong', null, 'Formato: '), p.formato]));
    if (p.tecnica) meta.push(el('li', null, [el('strong', null, 'Técnica: '), p.tecnica]));

    var hrefPracticas = m ? '#/modulo/' + encodeURIComponent(m.id) + '/practicas' : null;
    var salida = [
      migas([
        { texto: 'Inicio', href: '#/' },
        m ? { texto: 'Módulo ' + m.id, href: '#/modulo/' + encodeURIComponent(m.id) } : null,
        m ? { texto: 'Prácticas', href: hrefPracticas } : null,
        { texto: 'Práctica ' + pid }
      ].filter(Boolean)),
      el('header', { 'class': 'cabecera-pagina' }, [
        el('p', { 'class': 'antetitulo' }, 'Práctica ' + pid + (m ? ' · Módulo ' + m.id : '')),
        el('h1', { tabindex: '-1' }, p.titulo),
        meta.length ? el('ul', { 'class': 'ficha-meta' }, meta) : null
      ])
    ];

    if (window.Practicas && p.provisional) salida.push(window.Practicas.avisoProvisional(p));
    if (guiada) salida.push(aviso('Esta práctica es **guiada**: el campus te lleva paso a paso. Al final podrás enviar un resumen al profesorado.', 'info'));
    if (p.descripcion) salida.push(seccion('De qué va', parrafos(p.descripcion)));
    if (p.abrir) {
      salida.push(el('div', { 'class': 'acciones-pagina' }, [botonPractica(pid, p, true), el('span', { 'class': 'nota' }, 'Se abre en una pestaña nueva.')]));
    }
    if (p.objetivo) salida.push(seccion('Objetivo', parrafos(p.objetivo)));
    if (p.enunciado) salida.push(seccion('El supuesto', parrafos(p.enunciado)));
    if (p.lista && p.lista.elementos) salida.push(seccion(p.lista.titulo || 'Lista', lista(p.lista.elementos, null, true)));
    if (p.queSeTePide && p.queSeTePide.length) salida.push(seccion('Qué se te pide', lista(p.queSeTePide)));
    if (p.fases && p.fases.length) {
      salida.push(seccion('Cómo se desarrolla', el('ol', { 'class': 'fases' }, p.fases.map(function (f) {
        return el('li', null, [el('h3', null, f.titulo), parrafos(f.texto)]);
      }))));
    }
    if (p.necesitas) salida.push(seccion('Qué necesitas', parrafos(p.necesitas)));
    if (p.materiales && p.materiales.length) salida.push(seccion('Material para descargar', el('ul', { 'class': 'lista-recursos' }, p.materiales.map(itemRecurso))));
    if (p.enlaces && p.enlaces.length) salida.push(seccion('Enlaces útiles', listaEnlaces(p.enlaces)));
    if (p.ideaFuerza) {
      salida.push(el('section', { 'class': 'bloque idea-fuerza' }, [el('h2', null, 'Idea fuerza'), parrafos(p.ideaFuerza)]));
    }
    if (C.avisoDatos) salida.push(aviso(C.avisoDatos, 'importante'));

    var acciones = [];
    if (guiada) {
      var base = '#/practica/' + encodeURIComponent(pid);
      var terminada = Progreso.practicaTerminada(pid);
      var enCurso = !!Progreso.practica(pid) && !terminada;
      if (terminada) {
        acciones.push(el('a', { 'class': 'boton boton-principal boton-grande', href: base + '/resumen' }, 'Ver mi resumen'));
        acciones.push(el('a', { 'class': 'boton boton-secundario', href: base + '/paso/1' }, 'Repasar desde el principio'));
      } else {
        acciones.push(el('a', { 'class': 'boton boton-principal boton-grande', href: base + '/paso/' + (enCurso ? 'continuar' : '1') },
          enCurso ? 'Continuar la práctica' : 'Empezar la práctica'));
      }
    }
    if (m) acciones.push(el('a', { 'class': 'boton boton-secundario', href: hrefPracticas }, '← Volver a las prácticas'));
    salida.push(el('div', { 'class': 'acciones-pagina' }, acciones));
    return salida;
  }

  function pintarPractica(pid, resto) {
    var p = C.practicas[pid];
    if (!p) return pintarNoEncontrado();
    document.title = 'Práctica ' + pid + ' · ' + p.titulo + ' · ' + C.titulo;
    // Los pasos guiados y el resumen los pinta practicas.js
    if ((resto[0] === 'paso' || resto[0] === 'resumen') && practicaGuiada(p) && window.Practicas) {
      return window.Practicas.pintar(pid, p, resto);
    }
    return pintarFicha(pid, p);
  }

  function pintarNoEncontrado() {
    document.title = 'Página no encontrada · ' + C.titulo;
    return [
      el('h1', { tabindex: '-1' }, 'No encontramos esta página'),
      el('p', null, 'Puede que el enlace esté mal escrito o que la página ya no exista.'),
      el('p', null, el('a', { 'class': 'boton boton-principal', href: '#/' }, 'Ir al inicio'))
    ];
  }

  /* ======================================================================
     Router
     ====================================================================== */
  function ruta() {
    var h = (window.location.hash || '').replace(/^#\/?/, '');
    return h.split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
  }

  function pintar() {
    var r = ruta();
    var contenido;
    try {
      if (!r.length) contenido = pintarPortada();
      else if (r[0] === 'modulo' && r[1] !== undefined) contenido = pintarModulo(r[1], r[2]);
      else if (r[0] === 'practica' && r[1] !== undefined) contenido = pintarPractica(r[1], r.slice(2));
      else if (r[0] === 'apartado' && r[1] !== undefined && r.length === 2) contenido = pintarOtroApartado(r[1]);
      else contenido = pintarNoEncontrado();
    } catch (e) {
      if (window.console) console.error(e);
      contenido = [
        el('h1', { tabindex: '-1' }, 'Algo ha fallado al mostrar esta página'),
        el('p', null, 'Vuelve al inicio e inténtalo de nuevo. Si se repite, avisa al profesorado.'),
        el('p', null, el('a', { 'class': 'boton boton-principal', href: '#/' }, 'Ir al inicio'))
      ];
    }
    main.textContent = '';
    anadir(main, contenido);
    window.scrollTo(0, 0);
    if (!primeraPintura) {
      var h1 = main.querySelector('h1');
      if (h1) h1.focus();
    }
    primeraPintura = false;
  }

  /* ======================================================================
     Arranque
     ====================================================================== */
  function rellenarTextosFijos() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-titulo-campus]'), function (n) { n.textContent = C.titulo; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-subtitulo-campus]'), function (n) { n.textContent = C.subtitulo || ''; });
    // Pie: derechos, uso permitido y enlaces a aviso legal y privacidad (pie.js)
    Array.prototype.forEach.call(document.querySelectorAll('[data-pie]'), function (n) {
      if (window.pintarPie) window.pintarPie(n, C);
      else n.textContent = C.pie || '';
    });
    document.title = C.titulo;
  }

  function mostrarAcceso() {
    campus.hidden = true;
    pantallaAcceso.hidden = false;
    window.Acceso.montarFormulario({ hashEsperado: C.hashContrasena, alEntrar: entrar });
    var campo = document.getElementById('campo-clave');
    if (campo) campo.focus();
  }

  function entrar() {
    pantallaAcceso.hidden = true;
    campus.hidden = false;
    primeraPintura = true;
    pintar();
  }

  function mostrarErrorContenido() {
    var caja = document.getElementById('error-contenido');
    if (caja) caja.hidden = false;
  }

  function iniciar() {
    main = document.getElementById('principal');
    campus = document.getElementById('campus');
    pantallaAcceso = document.getElementById('pantalla-acceso');

    if (!C || !Array.isArray(C.modulos) || !C.practicas) { mostrarErrorContenido(); return; }
    rellenarTextosFijos();

    document.getElementById('boton-salir').addEventListener('click', function () {
      window.Acceso.cerrarSesion();
      mostrarAcceso();
    });

    // El enlace «Saltar al contenido» no puede usar #principal (rompería la navegación)
    var saltar = document.querySelector('.saltar');
    if (saltar) saltar.addEventListener('click', function (ev) {
      ev.preventDefault();
      var destino = campus.hidden ? document.getElementById('campo-clave') : main;
      if (destino) destino.focus();
    });

    window.addEventListener('hashchange', function () { if (!campus.hidden) pintar(); });

    if (window.Acceso.sesionValida(C.hashContrasena)) entrar();
    else mostrarAcceso();
  }

  // Herramientas compartidas con practicas.js
  window.Campus = {
    el: el, anadir: anadir, enLinea: enLinea, parrafos: parrafos, lista: lista, aviso: aviso,
    seccion: seccion, migas: migas, bloqueCopiable: bloqueCopiable, copiarTexto: copiarTexto,
    copiarConComprobacion: copiarConComprobacion,
    itemRecurso: itemRecurso, Progreso: Progreso, buscarModulo: buscarModulo, repintar: function () { pintar(); }
  };

  iniciar();
})();
