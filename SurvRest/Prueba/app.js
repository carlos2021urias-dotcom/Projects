var B = '<path d="M32 10H88V36L70 52V64H50V52L32 36Z"/>';
var SUELO = '<path d="M8 82h104"/>';

var DIBUJOS = {
  fil1: B + '<path class="a" d="M24 10h72" stroke-dasharray="4 4"/><path class="a" d="M46 68h28M48 74h24"/>',
  fil2: B + '<path class="a" d="M36 22h48M38 30h44M42 38h36M50 46h20"/><circle cx="56" cy="27" r="1.5"/><circle cx="66" cy="27" r="1.5"/>',
  fil3: B + '<path class="a" d="M60 68v4M60 76v2"/><path d="M42 76l4 12h28l4-12z"/>',
  fil4: '<path d="M34 18h52v26a8 8 0 0 1-8 8H42a8 8 0 0 1-8-8zM28 24h6M86 24h6"/><path class="a" d="M48 12c-4-4 4-6 0-10M64 12c-4-4 4-6 0-10M80 12c-4-4 4-6 0-10M46 84c-8-10 2-14 0-22 8 4 12 14 0 22zM70 84c-8-10 2-14 0-22 10 6 12 14 0 22z"/>',
  fue1: SUELO + '<ellipse class="a" cx="60" cy="66" rx="30" ry="9" stroke-dasharray="5 4"/><path d="M12 82l3-12 3 12M100 82l3-12 3 12M18 82l3-8 3 8"/>',
  fue2: '<path class="a" d="M8 60c4-10 8 10 12 0s8 10 12 0"/><path d="M50 36l12 32M58 34l12 34M66 32l12 36"/><rect x="84" y="50" width="30" height="10" rx="5"/><rect x="82" y="66" width="30" height="10" rx="5"/>' + SUELO,
  fue3: '<path d="M8 80c8-4 8 4 16 0s8 4 16 0 8 4 16 0 8 4 16 0 8 4 16 0 8 4 16 0"/><rect class="a" x="26" y="56" width="68" height="7" rx="3"/><rect class="a" x="26" y="66" width="68" height="7" rx="3"/>',
  fue4: SUELO + '<path d="M60 12L34 82M60 12l26 70M60 12L48 82M60 12l12 70"/><path class="a" d="M60 80c-10-8-2-16 0-24 8 8 10 16 0 24zM4 30h20m-6-5l6 5-6 5"/>',
  ref1: SUELO + '<path d="M24 82V34M96 82V34"/><circle cx="24" cy="24" r="12"/><circle cx="96" cy="24" r="12"/><path class="a" d="M24 52H96"/>',
  ref2: SUELO + '<path d="M26 82V28M20 28h30"/><path class="a" d="M42 28L98 82M52 28l56 54M62 28l50 54"/>',
  ref3: SUELO + '<path d="M26 82V28M26 28L108 82"/><path class="a" d="M36 42q4 6 8 0M46 50q4 6 8 0M56 58q4 6 8 0M66 66q4 6 8 0M76 74q4 6 8 0"/>',
  ref4: SUELO + '<path d="M50 82V30L110 82z"/><path class="a" d="M4 44h30m-6-5l6 5-6 5M4 62h30m-6-5l6 5-6 5"/>',
  laz1: '<path d="M8 74c30-26 54 8 104-22"/><path d="M12 86l3-8 3 8M96 86l3-8 3 8"/><ellipse class="a" cx="34" cy="62" rx="4" ry="3"/><ellipse class="a" cx="58" cy="58" rx="4" ry="3"/><ellipse class="a" cx="82" cy="60" rx="4" ry="3"/>',
  laz2: SUELO + '<circle class="a" cx="46" cy="46" r="22"/><path d="M68 50C90 52 96 70 108 78"/><path d="M40 66l6 6 6-6"/>',
  laz3: SUELO + '<path d="M86 28h10v50l-5 8-5-8z"/><path class="a" d="M86 42C62 40 40 56 14 52"/>',
  laz4: SUELO + '<circle class="a" cx="30" cy="34" r="12"/><path class="a" d="M30 12v6M30 50v6M8 34h6M46 34h6"/><path d="M92 22a16 16 0 1 0 14 26 14 14 0 0 1-14-26z"/>',
  sod1: '<path d="M52 8h16v10l8 12v50H44V30l8-12z"/><path class="a" d="M44 50h32M48 58q4-4 8 0t8 0 8 0"/>',
  sod2: SUELO + '<circle class="a" cx="30" cy="26" r="12"/><path class="a" d="M30 4v4M30 44v4M8 26h4M48 26h4"/><rect x="50" y="56" width="62" height="22" rx="8"/><path d="M44 62h6v10h-6z"/><path class="a" d="M58 68q4-4 8 0t8 0 8 0"/>',
  sod3: '<path d="M44 20h32l-4 58H48z"/><path class="a" d="M46 36h28M90 44l8 8 16-22"/>'
};

