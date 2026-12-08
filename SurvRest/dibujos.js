// DIBUJOS DE LOS TUTORIALES (SVG simples, 120 x 90).
// Clase "a" = trazo de color de acento. Para agregar uno: DIBUJOS.nombre = '...';
// y en datos.js, en la ficha, d:["nombre1","nombre2",...] (uno por paso, "" si no hay).

var B = '<path d="M32 10H88V36L70 52V64H50V52L32 36Z"/>'; // botella boca abajo
var SUELO = '<path d="M8 82h104"/>';

var DIBUJOS = {
  // Filtro casero
  fil1: B + '<path class="a" d="M24 10h72" stroke-dasharray="4 4"/><path class="a" d="M46 68h28M48 74h24"/>',
  fil2: B + '<path class="a" d="M36 22h48M38 30h44M42 38h36M50 46h20"/><circle cx="56" cy="27" r="1.5"/><circle cx="66" cy="27" r="1.5"/>',
  fil3: B + '<path class="a" d="M60 68v4M60 76v2"/><path d="M42 76l4 12h28l4-12z"/>',
  fil4: '<path d="M34 18h52v26a8 8 0 0 1-8 8H42a8 8 0 0 1-8-8zM28 24h6M86 24h6"/><path class="a" d="M48 12c-4-4 4-6 0-10M64 12c-4-4 4-6 0-10M80 12c-4-4 4-6 0-10M46 84c-8-10 2-14 0-22 8 4 12 14 0 22zM70 84c-8-10 2-14 0-22 10 6 12 14 0 22z"/>',
  // Preparar el fuego
  fue1: SUELO + '<ellipse class="a" cx="60" cy="66" rx="30" ry="9" stroke-dasharray="5 4"/><path d="M12 82l3-12 3 12M100 82l3-12 3 12M18 82l3-8 3 8"/>',
  fue2: '<path class="a" d="M8 60c4-10 8 10 12 0s8 10 12 0"/><path d="M50 36l12 32M58 34l12 34M66 32l12 36"/><rect x="84" y="50" width="30" height="10" rx="5"/><rect x="82" y="66" width="30" height="10" rx="5"/>' + SUELO,
  fue3: '<path d="M8 80c8-4 8 4 16 0s8 4 16 0 8 4 16 0 8 4 16 0 8 4 16 0 8 4 16 0"/><rect class="a" x="26" y="56" width="68" height="7" rx="3"/><rect class="a" x="26" y="66" width="68" height="7" rx="3"/>',
  fue4: SUELO + '<path d="M60 12L34 82M60 12l26 70M60 12L48 82M60 12l12 70"/><path class="a" d="M60 80c-10-8-2-16 0-24 8 8 10 16 0 24zM4 30h20m-6-5l6 5-6 5"/>',
  // Refugio inclinado
  ref1: SUELO + '<path d="M24 82V34M96 82V34"/><circle cx="24" cy="24" r="12"/><circle cx="96" cy="24" r="12"/><path class="a" d="M24 52H96"/>',
  ref2: SUELO + '<path d="M26 82V28M20 28h30"/><path class="a" d="M42 28L98 82M52 28l56 54M62 28l50 54"/>',
  ref3: SUELO + '<path d="M26 82V28M26 28L108 82"/><path class="a" d="M36 42q4 6 8 0M46 50q4 6 8 0M56 58q4 6 8 0M66 66q4 6 8 0M76 74q4 6 8 0"/>',
  ref4: SUELO + '<path d="M50 82V30L110 82z"/><path class="a" d="M4 44h30m-6-5l6 5-6 5M4 62h30m-6-5l6 5-6 5"/>',
  // Trampa de lazo
  laz1: '<path d="M8 74c30-26 54 8 104-22"/><path d="M12 86l3-8 3 8M96 86l3-8 3 8"/><ellipse class="a" cx="34" cy="62" rx="4" ry="3"/><ellipse class="a" cx="58" cy="58" rx="4" ry="3"/><ellipse class="a" cx="82" cy="60" rx="4" ry="3"/>',
  laz2: SUELO + '<circle class="a" cx="46" cy="46" r="22"/><path d="M68 50C90 52 96 70 108 78"/><path d="M40 66l6 6 6-6"/>',
  laz3: SUELO + '<path d="M86 28h10v50l-5 8-5-8z"/><path class="a" d="M86 42C62 40 40 56 14 52"/>',
  laz4: SUELO + '<circle class="a" cx="30" cy="34" r="12"/><path class="a" d="M30 12v6M30 50v6M8 34h6M46 34h6"/><path d="M92 22a16 16 0 1 0 14 26 14 14 0 0 1-14-26z"/>',
  // Desinfección solar
  sod1: '<path d="M52 8h16v10l8 12v50H44V30l8-12z"/><path class="a" d="M44 50h32M48 58q4-4 8 0t8 0 8 0"/>',
  sod2: SUELO + '<circle class="a" cx="30" cy="26" r="12"/><path class="a" d="M30 4v4M30 44v4M8 26h4M48 26h4"/><rect x="50" y="56" width="62" height="22" rx="8"/><path d="M44 62h6v10h-6z"/><path class="a" d="M58 68q4-4 8 0t8 0 8 0"/>',
  sod3: '<path d="M44 20h32l-4 58H48z"/><path class="a" d="M46 36h28M90 44l8 8 16-22"/>'
};

// Emblemas de las portadas de los libros
var EMBLEMAS = {
  agua: '<path d="M60 16C42 38 32 52 32 66a28 28 0 0 0 56 0c0-14-10-28-28-50z"/><path d="M44 68a16 16 0 0 0 16 16"/>',
  fuego: '<path d="M60 14c8 14 24 22 24 42a24 24 0 1 1-48 0c0-12 7-20 12-26 0 8 5 11 9 7 3-4 3-13 3-23z"/>',
  refugio: '<path d="M18 76L60 28l42 48"/><path d="M32 60v22h56V60"/><path d="M52 82V62h16v20"/>',
  plantas: '<path d="M26 78C26 42 54 22 92 22c0 38-20 66-66 56z"/><path d="M26 78L76 34"/>',
  caza: '<circle cx="60" cy="52" r="24"/><path d="M60 20v64M28 52h64"/>',
  salud: '<path d="M50 22h20v20h20v20H70v20H50V62H30V42h20z"/>',
  orienta: '<circle cx="60" cy="52" r="30"/><polygon points="60,30 68,52 60,74 52,52"/>'
};
