// Lógica de SurvRest: menú, buscador y dibujo de las fichas.
// El contenido vive en datos.js (variable SECCIONES).

var seccionActual = "todo";
var busqueda = "";

var menu = document.getElementById("menu");
var contenido = document.getElementById("contenido");
var buscador = document.getElementById("buscador");

// Evita que el texto se interprete como HTML
function limpiar(texto) {
  return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Botones de sección (Todo, Agua, Fuego, ...)
function dibujarMenu() {
  menu.innerHTML = "";
  var opciones = [{ id: "todo", n: "Todo" }].concat(SECCIONES);

  opciones.forEach(function (op) {
    var boton = document.createElement("button");
    boton.textContent = op.n;
    if (op.id === seccionActual) boton.className = "activo";
    boton.onclick = function () {
      seccionActual = op.id;
      dibujarMenu();
      dibujarContenido();
    };
    menu.appendChild(boton);
  });
}

// ¿La ficha coincide con lo que escribió la persona?
function coincide(seccion, ficha) {
  if (!busqueda) return true;
  var texto = seccion.n + " " + ficha.t + " " + ficha.s.join(" ") + " " + (ficha.w || "");
  return texto.toLowerCase().indexOf(busqueda) > -1;
}

// Dibuja las secciones y sus fichas
function dibujarContenido() {
  var html = "";

  SECCIONES.forEach(function (seccion) {
    if (seccionActual !== "todo" && seccionActual !== seccion.id) return;

    var fichas = seccion.it.filter(function (ficha) {
      return coincide(seccion, ficha);
    });
    if (fichas.length === 0) return;

    html += "<h2>" + seccion.n + "</h2>";
    html += "<p class='intro'>" + limpiar(seccion.i) + "</p>";

    fichas.forEach(function (ficha) {
      var pasos = ficha.s.map(function (p) { return "<li>" + limpiar(p) + "</li>"; }).join("");
      var aviso = ficha.w ? "<div class='aviso'>⚠ " + limpiar(ficha.w) + "</div>" : "";
      var abierta = busqueda ? " open" : "";

      html += "<details" + abierta + ">" +
                "<summary>" + limpiar(ficha.t) + "<span class='nivel'>" + ficha.l + "</span></summary>" +
                "<ol>" + pasos + "</ol>" + aviso +
              "</details>";
    });
  });

  contenido.innerHTML = html || "<p class='vacio'>No encontramos nada con esa búsqueda.</p>";
}

buscador.oninput = function () {
  busqueda = buscador.value.trim().toLowerCase();
  dibujarContenido();
};

dibujarMenu();
dibujarContenido();
