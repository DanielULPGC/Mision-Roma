// Las manos que construyeron la historia · Cuaderno común a los cinco capítulos y al pasaporte (v3.40)
// 1) Franja de fechas de cada capítulo. 2) «Explicar por qué»: la explicación de cada alumno, guardada solo en este navegador.
// Las fechas proceden de docs/matriz-evidencias.md. La predicción sigue sin guardarse ni corregirse; aquí solo se guarda el texto escrito.
window.CUADERNO = (() => {
  const MAX = 300;
  // franja: e = etapas (desde 0), t = fecha, n = qué es, c = color de la edad, f = aviso si la fecha queda fuera de la edad del capítulo
  const CAPS = {
    prehistoria: {
      clave: "lasManos.prehistoria.progreso",
      pie: "Entre la etapa 1 y la 2 pasa mucho más tiempo que entre todas las demás.",
      franja: [
        { e: [0], t: "Hace unos 1,76 millones de años", n: "Bifaces, de los más antiguos", c: "pre" },
        { e: [1], t: "Desde hace al menos 37 000 años hasta hace unos 27 000", n: "Manos en las cuevas", c: "pre" },
        { e: [2], t: "Hacia el 5300 a. C.", n: "Cerámica cardial", c: "pre" },
        { e: [3], t: "Hace entre 6000 y 5000 años", n: "Dólmenes de Antequera", c: "pre" },
        { e: [4], t: "Entre los siglos I-III y el XV", n: "Sociedad indígena de Gran Canaria", c: "ant", f: "En Europa ya era la Edad Antigua y, después, la Edad Media" }],
      saltos: { 4: "Damos un salto en el tiempo y en el espacio: de los dólmenes a Gran Canaria, donde la sociedad indígena vivió mucho después." },
      explica: { 4: { p: "¿Por qué el dibujo del papel no es igual que el de la pintadera?", w: ["sobresale", "hundido", "espejo"] } }
    },
    roma: {
      clave: "misionRoma.v3.progreso",
      pie: "Entre las etapas romanas y la de Canarias pasan más de mil años.",
      franja: [
        { e: [3], t: "Siglo I a. C.", n: "Vitruvio describe el corobate", c: "ant" },
        { e: [0, 1, 2], t: "Siglos I y II d. C.", n: "Acueductos del Imperio romano", c: "ant" },
        { e: [4], t: "Desde finales del siglo XV", n: "Reparto del agua en Canarias", c: "mod", f: "Edad Moderna y Edad Contemporánea" }],
      saltos: { 3: "Volvemos un poco atrás: al siglo I a. C., cuando Vitruvio escribió su libro." },
      explica: { 1: { p: "¿Por qué el agua se quedaba en el pilar y ahora llega a la ciudad?", w: ["altura", "bajar", "pendiente"] } }
    },
    media: {
      clave: "lasManos.edadMedia.progreso",
      pie: "Algunas técnicas duraron siglos y coincidieron en el tiempo.",
      franja: [
        { e: [0], t: "1068", n: "Astrolabio hecho en Toledo", c: "med" },
        { e: [1], t: "Siglos XI-XV", n: "Arcos románicos y góticos", c: "med" },
        { e: [2], t: "Siglos XIII-XV", n: "Rosetones góticos", c: "med" },
        { e: [3], t: "Siglos XIII-XV", n: "Alhambra nazarí", c: "med" },
        { e: [4], t: "1339", n: "Lanzarote, en una carta de Dulcert", c: "med" }],
      saltos: {},
      explica: {
        1: { p: "¿Por qué el arco en punta llega más alto que el redondo, si los apoyos son los mismos?", w: ["compás", "centro", "radio"] },
        4: { p: "¿Por qué el barco no siguió la línea recta del rumbo?", w: ["costa", "tierra", "Estrecho"] } }
    },
    moderna: {
      clave: "lasManos.edadModerna.progreso",
      pie: "Mira los números: el orden de las etapas no es el orden del tiempo.",
      franja: [
        { e: [1], t: "1435", n: "Alberti explica la perspectiva", c: "med", f: "Final de la Edad Media, según las fechas de la escuela" },
        { e: [0], t: "Agosto de 1492", n: "La flota de Colón en Canarias", c: "mod" },
        { e: [4], t: "Siglo XVI", n: "Ingenios de azúcar canarios", c: "mod" },
        { e: [2], t: "Finales del siglo XVI", n: "Ciudadela de Jaca", c: "mod" },
        { e: [3], t: "1735-1744", n: "Expedición al meridiano", c: "mod" }],
      saltos: { 4: "Volvemos atrás: del siglo XVIII, el de la expedición al meridiano, al siglo XVI." },
      explica: { 4: { p: "¿Por qué el molino gira más deprisa que la rueda grande?", w: ["dientes", "encajar", "vuelta"] } }
    },
    contemporanea: {
      clave: "lasManos.edadContemporanea.progreso",
      pie: "El faro se encendió tres años antes de que se terminara el puente.",
      franja: [
        { e: [0], t: "1849", n: "Ley del sistema métrico", c: "con" },
        { e: [2], t: "1890", n: "Faro de Maspalomas", c: "con" },
        { e: [1], t: "1893", n: "Puente de Vizcaya", c: "con" },
        { e: [3], t: "1900-2001", n: "Censos de Canarias", c: "con" },
        { e: [4], t: "2014", n: "Gorona del Viento", c: "con" }],
      saltos: { 2: "Volvemos tres años atrás: este faro se encendió en 1890, y el puente se terminó en 1893." },
      explica: {
        0: { p: "¿Por qué en la misma tela caben más varas que metros?", w: ["más corta", "medida", "largo"] },
        1: { p: "¿Por qué con las diagonales la viga ya no se tuerce?", w: ["triángulo", "cuadrado", "forma"] },
        2: { p: "¿Por qué con más haces el barco ve los destellos más seguidos?", w: ["vuelta", "haz", "segundos"] } }
    }
  };
  const nodo = (t, clase, texto) => { const e = document.createElement(t); if (clase) e.className = clase; if (texto !== undefined) e.textContent = texto; return e; };
  const claveDe = (C) => C.clave.replace(/progreso$/, "explicaciones");
  function leer(cap) { try { const o = JSON.parse(localStorage.getItem(claveDe(CAPS[cap])) || "{}"); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  // Devuelve false si el navegador no permite guardar
  function guardar(cap, i, texto) {
    const o = leer(cap), t = String(texto).slice(0, MAX); if (t.trim()) o[i] = t; else delete o[i];
    try { if (Object.keys(o).length) localStorage.setItem(claveDe(CAPS[cap]), JSON.stringify(o)); else localStorage.removeItem(claveDe(CAPS[cap])); return true; } catch (e) { return false; }
  }
  const texto = (o, i) => (typeof o[i] === "string" ? o[i].slice(0, MAX) : "");
  function lista(cap) { const o = leer(cap), X = CAPS[cap].explica; return Object.keys(X).map((i) => ({ i: +i, pregunta: X[i].p, texto: texto(o, i) })); }

  function franja(cap, actual) {
    const C = CAPS[cap], caja = nodo("figure", "franja-fechas"), ol = nodo("ol");
    ol.setAttribute("aria-label", "Etapas del capítulo, ordenadas en el tiempo"); ol.style.setProperty("--n", C.franja.length);
    for (const x of C.franja) {
      const li = nodo("li", "ff-" + x.c), num = x.e.map((k) => k + 1), et = num.length > 1 ? "Etapas " + num.slice(0, -1).join(", ") + " y " + num[num.length - 1] : "Etapa " + num[0];
      li.append(nodo("strong", "", x.t), nodo("span", "ff-etapa", et), nodo("span", "ff-que", x.n));
      if (x.f) li.append(nodo("span", "ff-fuera", x.f));
      if (x.e.includes(actual)) li.setAttribute("aria-current", "step");
      ol.append(li);
    }
    caja.append(ol, nodo("figcaption", "", "Fechas en orden, sin escala. " + C.pie));
    return caja;
  }

  const CSS = `
    .franja-fechas{margin:12px 0 4px}
    .franja-fechas ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:3px}
    .franja-fechas li{margin:0;padding:6px 7px 7px;background:#ece1c9;border-top:8px solid #8a7350;font-size:.8rem;line-height:1.3;color:#2b211a}
    .franja-fechas li>*{display:block} .franja-fechas strong{font-family:var(--serif);font-size:.92rem;line-height:1.2;overflow-wrap:break-word}
    .franja-fechas .ff-etapa{margin-top:3px;font-weight:700;color:#6b1f17} .franja-fechas .ff-fuera{margin-top:4px;padding-top:3px;border-top:1px dashed #7c4a1e;font-style:italic}
    .franja-fechas .ff-pre{border-top-color:#7d6a58} .franja-fechas .ff-ant{border-top-color:#b5613a} .franja-fechas .ff-med{border-top-color:#c9a94f} .franja-fechas .ff-mod{border-top-color:#7d9b58} .franja-fechas .ff-con{border-top-color:#3f9db6}
    .franja-fechas li[aria-current]{background:#fffaf0;box-shadow:inset 0 0 0 2px #6b1f17}
    .franja-fechas figcaption{margin-top:5px;font-size:.84rem;color:#55463a}
    .salto{margin:8px 0;padding:6px 10px;background:#dcebf2;border-left:4px solid #075985;color:#2b211a;font-weight:600}
    @media (min-width:700px){ .tarjeta:has(.franja-fechas){max-width:820px} }
    #panel-contexto .franja-fechas figcaption,#panel-contexto .franja-fechas li:not([aria-current]) :is(.ff-que,.ff-fuera){display:none}
    @media (max-width:699px),(max-height:520px){ #inicio .tarjeta{display:flex;flex-direction:column} #inicio .franja-fechas{order:1} }   /* en el móvil, primero los botones */
    @media (max-width:699px){
      .franja-fechas ol{grid-template-columns:1fr} .franja-fechas li{border-top:0;border-left:8px solid #8a7350;padding:4px 8px}
      .franja-fechas .ff-pre{border-left-color:#7d6a58} .franja-fechas .ff-ant{border-left-color:#b5613a} .franja-fechas .ff-med{border-left-color:#c9a94f} .franja-fechas .ff-mod{border-left-color:#7d9b58} .franja-fechas .ff-con{border-left-color:#3f9db6}
      .franja-fechas :is(.ff-etapa,.ff-que){display:inline;margin:0} .franja-fechas .ff-etapa::after{content:" · "}
      #panel-contexto .franja-fechas li:not([aria-current]) .ff-etapa::after{display:none}
      #panel-contexto .franja-fechas li:not([aria-current]) strong{display:inline;margin-right:8px}
    }
    #panel-explicar textarea{display:block;width:100%;min-height:104px;margin:4px 0;padding:8px 10px;font:inherit;font-size:1rem;line-height:1.4;color:#2b211a;background:#fffaf0;border:1px solid #6b6254;border-radius:6px;resize:vertical}
    #panel-explicar textarea:focus-visible{outline:3px solid #0369a1;outline-offset:2px}
    #panel-explicar label{font-weight:700} #panel-explicar .cuenta{margin:0;text-align:right;font-size:.8rem;color:#55463a}
    #panel-explicar .aviso{background:#ece1c9;border-left:4px solid #7c4a1e;padding:7px 10px;font-size:.86rem}
    #panel-explicar .guardado{min-height:1.4em;margin:2px 0;font-weight:700;color:#14532d} #panel-explicar .guardado.mal{color:#991b1b}`;

  // Monta la franja, el botón y el panel en un capítulo. g: { actual(), hechas(), idea(), abrir(id), puede() }
  function montar(cap, g) {
    const C = CAPS[cap], $ = (id) => document.getElementById(id);
    document.head.append(nodo("style", "", CSS));
    $("inicio").querySelector(".botones").before(franja(cap, -1));
    const zona = nodo("div"); $("t-contexto").after(zona);
    const boton = nodo("button", "", "Explicar por qué"); boton.type = "button"; boton.id = "btn-explicar"; boton.hidden = true; $("btn-saber").after(boton);
    const panel = nodo("section", "panel"); panel.id = "panel-explicar"; panel.hidden = true;
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-labelledby", "t-explicar");
    panel.innerHTML = `<div class="tarjeta"><p class="antetitulo">Predigo, observo y explico</p><h2 id="t-explicar"></h2><p id="ex-idea"></p>
      <label for="ex-texto">Escríbelo con tus palabras</label><p id="ex-ayuda"></p><textarea id="ex-texto" maxlength="${MAX}" aria-describedby="ex-ayuda ex-aviso"></textarea><p class="cuenta" id="ex-cuenta"></p>
      <p class="guardado" id="ex-guardado" role="status"></p>
      <p class="aviso" id="ex-aviso">Es opcional, no lleva nota y puedes cambiarlo cuando quieras. Se guarda solo en este navegador, con tu pasaporte, y tu docente lo leerá si se lo entregas. Otras personas que usen este equipo podrían verlo: no escribas nombres ni datos personales.</p>
      <div class="botones"><button type="button" class="principal" data-cerrar>Volver a la actividad</button><button type="button" id="ex-borrar">Borrar lo que he escrito</button></div></div>`;
    $("panel-contexto").after(panel);
    let i = -1; const area = $("ex-texto");
    const pintar = () => { $("ex-cuenta").textContent = area.value.length + " de " + MAX + " caracteres"; $("ex-borrar").hidden = !area.value; };
    const avisar = (t, mal) => { const e = $("ex-guardado"); if (e.textContent !== t) e.textContent = t; e.classList.toggle("mal", !!mal); };
    function anotar() {
      pintar();
      if (!g.puede()) avisar("El pasaporte ha cambiado en otra pestaña: no se ha guardado.", true);
      else if (!guardar(cap, i, area.value)) avisar("Este navegador no permite guardar. Copia tu explicación en el cuaderno.", true);
      else avisar(area.value.trim() ? "Guardado en tu pasaporte." : "");
      refrescar();
    }
    area.addEventListener("input", anotar);
    $("ex-borrar").addEventListener("click", () => { area.value = ""; anotar(); avisar("Borrado."); area.focus(); });
    boton.addEventListener("click", () => {
      i = g.actual(); const X = C.explica[i]; if (!X) return;
      const idea = g.idea(); $("t-explicar").textContent = X.p; $("ex-idea").textContent = idea ? "Antes de comprobarlo pensabas: «" + idea + "»." : ""; $("ex-idea").hidden = !idea;
      $("ex-ayuda").textContent = "Estas palabras te pueden ayudar: " + X.w.join(", ") + ".";
      area.value = texto(leer(cap), i); pintar(); avisar(""); g.abrir("panel-explicar");
    });
    function refrescar() {
      const k = g.actual(), v = !!C.explica[k] && !!g.hechas()[k];
      boton.hidden = !v; if (v) boton.textContent = texto(leer(cap), k) ? "Mi explicación ✓" : "Explicar por qué";
    }
    function contexto(k) { zona.replaceChildren(franja(cap, k)); if (C.saltos[k]) zona.prepend(nodo("p", "salto", C.saltos[k])); }
    return { refrescar, contexto };
  }
  return { ORDEN: Object.keys(CAPS), CAPS, MAX, lista, guardar, montar };
})();
