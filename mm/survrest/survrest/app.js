// SurvRest: diario con índice, buscador, filtros, páginas marcadas, progreso y modo noche.
// Contenido en datos.js (SECCIONES) y dibujos en dibujos.js (DIBUJOS).

var seccionActual = "todo", filtro = "todos", busqueda = "";
var guardados = leer("sr-guardados"), aprendidos = leer("sr-aprendidos");

function $(id) { return document.getElementById(id); }
var menu = $("menu"), filtros = $("filtros"), contenido = $("contenido"), buscador = $("buscador");

var NIVELES = { "Esencial": "e", "Básico": "b", "Avanzado": "a" };
var FILTROS = [["todos", "Todas"], ["Esencial", "Esencial"], ["Básico", "Básico"], ["Avanzado", "Avanzado"],
               ["guardados", "Marcadas"], ["pendientes", "Por practicar"]];

function leer(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
function escribir(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function limpiar(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function dos(n) { return (n < 10 ? "0" : "") + n; }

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

// ---------- Índice y filtros ----------
function dibujarChips(cont, lista, actual, alElegir) {
  cont.innerHTML = "";
  lista.forEach(function (p) {
    var b = document.createElement("button");
    b.textContent = p[1];
    if (p[0] === actual) b.className = "activo";
    b.onclick = function () { alElegir(p[0]); };
    cont.appendChild(b);
  });
}

function dibujarBarra() {
  var secciones = [["todo", "Todo"]].concat(SECCIONES.map(function (s) { return [s.id, s.n]; }));
  dibujarChips(menu, secciones, seccionActual, function (v) { seccionActual = v; dibujarBarra(); dibujarContenido(); });
  dibujarChips(filtros, FILTROS, filtro, function (v) { filtro = v; dibujarBarra(); dibujarContenido(); });
}

// ---------- Entradas ----------
function pasa(s, f, k) {
  if (filtro === "guardados" && !guardados[k]) return false;
  if (filtro === "pendientes" && aprendidos[k]) return false;
  if (NIVELES[filtro] && f.l !== filtro) return false;
  if (!busqueda) return true;
  return (s.n + " " + f.t + " " + f.s.join(" ") + " " + (f.w || "")).toLowerCase().indexOf(busqueda) > -1;
}

function etiqueta(tipo, on) {
  if (tipo === "g") return on ? "Página marcada" : "Marcar página";
  return on ? "Practicado" : "Lo practiqué";
}

function boton(tipo, k, on) {
  return "<button class='acc" + (on ? " on" : "") + "' data-a='" + tipo + "' data-k='" + k + "'>" + etiqueta(tipo, on) + "</button>";
}

function paso(f, j) {
  var dibujo = "";
  if (f.d && f.d[j] && DIBUJOS[f.d[j]]) {
    dibujo = "<figure><svg viewBox='0 0 120 90' aria-hidden='true'>" + DIBUJOS[f.d[j]] + "</svg><figcaption>fig. " + (j + 1) + "</figcaption></figure>";
  }
  return "<li class='paso'>" + dibujo + "<p><span class='n'>" + (j + 1) + ".</span>" + limpiar(f.s[j]) + "</p></li>";
}

function dibujarContenido() {
  var html = "", total = 0;

  SECCIONES.forEach(function (s, n) {
    if (seccionActual !== "todo" && seccionActual !== s.id) return;
    var paginas = "";

    s.it.forEach(function (f, i) {
      var k = s.id + "-" + i;
      if (!pasa(s, f, k)) return;
      total++;
      var pasos = f.s.map(function (_, j) { return paso(f, j); }).join("");
      var aviso = f.w ? "<div class='aviso'>Ojo: " + limpiar(f.w) + "</div>" : "";
      paginas += "<details class='" + (aprendidos[k] ? "aprendida" : "") + "'" + (busqueda ? " open" : "") + ">" +
        "<summary><span class='num'>" + dos(i + 1) + "</span><span class='tit'>" + limpiar(f.t) + "</span>" +
        "<span class='nivel " + NIVELES[f.l] + "'>" + f.l + "</span></summary>" +
        "<ol>" + pasos + "</ol>" + aviso +
        "<div class='acciones'>" + boton("g", k, guardados[k]) + boton("a", k, aprendidos[k]) + "</div></details>";
    });

    if (paginas) html += "<section><span class='cap'>Capítulo " + (n + 1) + "</span><h2>" + s.n + "</h2><p class='intro'>" + limpiar(s.i) + "</p>" + paginas + "</section>";
  });

  contenido.innerHTML = html || "<p class='vacio'>Esta página del diario está en blanco.</p>";
  $("cuenta").textContent = total + (total === 1 ? " entrada" : " entradas");
}

// ---------- Progreso ----------
function actualizarProgreso() {
  var total = 0, hechas = 0;
  SECCIONES.forEach(function (s) {
    s.it.forEach(function (f, i) { total++; if (aprendidos[s.id + "-" + i]) hechas++; });
  });
  var pct = Math.round(hechas * 100 / total);
  $("progTxt").textContent = "Técnicas practicadas: " + hechas + " de " + total;
  $("progPct").textContent = pct + " %";
  $("progBar").style.width = pct + "%";
}

// ---------- Eventos ----------
contenido.onclick = function (e) {
  var b = e.target.closest("button[data-a]");
  if (!b) return;
  var tipo = b.dataset.a, k = b.dataset.k;
  var lista = tipo === "g" ? guardados : aprendidos;

  if (lista[k]) delete lista[k]; else lista[k] = true;
  escribir(tipo === "g" ? "sr-guardados" : "sr-aprendidos", lista);
  actualizarProgreso();

  if (filtro === "guardados" || filtro === "pendientes") { dibujarContenido(); return; }
  b.classList.toggle("on", !!lista[k]);
  b.textContent = etiqueta(tipo, !!lista[k]);
  if (tipo === "a") b.closest("details").classList.toggle("aprendida", !!lista[k]);
};

buscador.oninput = function () {
  busqueda = buscador.value.trim().toLowerCase();
  dibujarContenido();
};

dibujarBarra();
dibujarContenido();
actualizarProgreso();
