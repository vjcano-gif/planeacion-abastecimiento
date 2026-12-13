/* Planeación de Abastecimiento — idioma.
   La interfaz se escribe en español. En inglés, cada texto que llega a la página se busca en un diccionario
   (js/en.js) y se reemplaza. Los números se tratan aparte: la clave lleva «#» donde va cada número. */
(function (root) {
  'use strict';
  var lang = 'es';
  try { lang = localStorage.getItem('pa.lang') || ((navigator.language || 'es').toLowerCase().indexOf('en') === 0 ? 'en' : 'es'); } catch (e) { /* sin almacenamiento */ }
  if (lang !== 'en') lang = 'es';
  var NUM = /\d+(?:[.,]\d+)*/g, ATTRS = ['placeholder', 'title', 'aria-label'];
  var I = { lang: lang, dict: {}, faltan: {} };

  // Devuelve la traducción de un texto, o null si no hay
  function uno(txt, anotar) {
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(txt), cuerpo = m[2].replace(/\s+/g, ' ');
    if (!cuerpo || !/[a-záéíóúñ]/.test(cuerpo)) return null;
    var nums = cuerpo.match(NUM) || [], clave = cuerpo.replace(NUM, '#'), en = I.dict[clave];
    if (en === undefined) { if (anotar) I.faltan[clave] = 1; return null; }
    var k = 0;
    en = en.replace(/\{(\d+)\}/g, function (_, i) { return nums[+i - 1] !== undefined ? nums[+i - 1] : ''; }).replace(/#/g, function () { return nums[k] !== undefined ? nums[k++] : '#'; });
    return m[1] + en + m[3];
  }
  /* Primero se busca el texto completo. Si no está y trae separadores « · » o « — » (un nombre de artículo
     seguido de etiquetas, por ejemplo), se traduce cada tramo por separado y los que no se conocen quedan igual. */
  var SEP = /( · | — )/;
  I.t = function (txt) {
    if (!SEP.test(txt)) return uno(txt, true);
    var r = uno(txt, false); if (r != null) return r;
    var p = txt.split(SEP), hubo = false;
    for (var i = 0; i < p.length; i += 2) { var x = uno(p[i], true); if (x != null) { p[i] = x; hubo = true; } }
    return hubo ? p.join('') : null;
  };
  function nodo(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE') return;
      var t = I.t(n.nodeValue); if (t != null && t !== n.nodeValue) n.nodeValue = t;
    } else if (n.nodeType === 1) {
      if (n.nodeName === 'SCRIPT' || n.nodeName === 'STYLE') return;
      if (n.hasAttribute && n.hasAttribute('data-noi18n')) return;
      for (var a = 0; a < ATTRS.length; a++) { var v = n.getAttribute(ATTRS[a]); if (v) { var tv = I.t(v); if (tv != null && tv !== v) n.setAttribute(ATTRS[a], tv); } }
      for (var c = n.firstChild; c; c = c.nextSibling) nodo(c);
    }
  }
  I.aplicar = function (raiz) { if (I.lang === 'en') nodo(raiz || document.body); };
  I.iniciar = function () {
    if (I.lang !== 'en') return;
    document.documentElement.lang = 'en';
    if (I.dict[document.title]) document.title = I.dict[document.title];
    nodo(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') nodo(m.target);
        else if (m.type === 'attributes') { var v = m.target.getAttribute(m.attributeName); if (v) { var tv = I.t(v); if (tv != null && tv !== v) m.target.setAttribute(m.attributeName, tv); } }
        else for (var i = 0; i < m.addedNodes.length; i++) nodo(m.addedNodes[i]);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  };
  root.I18N = I;
})(window);
