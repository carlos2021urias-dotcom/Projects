// SurvRest: siete libros sobre una mesa, bajo una lámpara. Al elegir uno se abre
// y las páginas se voltean. Contenido: datos.js · dibujos: dibujos.js · estilos: estilos.css

var abierto = null, pos = 0, ocupado = false, filtro = "todos", busqueda = "";
var guardados = leer("sr-guardados"), aprendidos = leer("sr-aprendidos");

function $(id) { return document.getElementById(id); }
var caja = $("caja"), escena = $("escena"), mesaEl = $("estanteria"), lectura = $("lectura");
var buscadorEl = $("buscador"), filtrosEl = $("filtros");

var NIVELES = { "Esencial": "e", "Básico": "b", "Avanzado": "a" };
var FILTROS = [["todos", "Todas"], ["Esencial", "Esencial"], ["Básico", "Básico"], ["Avanzado", "Avanzado"],
               ["guardados", "Marcadas"], ["pendientes", "Por practicar"]];
var GIROS = [-4, 3, -2, 4, -3, 2, -5];   // leve giro de cada libro sobre la mesa

function leer(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
function escribir(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function limpiar(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function dos(n) { return (n < 10 ? "0" : "") + n; }
function movil() { return window.innerWidth < 820; }

// ---------- Modo día / noche ----------
var tema = null;
try { tema = localStorage.getItem("sr-tema"); } catch (e) {}
if (!tema) tema = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
function aplicarTema() {
  document.documentElement.setAttribute("data-theme", tema);
  $("tema").textContent = tema === "dark" ? "Modo día" : "Modo noche";
}
$("tema").onclick = function () {
  tema = tema === "dark" ? "light" : "dark";
  aplicarTema();
  try { localStorage.setItem("sr-tema", tema); } catch (e) {}
};
aplicarTema();

// ---------- Datos filtrados: una lista con todas las páginas del manual ----------
function pasa(s, f, k) {
  if (filtro === "guardados" && !guardados[k]) return false;
  if (filtro === "pendientes" && aprendidos[k]) return false;
  if (NIVELES[filtro] && f.l !== filtro) return false;
  if (!busqueda) return true;
  return (s.n + " " + f.t + " " + f.s.join(" ") + " " + (f.w || "")).toLowerCase().indexOf(busqueda) > -1;
}

function lista() {
  var l = [];
  SECCIONES.forEach(function (s, si) {
    s.it.forEach(function (f, fi) {
      var k = s.id + "-" + fi;
      if (pasa(s, f, k)) l.push({ s: s, si: si, f: f, k: k });
    });
  });
  return l;
}

// ---------- La mesa: 7 libros en círculo ----------
function centro(i) {
  var a = (-90 + 360 / 7 * (i + .5)) * Math.PI / 180;
  return { x: 640 + 520 * Math.cos(a), y: 500 + 250 * Math.sin(a) };
}

function cubierta(s, i, n) {
  return "<div class='cubierta' style='--c:" + s.color + "'><svg class='emb' viewBox='0 0 120 100' aria-hidden='true'>" + EMBLEMAS[s.id] + "</svg>" +
    "<div class='etq'><small>Libro " + dos(i + 1) + "</small><strong>" + limpiar(s.n) + "</strong>" +
    (n == null ? "" : "<em>" + n + (n === 1 ? " página" : " páginas") + "</em>") + "</div></div>";
}

function dibujarMesa(l) {
  var h = "";
  SECCIONES.forEach(function (s, i) {
    var n = l.filter(function (e) { return e.si === i; }).length, c = centro(i);
    h += "<button type='button' class='libro" + (i === abierto ? " fuera" : "") + "' data-libro='" + i + "'" + (n ? "" : " disabled") +
      " aria-label='Abrir el libro " + limpiar(s.n) + "' style='--x:" + c.x.toFixed(0) + "px;--y:" + c.y.toFixed(0) + "px;--r:" + GIROS[i] +
      "deg;z-index:" + Math.round(c.y) + "'>" + cubierta(s, i, n) + "</button>";
  });
  mesaEl.innerHTML = h;
  $("cuenta").textContent = l.length + (l.length === 1 ? " página encontrada" : " páginas encontradas");
}

// ---------- Páginas del libro abierto ----------
function etiqueta(tipo, on) {
  if (tipo === "g") return on ? "Página marcada" : "Marcar página";
  return on ? "Practicado" : "Lo practiqué";
}
function boton(tipo, k, on) {
  return "<button type='button' class='acc" + (on ? " on" : "") + "' data-a='" + tipo + "' data-k='" + k + "'>" + etiqueta(tipo, on) + "</button>";
}
function paso(f, j) {
  var dibujo = "";
  if (f.d && f.d[j] && DIBUJOS[f.d[j]]) {
    dibujo = "<figure><svg viewBox='0 0 120 90' aria-hidden='true'>" + DIBUJOS[f.d[j]] + "</svg><figcaption>fig. " + (j + 1) + "</figcaption></figure>";
  }
  return "<li class='paso'>" + dibujo + "<p><span class='n'>" + (j + 1) + ".</span>" + limpiar(f.s[j]) + "</p></li>";
}

function htmlDer(e) {
  var f = e.f;
  return "<div class='cab'><h3 class='tit" + (aprendidos[e.k] ? " practicada" : "") + "'>" + limpiar(f.t) + "</h3>" +
    "<span class='nivel " + NIVELES[f.l] + "'>" + f.l + "</span></div>" +
    "<ol>" + f.s.map(function (_, j) { return paso(f, j); }).join("") + "</ol>" +
    (f.w ? "<div class='aviso'>Ojo: " + limpiar(f.w) + "</div>" : "") +
    "<div class='acciones'>" + boton("g", e.k, guardados[e.k]) + boton("a", e.k, aprendidos[e.k]) + "</div>";
}

function htmlIzq(l, e) {
  var n = 0, ind = "";
  l.forEach(function (x, p) {
    if (x.si !== e.si) return;
    n++;
    ind += "<button type='button' class='ind" + (p === pos ? " actual" : "") + "' data-pos='" + p + "'>" + dos(n) + ". " + limpiar(x.f.t) + "</button>";
  });
  return "<svg class='emb2' viewBox='0 0 120 100' aria-hidden='true'>" + EMBLEMAS[e.s.id] + "</svg>" +
    "<p class='kick'>Libro " + dos(e.si + 1) + "</p><h2>" + limpiar(e.s.n) + "</h2><p class='sin'>" + limpiar(e.s.i) + "</p>" +
    "<p class='kick'>Índice</p>" + ind;
}

function htmlNav(l) {
  var e = l[pos], p = l[pos - 1], n = l[pos + 1], k = 0, t = 0;
  l.forEach(function (x, i) { if (x.si === e.si) { t++; if (i <= pos) k++; } });
  var ant = p && p.si !== e.si ? "Volver a " + limpiar(p.s.n) : "Página anterior";
  var sig = n && n.si !== e.si ? "Pasar a " + limpiar(n.s.n) : "Página siguiente";
  return "<button type='button' data-cerrar>Cerrar libro</button>" +
    "<button type='button' data-ir='-1'" + (p ? "" : " disabled") + ">" + ant + "</button>" +
    "<span>Página " + k + " de " + t + "</span>" +
    "<button type='button' data-ir='1'" + (n ? "" : " disabled") + ">" + sig + "</button>";
}

function dibujarLectura(modo) {
  if (abierto === null) return;
  var l = lista();
  if (!l.length) { cerrarYa(); return; }
  pos = Math.max(0, Math.min(pos, l.length - 1));
  var e = l[pos];
  abierto = e.si;
  lectura.hidden = false;
  lectura.innerHTML = "<div class='libro-abierto" + (modo === "abrir" ? " abriendo" : "") + "' style='--c:" + e.s.color + ";--co:" + e.s.colorOscuro + "'>" +
    "<div class='pagina izq' id='pagIzq'>" + htmlIzq(l, e) + "</div>" +
    "<div class='pagina der' id='pagDer'>" + htmlDer(e) + "</div><div class='lomo'></div>" +
    "<div class='barra-nav' id='barraNav'>" + htmlNav(l) + "</div>" +
    (modo === "abrir" ? "<div class='tapa'><div class='tf'>" + cubierta(e.s, e.si) + "</div><div class='tb'></div></div>" : "") + "</div>";
}

// ---------- Abrir, cerrar y voltear páginas ----------
function vuelo(i) {            // de dónde sale (y a dónde vuelve) el libro
  var c = centro(i);
  return { dx: c.x - 640 - 88, dy: (c.y - 112) - 470 };
}

function abrirLibro(i) {
  var l = lista(), p = -1;
  l.forEach(function (x, j) { if (p < 0 && x.si === i) p = j; });
  if (p < 0 || ocupado) return;
  abierto = i; pos = p;
  var v = vuelo(i);
  lectura.style.setProperty("--dx", v.dx + "px");
  lectura.style.setProperty("--dy", v.dy + "px");
  lectura.className = "lectura" + (movil() ? "" : " vuela");
  escena.classList.add("leyendo");
  dibujarLectura(movil() ? "" : "abrir");
  dibujarMesa(l);
  ocupado = true;
  setTimeout(function () { ocupado = false; }, movil() ? 0 : 1450);
  if (movil()) lectura.scrollIntoView({ behavior: "smooth", block: "start" });
}

function cerrarLibro() {
  if (abierto === null || ocupado) return;
  var v = vuelo(abierto);
  lectura.style.setProperty("--dx", v.dx + "px");
  lectura.style.setProperty("--dy", v.dy + "px");
  ocupado = true;
  lectura.className = "lectura" + (movil() ? "" : " cierra");
  setTimeout(cerrarYa, movil() ? 0 : 450);
}

function cerrarYa() {
  abierto = null; ocupado = false;
  lectura.hidden = true; lectura.innerHTML = ""; lectura.className = "lectura";
  escena.classList.remove("leyendo");
  dibujarMesa(lista());
}

function ir(np) {
  var l = lista();
  if (abierto === null || ocupado || np < 0 || np >= l.length || np === pos) return;
  var viejo = l[pos], nuevo = l[np], sig = np > pos, cambia = viejo.si !== nuevo.si;

  if (movil()) { pos = np; abierto = nuevo.si; dibujarLectura(""); dibujarMesa(l); return; }

  ocupado = true;
  var libro = lectura.firstChild, der = $("pagDer");
  var hoja = document.createElement("div");
  hoja.className = "hoja " + (sig ? "sig" : "ant");
  hoja.innerHTML = "<div class='hf'>" + htmlDer(sig ? viejo : nuevo) + "</div><div class='hb'></div>";
  libro.appendChild(hoja);
  der.innerHTML = htmlDer(sig ? nuevo : viejo);   // lo que queda debajo de la hoja

  pos = np;
  $("pagIzq").innerHTML = htmlIzq(l, nuevo);
  $("barraNav").innerHTML = htmlNav(l);
  if (cambia) {                                    // cambio de capítulo: cambia el color del libro
    abierto = nuevo.si;
    libro.style.setProperty("--c", nuevo.s.color);
    libro.style.setProperty("--co", nuevo.s.colorOscuro);
    dibujarMesa(l);
  }
  setTimeout(function () {
    hoja.remove();
    der.innerHTML = htmlDer(nuevo);
    der.scrollTop = 0;
    ocupado = false;
  }, 950);
}

// ---------- Filtros, progreso y eventos ----------
function dibujarFiltros() {
  filtrosEl.innerHTML = "";
  FILTROS.forEach(function (p) {
    var b = document.createElement("button");
    b.textContent = p[1];
    if (p[0] === filtro) b.className = "activo";
    b.onclick = function () { filtro = p[0]; dibujarFiltros(); dibujarTodo(); };
    filtrosEl.appendChild(b);
  });
}

function actualizarProgreso() {
  var total = 0, hechas = 0;
  SECCIONES.forEach(function (s) {
    s.it.forEach(function (f, i) { total++; if (aprendidos[s.id + "-" + i]) hechas++; });
  });
  var pct = total ? Math.round(hechas * 100 / total) : 0;
  $("progTxt").textContent = "Practicadas: " + hechas + "/" + total;
  $("progPct").textContent = pct + "%";
  $("progBar").style.width = pct + "%";
}

function dibujarTodo() {
  dibujarMesa(lista());
  if (abierto !== null && !ocupado) dibujarLectura("");
  actualizarProgreso();
}

function alternar(b) {
  var tipo = b.dataset.a, k = b.dataset.k, l = tipo === "g" ? guardados : aprendidos;
  if (l[k]) delete l[k]; else l[k] = true;
  escribir(tipo === "g" ? "sr-guardados" : "sr-aprendidos", l);
  actualizarProgreso();
  if (filtro === "guardados" || filtro === "pendientes") { dibujarTodo(); return; }
  b.classList.toggle("on", !!l[k]);
  b.textContent = etiqueta(tipo, !!l[k]);
  var tit = lectura.querySelector(".pagina .tit");
  if (tipo === "a" && tit) tit.classList.toggle("practicada", !!l[k]);
}

mesaEl.onclick = function (e) {
  var b = e.target.closest("[data-libro]");
  if (b && !b.disabled) abrirLibro(Number(b.dataset.libro));
};

lectura.onclick = function (e) {
  var t = e.target.closest("button");
  if (!t) return;
  if (t.hasAttribute("data-cerrar")) cerrarLibro();
  else if (t.dataset.ir) ir(pos + Number(t.dataset.ir));
  else if (t.dataset.pos) ir(Number(t.dataset.pos));
  else if (t.dataset.a) alternar(t);
};

buscadorEl.oninput = function () {
  busqueda = buscadorEl.value.trim().toLowerCase();
  dibujarTodo();
};

document.addEventListener("keydown", function (e) {
  if (document.activeElement === buscadorEl || abierto === null) return;
  if (e.key === "ArrowRight") ir(pos + 1);
  else if (e.key === "ArrowLeft") ir(pos - 1);
  else if (e.key === "Escape") cerrarLibro();
});

// Escala la mesa para que quepa en la pantalla
function ajustar() {
  if (movil()) { escena.style.transform = ""; caja.style.height = ""; return; }
  var e = Math.min(1, caja.clientWidth / 1280);
  escena.style.transform = "scale(" + e + ")";
  caja.style.height = (820 * e) + "px";
}
window.addEventListener("resize", ajustar);

dibujarFiltros();
dibujarTodo();
ajustar();

function exportarProgreso() {
  var datos = JSON.stringify({ guardados: guardados, aprendidos: aprendidos });
  var blob = new Blob([datos], { type: "application/json" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "survrest-progreso.json";
  a.click();
}

function importarProgreso(archivo) {
  var lector = new FileReader();
  lector.onload = function () {
    try {
      var d = JSON.parse(lector.result);
      if (d.guardados) { guardados = d.guardados; escribir("sr-guardados", guardados); }
      if (d.aprendidos) { aprendidos = d.aprendidos; escribir("sr-aprendidos", aprendidos); }
      dibujarTodo();
    } catch (e) {}
  };
  lector.readAsText(archivo);
}