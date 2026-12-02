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

  // Progreso de un módulo: «leído» + prácticas guiadas terminadas
  function porcentajeModulo(m) {
    var guiadas = (m.practicas || []).filter(function (id) { return practicaGuiada(C.practicas[id]); });
    var total = 1 + guiadas.length;
    var hechas = (Progreso.moduloLeido(m.id) ? 1 : 0) +
      guiadas.filter(function (id) { return Progreso.practicaTerminada(id); }).length;
    return Math.round(hechas * 100 / total);
  }

  function barraProgreso(pct) {
    return el('div', { 'class': 'progreso' }, [
      el('div', { 'class': 'progreso-barra', 'aria-hidden': 'true' }, el('span', { style: 'width:' + pct + '%' })),
      el('span', { 'class': 'progreso-texto' }, pct + ' % completado')
    ]);
  }

  var ICONOS = { pdf: 1, txt: 1, csv: 1, enlace: 1 };

  function itemRecurso(r) {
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
    // Los CSV no se ven en el navegador (se descargan), así que solo llevan «Descargar»
    var acciones = [];
    if (tipo !== 'csv') {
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
  function pintarPortada() {
    document.title = C.titulo;
    var rejilla = el('ul', { 'class': 'rejilla-modulos' }, C.modulos.map(function (m) {
      return el('li', null, el('a', { 'class': 'tarjeta-modulo', href: '#/modulo/' + encodeURIComponent(m.id) }, [
        el('span', { 'class': 'modulo-numero' }, 'Módulo ' + m.id),
        el('span', { 'class': 'modulo-titulo' }, m.titulo),
        el('span', { 'class': 'modulo-practicas' }, textoPracticas((m.practicas || []).length)),
        barraProgreso(porcentajeModulo(m))
      ]));
    }));
    return [
      el('section', { 'class': 'portada' }, [
        el('h1', { tabindex: '-1' }, C.titulo),
        C.subtitulo ? el('p', { 'class': 'subtitulo' }, C.subtitulo) : null,
        parrafos(C.bienvenida, 'bienvenida')
      ]),
      C.avisoDatos ? aviso(C.avisoDatos, 'importante') : null,
      el('h2', { 'class': 'titulo-rejilla' }, 'Módulos del curso'),
      rejilla
    ];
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

  function tarjetaPractica(pid) {
    var p = C.practicas[pid];
    if (!p) {
      return el('li', { 'class': 'tarjeta-practica' }, el('p', null, 'Práctica ' + pid + ': no está definida en contenido/curso.js.'));
    }
    var guiada = practicaGuiada(p);
    var terminada = guiada && Progreso.practicaTerminada(pid);
    var enCurso = guiada && !terminada && !!Progreso.practica(pid);
    var estado = !guiada ? 'Ficha' : terminada ? 'Terminada' : enCurso ? 'En curso' : 'Guiada';
    var meta = [p.duracion, p.formato].filter(Boolean).join(' · ');
    return el('li', { 'class': 'tarjeta-practica' }, [
      el('div', { 'class': 'practica-cabecera' }, [
        el('span', { 'class': 'practica-numero' }, 'Práctica ' + pid),
        el('span', { 'class': 'etiqueta etiqueta-' + estado.toLowerCase().replace(/\s+/g, '-') }, estado)
      ]),
      el('h3', null, p.titulo),
      meta ? el('p', { 'class': 'practica-meta' }, meta) : null,
      el('a', { 'class': 'boton boton-principal', href: '#/practica/' + encodeURIComponent(pid) },
        [guiada ? (enCurso ? 'Continuar' : terminada ? 'Repasar' : 'Empezar') : 'Ver ficha', soloLector(' · Práctica ' + pid + ': ' + p.titulo)])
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

  function navegacionModulos(indice) {
    var anterior = C.modulos[indice - 1];
    var siguiente = C.modulos[indice + 1];
    return el('nav', { 'class': 'nav-modulos', 'aria-label': 'Otros módulos' }, [
      anterior ? el('a', { 'class': 'boton boton-secundario', href: '#/modulo/' + encodeURIComponent(anterior.id) }, '← Módulo ' + anterior.id) : el('span'),
      el('a', { 'class': 'boton boton-secundario', href: '#/' }, 'Inicio'),
      siguiente ? el('a', { 'class': 'boton boton-secundario', href: '#/modulo/' + encodeURIComponent(siguiente.id) }, 'Módulo ' + siguiente.id + ' →') : el('span')
    ]);
  }

  function pintarModulo(id) {
    var m = buscarModulo(id);
    if (!m) return pintarNoEncontrado();
    document.title = 'Módulo ' + m.id + ' · ' + m.titulo + ' · ' + C.titulo;

    var salida = [
      migas([{ texto: 'Inicio', href: '#/' }, { texto: 'Módulo ' + m.id }]),
      el('header', { 'class': 'cabecera-pagina' }, [
        el('p', { 'class': 'antetitulo' }, 'Módulo ' + m.id),
        el('h1', { tabindex: '-1' }, m.titulo),
        parrafos(m.resumen, 'entradilla')
      ])
    ];

    if (m.objetivos && m.objetivos.length) salida.push(seccion('En este módulo aprenderás a', lista(m.objetivos)));
    (m.secciones || []).forEach(function (s) { salida.push(pintarSeccionPropia(s)); });
    if (m.ideasClave && m.ideasClave.length) salida.push(seccion('Ideas clave', lista(m.ideasClave, 'ideas-clave', true)));

    // Material: el del módulo + el de sus prácticas (sin repetir)
    var materialPracticas = [];
    var vistos = {};
    (m.practicas || []).forEach(function (pid) {
      var p = C.practicas[pid];
      (p && p.materiales || []).forEach(function (r) {
        var clave = r.archivo || r.titulo;
        if (!vistos[clave]) { vistos[clave] = true; materialPracticas.push(r); }
      });
    });
    var material = [];
    if (m.recursos && m.recursos.length) material.push(el('ul', { 'class': 'lista-recursos' }, m.recursos.map(itemRecurso)));
    if (materialPracticas.length) {
      material.push(el('h3', null, 'Material de las prácticas'));
      material.push(el('ul', { 'class': 'lista-recursos' }, materialPracticas.map(itemRecurso)));
    }
    if (material.length) salida.push(seccion('Material para descargar', material));

    if (m.practicas && m.practicas.length) {
      salida.push(seccion('Prácticas', el('ul', { 'class': 'lista-practicas' }, m.practicas.map(tarjetaPractica))));
    }

    salida.push(botonLeido(m));
    salida.push(navegacionModulos(C.modulos.indexOf(m)));
    return salida;
  }

  function pintarFicha(pid, p) {
    var m = buscarModulo(p.modulo);
    var guiada = practicaGuiada(p);
    var meta = [];
    if (p.duracion) meta.push(el('li', null, [el('strong', null, 'Duración: '), p.duracion]));
    if (p.formato) meta.push(el('li', null, [el('strong', null, 'Formato: '), p.formato]));
    if (p.tecnica) meta.push(el('li', null, [el('strong', null, 'Técnica: '), p.tecnica]));

    var salida = [
      migas([
        { texto: 'Inicio', href: '#/' },
        m ? { texto: 'Módulo ' + m.id, href: '#/modulo/' + encodeURIComponent(m.id) } : null,
        { texto: 'Práctica ' + pid }
      ].filter(Boolean)),
      el('header', { 'class': 'cabecera-pagina' }, [
        el('p', { 'class': 'antetitulo' }, 'Práctica ' + pid + (m ? ' · Módulo ' + m.id : '')),
        el('h1', { tabindex: '-1' }, p.titulo),
        meta.length ? el('ul', { 'class': 'ficha-meta' }, meta) : null
      ])
    ];

    if (window.Practicas && p.provisional) salida.push(window.Practicas.avisoProvisional(p));
    if (!guiada) salida.push(aviso('La **versión guiada** de esta práctica llegará pronto. De momento, aquí tienes la ficha.', 'info'));
    else salida.push(aviso('Esta práctica es **guiada**: el campus te lleva paso a paso. Al final podrás enviar un resumen al profesorado.', 'info'));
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
    if (m) acciones.push(el('a', { 'class': 'boton boton-secundario', href: '#/modulo/' + encodeURIComponent(m.id) }, '← Volver al módulo'));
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
      else if (r[0] === 'modulo' && r[1] !== undefined) contenido = pintarModulo(r[1]);
      else if (r[0] === 'practica' && r[1] !== undefined) contenido = pintarPractica(r[1], r.slice(2));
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
