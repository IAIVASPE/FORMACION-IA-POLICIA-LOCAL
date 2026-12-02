/*
 * pie.js — Pie de página común (pantalla de acceso, campus y legal.html).
 * Los textos salen de contenido/curso.js: «pie» y «legal» (titular y año).
 */
(function (global) {
  'use strict';

  function crear(etiqueta, clase, texto) {
    var n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto) n.textContent = texto;
    return n;
  }

  function pintarPie(nodo, C) {
    C = C || {};
    var legal = C.legal || {};
    var anio = legal.anio || String(new Date().getFullYear());
    nodo.textContent = '';

    var derechos = ['© ' + anio, legal.titular].filter(Boolean).join(' ') + ' · Todos los derechos reservados.';
    nodo.appendChild(crear('p', 'pie-derechos', derechos));
    if (C.pie) nodo.appendChild(crear('p', 'pie-uso', C.pie));

    var enlaces = crear('p', 'pie-enlaces');
    [['Aviso legal', 'legal.html#aviso-legal'], ['Política de privacidad', 'legal.html#privacidad']].forEach(function (e, i) {
      if (i) enlaces.appendChild(document.createTextNode(' · '));
      var a = crear('a', null, e[0]);
      a.href = e[1];
      enlaces.appendChild(a);
    });
    nodo.appendChild(enlaces);
  }

  global.pintarPie = pintarPie;
})(window);