var EMBLEMAS = {
  agua: '<path d="M60 16C42 38 32 52 32 66a28 28 0 0 0 56 0c0-14-10-28-28-50z"/><path d="M44 68a16 16 0 0 0 16 16"/>',
  fuego: '<path d="M60 14c8 14 24 22 24 42a24 24 0 1 1-48 0c0-12 7-20 12-26 0 8 5 11 9 7 3-4 3-13 3-23z"/>',
  refugio: '<path d="M18 76L60 28l42 48"/><path d="M32 60v22h56V60"/><path d="M52 82V62h16v20"/>',
  plantas: '<path d="M26 78C26 42 54 22 92 22c0 38-20 66-66 56z"/><path d="M26 78L76 34"/>',
  caza: '<circle cx="60" cy="52" r="24"/><path d="M60 20v64M28 52h64"/>',
  salud: '<path d="M50 22h20v20h20v20H70v20H50V62H30V42h20z"/>',
  orienta: '<circle cx="60" cy="52" r="30"/><polygon points="60,30 68,52 60,74 52,52"/>'
};

var SECCIONES = [
  {
    id: "agua", n: "Agua", color: "#154c6b", colorOscuro: "#0a2536",
    i: "Sin agua morirás antes que sin comida. Toda agua de origen desconocido se trata, aunque se vea clara.",
    it: [
      { t: "Hervir (el método más seguro)", l: "Esencial", s: ["Si está turbia, déjala reposar y pásala por una tela doble.", "Llévala a ebullición fuerte y mantenla 1 minuto (3 minutos si estás a más de 2000 m).", "Déjala enfriar tapada. Guárdala en un recipiente limpio."] },
      { t: "Filtro casero de capas", l: "Básico", d: ["fil1", "fil2", "fil3", "fil4"], s: ["Corta el fondo de una botella y ponla boca abajo, con una tela en el cuello.", "Rellena por capas, de abajo hacia arriba: tela, carbón vegetal triturado, arena fina, arena gruesa, grava.", "Vierte el agua y descarta lo primero que salga.", "Luego HIERVE el resultado: el filtro quita suciedad, no garantiza matar microbios."], w: "Filtrar sin hervir o desinfectar no vuelve potable el agua." },
      { t: "Desinfectar con cloro (lejía)", l: "Básico", s: ["Usa lejía común sin aroma ni aditivos (cloro al 5 %).", "Agrega 2 gotas por litro de agua clara (4 si está turbia).", "Mezcla y espera 30 minutos. Debe oler ligeramente a cloro."] },
      { t: "Desinfección solar (SODIS)", l: "Básico", d: ["sod1", "sod2", "sod3"], s: ["Usa botellas PET transparentes, limpias, con agua poco turbia.", "Déjalas acostadas al sol directo unas 6 horas (2 días seguidos si está nublado).", "Bebe directamente de la botella o sírvela con cuidado."] },
      { t: "Destilador solar y agua de lluvia", l: "Avanzado", s: ["Lluvia: recolecta con lonas o plásticos limpios y hierve igual si pasó por techos sucios.", "Destilador: cava un hoyo, pon un recipiente al centro, cubre con plástico y una piedra pequeña al medio para que gotee hacia el recipiente.", "Funciona con agua salada o sucia, pero rinde poco."], w: "No bebas agua de mar, orina ni agua estancada sin tratar." }
    ]
  },
  {
    id: "fuego", n: "Fuego", color: "#8c2f1b", colorOscuro: "#47140a",
    i: "Calor, agua segura, comida cocida y señal. Necesitas tres cosas: combustible, oxígeno y calor inicial.",
    it: [
      { t: "Preparar el fuego", l: "Esencial", d: ["fue1", "fue2", "fue3", "fue4"], s: ["Elige un lugar protegido del viento, lejos de pasto seco y ramas bajas. Despeja un círculo en el suelo.", "Reúne TODO antes de encender, en tres tamaños: yesca (hojas secas, corteza fina, pelusa, tela), astillas del grosor de un lápiz, y leña más gruesa.", "Si el suelo está mojado, haz una base de palos secos o piedras planas.", "Arma un tipi o una cabaña con la yesca al centro y enciende desde el lado del viento."] },
      { t: "Encender sin encendedor", l: "Básico", s: ["Pedernal y acero: golpea chispas sobre yesca muy fina y sopla suave.", "Lupa o fondo de lata pulido: enfoca el sol sobre yesca oscura y seca.", "Batería y lana de acero: toca ambos polos con la lana fina y ponla en la yesca.", "Frotación (taladro de arco): requiere práctica, madera blanda y seca, y mucha paciencia."] },
      { t: "Mantener y apagar", l: "Básico", s: ["Agrega leña poco a poco, sin ahogarlo.", "Guarda leña seca bajo cubierta para el día siguiente.", "Para apagar: agua, mueve las brasas, vuelve a echar agua hasta que no salga calor al acercar la mano."], w: "Nunca enciendas fuego dentro de un refugio cerrado sin ventilación: el humo y el monóxido de carbono matan." }
    ]
  },
  {
    id: "refugio", n: "Refugio", color: "#5c4328", colorOscuro: "#2b1e10",
    i: "Protege del frío, el viento, la lluvia y el sol. Más personas mueren por hipotermia que por hambre.",
    it: [
      { t: "Elegir dónde", l: "Esencial", s: ["Evita cauces secos, bases de laderas y cerros inestables (crecidas y derrumbes).", "Evita árboles muertos o con ramas sueltas.", "Busca terreno plano, seco y cerca de agua y leña, pero no pegado al agua."] },
      { t: "Refugio inclinado (lean-to)", l: "Básico", d: ["ref1", "ref2", "ref3", "ref4"], s: ["Apoya una viga larga entre dos árboles o sobre un soporte a la altura de la cintura.", "Recuéstale palos hacia un lado, en ángulo.", "Cubre con ramas, hojas, corteza o una lona, empezando desde abajo, como tejas.", "Orienta la parte cerrada hacia el viento."] },
      { t: "Aislarte del suelo", l: "Esencial", s: ["El suelo te roba el calor más rápido que el aire.", "Haz una cama gruesa de hojas secas, hierba o ramas bajo ti.", "Entre más pequeño el refugio, más fácil de calentar con el propio cuerpo."] }
    ]
  },
  {
    id: "plantas", n: "Plantas", color: "#2d5a36", colorOscuro: "#142b19",
    i: "Solo come lo que identifiques con 100 % de certeza. Muchas plantas mortales se parecen a las comestibles.",
    it: [
      { t: "Reglas rápidas de seguridad", l: "Esencial", s: ["Evita plantas con savia lechosa, bayas blancas o amarillas, y olor a almendras amargas.", "Desconfía de las plantas con flores en forma de sombrilla (hay parientes de la cicuta, mortal).", "Evita hongos: la mayoría de las intoxicaciones graves vienen de ellos. Si no eres experto, no los comas.", "Come solo plantas que ya conozcas y en poca cantidad la primera vez."], w: "Si no estás 100 % seguro, no la comas. El hambre se aguanta; un veneno no." },
      { t: "Plantas comunes y generalmente seguras", l: "Básico", s: ["Diente de león: hojas, flores y raíz. Las hojas jóvenes son menos amargas.", "Llantén: hojas tiernas comestibles y buenas para picaduras y heridas leves.", "Verdolaga: hojas y tallos carnosos, crudos o cocidos.", "Ortiga: se come cocida (pica cruda, no la toques sin guantes).", "Espadaña o totora: raíz y brotes cocidos, crecen en orillas de agua limpia.", "Bellotas: hay que lavarlas en agua varias veces para quitar el amargor (taninos) antes de comer."] },
      { t: "Prueba de comestibilidad (último recurso)", l: "Avanzado", s: ["Solo si no hay otra opción y no hay plantas de riesgo conocido.", "Prueba UNA sola planta a la vez y una sola parte.", "Huele, toca la piel interna del codo y espera. Luego labios, lengua y mastica sin tragar, esperando entre pasos.", "Si hay ardor, picor o sabor muy amargo, escúpela. Si no, traga un poco y espera 8 horas sin comer nada más."], w: "Este método no es 100 % seguro y no sirve con hongos ni con plantas muy venenosas." }
    ]
  },
  {
    id: "caza", n: "Caza y pesca", color: "#5e3b24", colorOscuro: "#2c1a0e",
    i: "Gasta poca energía: las trampas trabajan por ti mientras haces otras cosas.",
    it: [
      { t: "Trampa de lazo", l: "Básico", d: ["laz1", "laz2", "laz3", "laz4"], s: ["Busca senderos de animales: huellas, excrementos, pasto aplastado.", "Haz un lazo con alambre o cuerda fuerte, del tamaño de la cabeza del animal, a pocos centímetros del suelo.", "Fija el otro extremo a una estaca o árbol resistente.", "Revísala al amanecer y al atardecer."] },
      { t: "Pesca improvisada", l: "Básico", s: ["Anzuelo: un alambre doblado, un trozo de lata o una espina con cuerda.", "Cebo: lombrices, insectos o restos.", "También sirven nasas hechas con botellas cortadas o trampas de piedra en arroyos poco profundos."] },
      { t: "Insectos, caracoles y otros", l: "Básico", s: ["Grillos, saltamontes y gusanos de harina son fuente fácil de proteína, SIEMPRE cocidos.", "Evita insectos de colores muy llamativos, con olor fuerte o peludos.", "Caracoles y almejas de agua limpia: solo bien cocidos."] },
      { t: "Limpiar y cocinar", l: "Esencial", s: ["Lávate las manos y limpia el animal lejos de donde duermes (atrae fauna).", "Cocina siempre muy bien: la carne, el pescado y los insectos crudos pueden traer parásitos.", "No comas animales que se vean enfermos o que encontraste muertos."] }
    ]
  },
  {
    id: "salud", n: "Salud", color: "#7a232b", colorOscuro: "#3b0e13",
    i: "Una herida pequeña infectada puede ser mortal sin antibióticos. Prevenir es mejor que curar.",
    it: [
      { t: "Heridas", l: "Esencial", s: ["Presiona con tela limpia para frenar el sangrado.", "Limpia con agua hervida o tratada, a chorro, quitando suciedad.", "Cubre con tela limpia, cámbiala a diario y observa si hay enrojecimiento, pus, calor o fiebre."], w: "Fiebre, enrojecimiento que se extiende o mal olor son señales de infección grave." },
      { t: "Deshidratación: suero casero", l: "Esencial", s: ["Mezcla 1 litro de agua hervida y enfriada, 6 cucharaditas rasas de azúcar y media cucharadita rasa de sal.", "Da sorbos pequeños y frecuentes."] },
      { t: "Hipotermia", l: "Esencial", s: ["Señales: temblores fuertes, torpeza, confusión, somnolencia.", "Sácala del viento y la humedad, quita la ropa mojada.", "Aísla del suelo, abriga con capas y comparte calor corporal.", "Da bebidas tibias y dulces solo si está consciente."] },
      { t: "Quemaduras", l: "Básico", s: ["Enfría con agua limpia unos 10 a 20 minutos.", "No revientes ampollas. Cubre con tela limpia y suelta."] }
    ]
  },
  {
    id: "orienta", n: "Orientación", color: "#27496d", colorOscuro: "#102030",
    i: "Perderse con calma es mejor que moverse sin plan. Si alguien te busca, quédate; si no, muévete con rumbo.",
    it: [
      { t: "Con el sol y las estrellas", l: "Básico", s: ["El sol sale aproximadamente por el este y se oculta por el oeste.", "Hemisferio norte: la Estrella Polar indica el norte.", "Hemisferio sur: prolonga unas 4,5 veces el eje largo de la Cruz del Sur para ubicar el sur."] },
      { t: "Señales de rescate", l: "Esencial", s: ["La regla universal: tres de algo (3 fogatas, 3 silbidos, 3 destellos).", "De día: humo (agrega hojas verdes), espejos, telas de colores llamativos.", "Haz letras grandes en el suelo (SOS), con contraste, visibles desde el aire."] }
    ]
  }
];

var libroActual = SECCIONES[0].id;
var paginaActual = 0;
var mostrarIndice = false;
var animarLibro = true;
var animarPagina = false;
var filtro = "todos";
var busqueda = "";
var guardados = leer("sr-guardados");
var aprendidos = leer("sr-aprendidos");

function $(id) { return document.getElementById(id); }
var filtrosEl = $("filtros");
var estanteriaEl = $("estanteria");
var escenarioEl = $("escenario-libro");
var buscadorEl = $("buscador");

var NIVELES = { "Esencial": "e", "Básico": "b", "Avanzado": "a" };
var FILTROS = [
  ["todos", "Todas"],
  ["Esencial", "Esencial"],
  ["Básico", "Básico"],
  ["Avanzado", "Avanzado"],
  ["guardados", "Marcadas"],
  ["pendientes", "Por practicar"]
];

function leer(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
function escribir(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function limpiar(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function dos(n) { return (n < 10 ? "0" : "") + n; }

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

function pasa(s, f, k) {
  if (filtro === "guardados" && !guardados[k]) return false;
  if (filtro === "pendientes" && aprendidos[k]) return false;
  if (NIVELES[filtro] && f.l !== filtro) return false;
  if (!busqueda) return true;
  return (s.n + " " + f.t + " " + f.s.join(" ") + " " + (f.w || "")).toLowerCase().indexOf(busqueda) > -1;
}

function entradasFiltradasDeSeccion(s) {
  var lista = [];
  s.it.forEach(function (f, idxOriginal) {
    var k = s.id + "-" + idxOriginal;
    if (pasa(s, f, k)) {
      lista.push({ data: f, idxOriginal: idxOriginal, key: k });
    }
  });
  return lista;
}

function dibujarFiltros() {
  filtrosEl.innerHTML = "";
  FILTROS.forEach(function (p) {
    var b = document.createElement("button");
    b.textContent = p[1];
    if (p[0] === filtro) b.className = "activo";
    b.onclick = function () {
      filtro = p[0];
      paginaActual = 0;
      animarPagina = true;
      dibujarFiltros();
      dibujarTodo();
    };
    filtrosEl.appendChild(b);
  });
}

function dibujarEstanteria() {
  var html = "";
  var totalCoincidencias = 0;

  SECCIONES.forEach(function (s, idx) {
    var coinciden = entradasFiltradasDeSeccion(s);
    totalCoincidencias += coinciden.length;
    var esAbierto = s.id === libroActual;
    var iconoSvg = EMBLEMAS[s.id] || EMBLEMAS.orienta;

    html += "<button type='button' class='tarjeta-libro" + (esAbierto ? " activo" : "") + "' " +
      "style='--color-libro:" + s.color + ";--color-libro-oscuro:" + s.colorOscuro + "' data-libro='" + s.id + "'>" +
      "<div class='tarjeta-top'>" +
        "<span class='tarjeta-cap'>Libro " + dos(idx + 1) + "</span>" +
        "<span class='tarjeta-icono'><svg viewBox='0 0 120 100' aria-hidden='true'>" + iconoSvg + "</svg></span>" +
      "</div>" +
      "<div>" +
        "<h3 class='tarjeta-titulo'>" + limpiar(s.n) + "</h3>" +
        "<p class='tarjeta-desc'>" + limpiar(s.i) + "</p>" +
      "</div>" +
      "<div class='tarjeta-pie'>" +
        "<span>" + coinciden.length + " " + (coinciden.length === 1 ? "página" : "páginas") + "</span>" +
        "<span>" + (esAbierto ? "Abierto" : "Abrir →") + "</span>" +
      "</div>" +
      "</button>";
  });

  estanteriaEl.innerHTML = html;
  $("cuenta").textContent = totalCoincidencias + (totalCoincidencias === 1 ? " página encontrada" : " páginas encontradas");
}

function etiqueta(tipo, on) {
  if (tipo === "g") return on ? "Página marcada" : "Marcar página";
  return on ? "Practicado" : "Lo practiqué";
}

function botonAccion(tipo, k, on) {
  return "<button type='button' class='acc" + (on ? " on" : "") + "' data-a='" + tipo + "' data-k='" + k + "'>" + etiqueta(tipo, on) + "</button>";
}

function renderPaso(f, j) {
  var dibujo = "";
  if (f.d && f.d[j] && DIBUJOS[f.d[j]]) {
    dibujo = "<figure><svg viewBox='0 0 120 90' aria-hidden='true'>" + DIBUJOS[f.d[j]] + "</svg><figcaption>fig. " + (j + 1) + "</figcaption></figure>";
  }
  return "<li class='paso'>" + dibujo + "<p><span class='n'>" + (j + 1) + ".</span>" + limpiar(f.s[j]) + "</p></li>";
}

function asegurarLibroValido() {
  var actualObj = SECCIONES.find(function (s) { return s.id === libroActual; });
  if (!actualObj) {
    libroActual = SECCIONES[0].id;
    paginaActual = 0;
    return;
  }
  var paginas = entradasFiltradasDeSeccion(actualObj);
  if (paginas.length === 0 && (busqueda || filtro !== "todos")) {
    var conResultados = SECCIONES.find(function (s) { return entradasFiltradasDeSeccion(s).length > 0; });
    if (conResultados) {
      libroActual = conResultados.id;
      paginaActual = 0;
    }
  }
}

function dibujarLibroAbierto() {
  asegurarLibroValido();
  var idxCap = SECCIONES.findIndex(function (s) { return s.id === libroActual; });
  var s = SECCIONES[idxCap];
  var paginas = entradasFiltradasDeSeccion(s);

  if (paginas.length === 0) {
    escenarioEl.innerHTML = "<p class='vacio'>No hay páginas en el libro de <strong>" + limpiar(s.n) + "</strong> con este filtro o búsqueda.</p>";
    animarLibro = false;
    animarPagina = false;
    return;
  }

  if (paginaActual >= paginas.length) paginaActual = paginas.length - 1;
  if (paginaActual < 0) paginaActual = 0;

  var actual = paginas[paginaActual];
  var f = actual.data;
  var k = actual.key;
  var pasosHtml = f.s.map(function (_, j) { return renderPaso(f, j); }).join("");
  var avisoHtml = f.w ? "<div class='aviso'>Ojo: " + limpiar(f.w) + "</div>" : "";
  var emblemaSvg = EMBLEMAS[s.id] || EMBLEMAS.orienta;

  var indiceHtml = "";
  if (mostrarIndice) {
    var items = paginas.map(function (p, i) {
      return "<button type='button' class='btn-indice-item" + (i === paginaActual ? " actual" : "") + "' data-ir-pag='" + i + "'>" +
        dos(i + 1) + ". " + limpiar(p.data.t) + "</button>";
    }).join("");
    indiceHtml = "<div class='indice-paginas'><strong>Índice de este libro:</strong><div class='indice-grid'>" + items + "</div></div>";
  }

  var claseLibro = "libro-abierto" + (animarLibro ? " animar-apertura" : "");
  var clasePagina = "pagina-cuerpo" + (animarPagina ? " animar-pagina" : "");

  escenarioEl.innerHTML =
    "<article class='" + claseLibro + "' style='--color-libro:" + s.color + ";--color-libro-oscuro:" + s.colorOscuro + "'>" +
      "<div class='portada-capitulo'>" +
        "<div class='emblema-portada'><svg viewBox='0 0 120 100' aria-hidden='true'>" + emblemaSvg + "</svg></div>" +
        "<div>" +
          "<p class='kicker'>Libro " + dos(idxCap + 1) + " · Portada del capítulo</p>" +
          "<h2>" + limpiar(s.n) + "</h2>" +
          "<p class='sinopsis'>" + limpiar(s.i) + "</p>" +
          "<button type='button' id='btnToggleIndice' class='btn-abrir-indice'>" +
            (mostrarIndice ? "Ocultar índice" : "Ver índice de páginas (" + paginas.length + ")") +
          "</button>" +
        "</div>" +
      "</div>" +
      "<div class='nav-paginas'>" +
        "<button type='button' id='btnPrevPag' class='btn-pagina'" + (paginaActual === 0 ? " disabled" : "") + ">← Página anterior</button>" +
        "<span class='indicador-pagina'>Página " + (paginaActual + 1) + " de " + paginas.length + "</span>" +
        "<button type='button' id='btnNextPag' class='btn-pagina'" + (paginaActual >= paginas.length - 1 ? " disabled" : "") + ">Página siguiente →</button>" +
      "</div>" +
      "<div class='" + clasePagina + "'>" +
        "<div class='cabecera-entrada'>" +
          "<h3 class='titulo-entrada" + (aprendidos[k] ? " practicada" : "") + "'>" + limpiar(f.t) + "</h3>" +
          "<span class='nivel " + NIVELES[f.l] + "'>" + f.l + "</span>" +
        "</div>" +
        "<ol>" + pasosHtml + "</ol>" +
        avisoHtml +
        "<div class='acciones'>" +
          botonAccion("g", k, guardados[k]) +
          botonAccion("a", k, aprendidos[k]) +
        "</div>" +
      "</div>" +
      indiceHtml +
    "</article>";

  animarLibro = false;
  animarPagina = false;

  var btnPrev = $("btnPrevPag");
  var btnNext = $("btnNextPag");
  var btnIdx = $("btnToggleIndice");

  if (btnPrev) btnPrev.onclick = function () { paginaActual--; animarPagina = true; dibujarLibroAbierto(); };
  if (btnNext) btnNext.onclick = function () { paginaActual++; animarPagina = true; dibujarLibroAbierto(); };
  if (btnIdx) btnIdx.onclick = function () { mostrarIndice = !mostrarIndice; dibujarLibroAbierto(); };

  escenarioEl.querySelectorAll("[data-ir-pag]").forEach(function (el) {
    el.onclick = function () {
      paginaActual = Number(el.dataset.irPag);
      mostrarIndice = false;
      animarPagina = true;
      dibujarLibroAbierto();
    };
  });
}

function actualizarProgreso() {
  var total = 0, hechas = 0;
  SECCIONES.forEach(function (s) {
    s.it.forEach(function (f, i) {
      total++;
      if (aprendidos[s.id + "-" + i]) hechas++;
    });
  });
  var pct = total ? Math.round(hechas * 100 / total) : 0;
  $("progTxt").textContent = "Practicadas: " + hechas + "/" + total;
  $("progPct").textContent = pct + "%";
  $("progBar").style.width = pct + "%";
}

function dibujarTodo() {
  dibujarEstanteria();
  dibujarLibroAbierto();
  actualizarProgreso();
}

estanteriaEl.onclick = function (e) {
  var btn = e.target.closest("[data-libro]");
  if (!btn) return;
  libroActual = btn.dataset.libro;
  paginaActual = 0;
  mostrarIndice = false;
  animarLibro = true;
  animarPagina = false;
  dibujarTodo();
  escenarioEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
};

escenarioEl.onclick = function (e) {
  var b = e.target.closest("button[data-a]");
  if (!b) return;
  var tipo = b.dataset.a;
  var k = b.dataset.k;
  var lista = tipo === "g" ? guardados : aprendidos;

  if (lista[k]) delete lista[k]; else lista[k] = true;
  escribir(tipo === "g" ? "sr-guardados" : "sr-aprendidos", lista);
  actualizarProgreso();

  if (filtro === "guardados" || filtro === "pendientes") {
    dibujarTodo();
    return;
  }
  b.classList.toggle("on", !!lista[k]);
  b.textContent = etiqueta(tipo, !!lista[k]);
  if (tipo === "a") {
    var tit = escenarioEl.querySelector(".titulo-entrada");
    if (tit) tit.classList.toggle("practicada", !!lista[k]);
  }
};

buscadorEl.oninput = function () {
  busqueda = buscadorEl.value.trim().toLowerCase();
  paginaActual = 0;
  animarPagina = true;
  dibujarTodo();
};

document.addEventListener("keydown", function (e) {
  if (document.activeElement === buscadorEl) return;
  if (e.key === "ArrowRight") {
    var next = $("btnNextPag");
    if (next && !next.disabled) next.click();
  } else if (e.key === "ArrowLeft") {
    var prev = $("btnPrevPag");
    if (prev && !prev.disabled) prev.click();
  }
});

dibujarFiltros();
dibujarTodo();