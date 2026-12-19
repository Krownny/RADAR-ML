/* =====================================================================
   RADAR ML · Vistas (cada pantalla de la aplicación)
   Cada vista devuelve { titulo, html, despues } donde "despues" es una
   función opcional que se ejecuta cuando la pantalla ya está dibujada.
   ===================================================================== */
window.RADAR = window.RADAR || {};

(function () {
  const U = RADAR.util;
  const P = RADAR.puntaje;
  const S = () => RADAR.store;

  RADAR.estado = RADAR.estado || {
    busqueda: { texto: '', categoria: '', competencia: '', minimo: 0, precioMax: '', origen: '', orden: 'potencial' },
    ranking: { col: 'total', dir: -1 }
  };

  /* ------------------------------------------------------------------
     Componentes reutilizables
     ------------------------------------------------------------------ */
  const cat = c => RADAR.CATEGORIAS[c] || RADAR.CATEGORIAS['Otros'];
  const conPuntaje = lista => lista.map(p => ({ p, s: P.calcular(p) }));
  const link = p => `#/producto/${encodeURIComponent(p.id)}`;
  const esOportunidadDemanda = s => s.porClave.demanda.puntaje >= 55 && s.porClave.competencia.puntaje >= 55;

  function foto(p, tam) {
    tam = tam || 'md';
    if (p.foto && /^data:image\//.test(p.foto)) {
      return `<div class="foto foto-${tam}"><img src="${p.foto}" alt="${U.esc(p.nombre)}"></div>`;
    }
    const c = cat(p.categoria);
    return `<div class="foto foto-${tam}" style="background:linear-gradient(135deg,${c.color[0]},${c.color[1]})">
      <span class="foto-icono">${U.esc(p.icono || c.icono)}</span>
      ${tam !== 'xs' ? '<span class="foto-nota">Imagen ilustrativa</span>' : ''}
    </div>`;
  }

  function etiqueta(p) {
    return p.demo
      ? '<span class="tag tag-demo" title="Dato inventado para demostración">DEMO · ficticio</span>'
      : '<span class="tag tag-manual" title="Producto cargado manualmente por vos">Cargado por vos</span>';
  }

  function textoVendedores(v) {
    v = Number(v) || 0;
    return v === 0 ? 'Sin vendedores' : v === 1 ? '1 vendedor' : `${U.num(v)} vendedores`;
  }

  function nivelCompetencia(v) {
    if (v <= 3) return { txt: 'Nula o casi nula', cls: 'ok' };
    if (v <= 20) return { txt: 'Baja', cls: 'ok' };
    if (v <= 100) return { txt: 'Media', cls: 'mid' };
    return { txt: 'Alta', cls: 'bad' };
  }

  function insignia(s) {
    return `<div class="insignia n-${s.nivel.clase}" title="Potencial comercial: ${s.total}/100 (${s.nivel.nombre})">
      <b>${s.total}</b><span>${s.nivel.nombre}</span></div>`;
  }

  function tarjeta(p, extra) {
    const s = P.calcular(p);
    return `<a class="tarjeta" href="${link(p)}">
      <div class="tarjeta-foto">${foto(p)}${insignia(s)}</div>
      <div class="tarjeta-cuerpo">
        <div class="fila-tags">${etiqueta(p)}<span class="tag tag-cat">${U.esc(p.categoria)}</span></div>
        <h3>${U.esc(p.nombre)}</h3>
        <div class="precio">${U.ars(p.precio)} <small>precio estimado</small></div>
        <div class="meta">
          <span title="Vendedores en Argentina">👥 ${textoVendedores(p.vendedores)}</span>
          <span title="Búsquedas mensuales estimadas">🔎 ${U.num(p.busquedas)}/mes</span>
        </div>
        ${extra || ''}
      </div>
    </a>`;
  }

  function grilla(lista, extraFn, vacioMsg) {
    if (!lista.length) return vacio(vacioMsg || 'No hay productos que cumplan estos criterios.');
    return `<div class="grilla">${lista.map(p => tarjeta(p, extraFn && extraFn(p))).join('')}</div>`;
  }

  function vacio(msg, accion) {
    return `<div class="vacio"><div class="vacio-icono">🔭</div><p>${msg}</p>${accion || ''}</div>`;
  }

  function encabezado(titulo, subtitulo, acciones) {
    return `<div class="encabezado">
      <div><h1>${titulo}</h1>${subtitulo ? `<p>${subtitulo}</p>` : ''}</div>
      ${acciones ? `<div class="encabezado-acciones">${acciones}</div>` : ''}
    </div>`;
  }

  function aviso(texto, tipo) {
    return `<div class="aviso aviso-${tipo || 'info'}">${texto}</div>`;
  }

  function medidor(s) {
    const largo = Math.PI * 80;
    const off = largo * (1 - s.total / 100);
    return `<svg viewBox="0 0 200 120" class="medidor n-${s.nivel.clase}" role="img" aria-label="Potencial ${s.total} de 100">
      <path d="M20 100 A80 80 0 0 1 180 100" class="m-fondo"/>
      <path d="M20 100 A80 80 0 0 1 180 100" class="m-valor" stroke-dasharray="${largo}" stroke-dashoffset="${off}"/>
      <text x="100" y="88" class="m-num">${s.total}</text>
      <text x="100" y="112" class="m-lbl">de 100</text>
    </svg>`;
  }

  function barrasPaises(t) {
    t = t || {};
    const max = Math.max(150, ...['br', 'us', 'cn'].map(k => Math.abs(Number(t[k]) || 0)));
    return `<div class="paises">${['br', 'us', 'cn'].map(k => {
      const pa = RADAR.PAISES[k]; const val = Number(t[k]) || 0;
      return `<div class="pais-fila">
        <span class="pais-chip" style="--c:${pa.color}">${pa.corto}</span>
        <span class="pais-nombre">${pa.nombre}</span>
        <div class="barra barra-fina"><i style="width:${Math.max(0, val) / max * 100}%;background:${pa.color}"></i></div>
        <b class="${val < 0 ? 'neg' : ''}">${U.pct(val)}</b>
      </div>`;
    }).join('')}</div>`;
  }

  /* ------------------------------------------------------------------
     1. PANEL PRINCIPAL
     ------------------------------------------------------------------ */
  function panel() {
    const todos = conPuntaje(S().todos());
    const orden = [...todos].sort((a, b) => b.s.total - a.s.total);
    const prom = todos.length ? Math.round(todos.reduce((a, x) => a + x.s.total, 0) / todos.length) : 0;
    const sinV = todos.filter(x => x.p.vendedores <= 3).length;
    const demBaja = todos.filter(x => esOportunidadDemanda(x.s)).length;
    const exc = todos.filter(x => x.s.total >= 80).length;
    const mejor = orden[0];

    // Potencial por categoría
    const grupos = {};
    todos.forEach(x => { (grupos[x.p.categoria] = grupos[x.p.categoria] || []).push(x.s.total); });
    const cats = Object.entries(grupos)
      .map(([c, arr]) => ({ c, prom: arr.reduce((a, b) => a + b, 0) / arr.length, n: arr.length }))
      .sort((a, b) => b.prom - a.prom);

    // Distribución por nivel
    const dist = P.NIVELES.map(n => ({ n, cant: todos.filter(x => x.s.nivel.clase === n.clase).length }));

    // País líder de cada producto
    const lider = { br: 0, us: 0, cn: 0 };
    todos.forEach(x => {
      const t = x.p.tendencias || {};
      const k = ['br', 'us', 'cn'].sort((a, b) => (Number(t[b]) || 0) - (Number(t[a]) || 0))[0];
      lider[k]++;
    });

    const kpi = (icono, valor, nombre, detalle, href) => `
      <a class="kpi" href="${href}"><div class="kpi-icono">${icono}</div>
        <div><div class="kpi-valor">${valor}</div><div class="kpi-nombre">${nombre}</div><div class="kpi-detalle">${detalle}</div></div></a>`;

    const html = `
      ${encabezado('Panel principal', 'Resumen de las oportunidades detectadas para vender en Argentina.',
        `<a class="btn btn-primario" href="#/agregar">＋ Agregar producto</a>`)}

      <div class="kpis">
        ${kpi('🎯', todos.length, 'Productos analizados', `${S().manuales().length} cargados por vos`, '#/buscar')}
        ${kpi('⭐', exc, 'Oportunidades excelentes', 'Potencial de 80 o más', '#/ranking')}
        ${kpi('🏝️', sinV, 'Sin vendedores', '3 vendedores o menos', '#/sin-vendedores')}
        ${kpi('🔥', demBaja, 'Alta demanda / baja competencia', 'Demanda y competencia ≥ 55 pts', '#/demanda')}
        ${kpi('📊', prom, 'Potencial promedio', 'Sobre 100 puntos', '#/ranking')}
      </div>

      <div class="panel-grid">
        ${mejor ? `<section class="caja destacado">
          <div class="caja-titulo">🏆 Mejor oportunidad del momento</div>
          <div class="destacado-cuerpo">
            ${foto(mejor.p, 'lg')}
            <div class="destacado-info">
              <div class="fila-tags">${etiqueta(mejor.p)}<span class="tag tag-cat">${U.esc(mejor.p.categoria)}</span></div>
              <h2>${U.esc(mejor.p.nombre)}</h2>
              <p>${U.esc(mejor.p.descripcion)}</p>
              <div class="destacado-datos">
                <div><small>Precio estimado</small><b>${U.ars(mejor.p.precio)}</b></div>
                <div><small>Competencia</small><b>${textoVendedores(mejor.p.vendedores)}</b></div>
                <div><small>Ganancia/unidad</small><b>${U.ars(mejor.s.ganancia)}</b></div>
              </div>
              <a class="btn btn-primario" href="${link(mejor.p)}">Ver ficha completa →</a>
            </div>
            <div class="destacado-medidor">${medidor(mejor.s)}<div class="nivel-txt n-${mejor.s.nivel.clase}">${mejor.s.nivel.nombre}</div></div>
          </div>
        </section>` : ''}

        <section class="caja">
          <div class="caja-titulo">Top 5 oportunidades <a href="#/ranking" class="caja-link">Ver ranking →</a></div>
          <ol class="top-lista">
            ${orden.slice(0, 5).map((x, i) => `
              <li><a href="${link(x.p)}">
                <span class="top-pos">${i + 1}</span>${foto(x.p, 'xs')}
                <span class="top-nombre">${U.esc(x.p.nombre)}<small>${U.esc(x.p.categoria)} · ${textoVendedores(x.p.vendedores)}</small></span>
                ${insignia(x.s)}
              </a></li>`).join('')}
          </ol>
        </section>

        <section class="caja">
          <div class="caja-titulo">Potencial promedio por categoría</div>
          <div class="barras-cat">
            ${cats.map(c => `<div class="bc-fila">
              <span class="bc-nombre">${cat(c.c).icono} ${U.esc(c.c)} <small>(${c.n})</small></span>
              <div class="barra"><i class="n-bg-${P.nivel(Math.round(c.prom)).clase}" style="width:${c.prom}%"></i></div>
              <b>${Math.round(c.prom)}</b></div>`).join('')}
          </div>
        </section>

        <section class="caja">
          <div class="caja-titulo">Distribución del potencial</div>
          <div class="dist-barra">
            ${dist.filter(d => d.cant).map(d => `<i class="n-bg-${d.n.clase}" style="flex:${d.cant}" title="${d.n.nombre}: ${d.cant}"></i>`).join('')}
          </div>
          <ul class="dist-leyenda">
            ${dist.map(d => `<li><span class="punto n-bg-${d.n.clase}"></span>${d.n.nombre} <small>(${d.n.min}+)</small><b>${d.cant}</b></li>`).join('')}
          </ul>
          <div class="caja-titulo caja-sub">¿Dónde crece más cada producto?</div>
          <div class="paises-lider">
            ${['br', 'us', 'cn'].map(k => `<a href="#/internacional/${k}" class="pl-item" style="--c:${RADAR.PAISES[k].color}">
              <span class="pais-chip" style="--c:${RADAR.PAISES[k].color}">${RADAR.PAISES[k].corto}</span>
              <b>${lider[k]}</b><small>${RADAR.PAISES[k].nombre}</small></a>`).join('')}
          </div>
        </section>
      </div>`;
    return { titulo: 'Panel principal', html };
  }

  /* ------------------------------------------------------------------
     2. BUSCADOR DE OPORTUNIDADES
     ------------------------------------------------------------------ */
  function filtrar(e) {
    let l = conPuntaje(S().todos());
    if (e.texto) {
      const t = U.normalizar(e.texto);
      const cxTexto = cx => cx ? [cx.compradores, cx.necesidad, ...(cx.usos || []), ...(cx.aFavor || []), ...(cx.enContra || [])].join(' ') : '';
      l = l.filter(x => U.normalizar(`${x.p.nombre} ${x.p.descripcion} ${x.p.categoria} ${cxTexto(x.p.contexto)}`).includes(t));
    }
    if (e.categoria) l = l.filter(x => x.p.categoria === e.categoria);
    if (e.competencia) {
      const lim = { nula: [0, 3], baja: [0, 20], media: [21, 100], alta: [101, Infinity] }[e.competencia];
      l = l.filter(x => x.p.vendedores >= lim[0] && x.p.vendedores <= lim[1]);
    }
    if (Number(e.minimo) > 0) l = l.filter(x => x.s.total >= Number(e.minimo));
    if (Number(e.precioMax) > 0) l = l.filter(x => x.p.precio <= Number(e.precioMax));
    if (e.origen === 'demo') l = l.filter(x => x.p.demo);
    if (e.origen === 'manual') l = l.filter(x => !x.p.demo);
    const ord = {
      potencial: (a, b) => b.s.total - a.s.total,
      demanda: (a, b) => b.p.busquedas - a.p.busquedas,
      competencia: (a, b) => a.p.vendedores - b.p.vendedores,
      margen: (a, b) => b.s.margen - a.s.margen,
      'precio-asc': (a, b) => a.p.precio - b.p.precio,
      'precio-desc': (a, b) => b.p.precio - a.p.precio
    }[e.orden] || ((a, b) => b.s.total - a.s.total);
    return l.sort(ord).map(x => x.p);
  }

  function buscar() {
    const e = RADAR.estado.busqueda;
    const opcionesCat = Object.keys(RADAR.CATEGORIAS)
      .map(c => `<option value="${c}" ${e.categoria === c ? 'selected' : ''}>${c}</option>`).join('');
    const sel = (v, actual) => (v === actual ? 'selected' : '');

    const html = `
      ${encabezado('Buscador de oportunidades', 'Filtrá por categoría, competencia, precio y potencial comercial.')}
      <div class="caja filtros">
        <div class="buscador-grande">
          <span>🔎</span>
          <input id="f-texto" type="search" placeholder="Buscá por nombre, descripción o categoría… (ej: mate, mascotas, cocina)" value="${U.esc(e.texto)}">
        </div>
        <div class="filtros-fila">
          <label>Categoría<select id="f-categoria"><option value="">Todas</option>${opcionesCat}</select></label>
          <label>Competencia
            <select id="f-competencia">
              <option value="">Cualquiera</option>
              <option value="nula" ${sel('nula', e.competencia)}>Nula (0 a 3 vendedores)</option>
              <option value="baja" ${sel('baja', e.competencia)}>Baja (hasta 20)</option>
              <option value="media" ${sel('media', e.competencia)}>Media (21 a 100)</option>
              <option value="alta" ${sel('alta', e.competencia)}>Alta (más de 100)</option>
            </select></label>
          <label>Precio máximo (ARS)<input id="f-precio" type="number" min="0" step="1000" placeholder="Sin límite" value="${U.esc(e.precioMax)}"></label>
          <label>Origen
            <select id="f-origen">
              <option value="">Todos</option>
              <option value="demo" ${sel('demo', e.origen)}>Solo demo (ficticios)</option>
              <option value="manual" ${sel('manual', e.origen)}>Solo cargados por vos</option>
            </select></label>
          <label>Ordenar por
            <select id="f-orden">
              <option value="potencial" ${sel('potencial', e.orden)}>Mayor potencial</option>
              <option value="demanda" ${sel('demanda', e.orden)}>Mayor demanda</option>
              <option value="competencia" ${sel('competencia', e.orden)}>Menor competencia</option>
              <option value="margen" ${sel('margen', e.orden)}>Mayor margen</option>
              <option value="precio-asc" ${sel('precio-asc', e.orden)}>Precio: menor a mayor</option>
              <option value="precio-desc" ${sel('precio-desc', e.orden)}>Precio: mayor a menor</option>
            </select></label>
          <label class="f-rango">Potencial mínimo: <b id="f-minimo-val">${e.minimo}</b>
            <input id="f-minimo" type="range" min="0" max="100" step="5" value="${e.minimo}"></label>
        </div>
        <div class="filtros-pie"><span id="f-cantidad"></span><button class="btn btn-texto" id="f-limpiar">Limpiar filtros</button></div>
      </div>
      <div id="resultados"></div>`;

    function pintar() {
      const lista = filtrar(e);
      document.getElementById('f-cantidad').textContent = `${lista.length} ${lista.length === 1 ? 'resultado' : 'resultados'}`;
      document.getElementById('resultados').innerHTML = grilla(lista, null,
        'No encontramos productos con esos filtros. Probá ampliar la búsqueda o <a href="#/agregar">agregá un producto propio</a>.');
    }

    function despues() {
      const enlazar = (id, campo, ev) => {
        const el = document.getElementById(id);
        el.addEventListener(ev || 'input', () => {
          e[campo] = el.value;
          if (id === 'f-minimo') document.getElementById('f-minimo-val').textContent = el.value;
          pintar();
        });
      };
      enlazar('f-texto', 'texto');
      enlazar('f-categoria', 'categoria', 'change');
      enlazar('f-competencia', 'competencia', 'change');
      enlazar('f-precio', 'precioMax');
      enlazar('f-origen', 'origen', 'change');
      enlazar('f-orden', 'orden', 'change');
      enlazar('f-minimo', 'minimo');
      document.getElementById('f-limpiar').addEventListener('click', () => {
        Object.assign(e, { texto: '', categoria: '', competencia: '', minimo: 0, precioMax: '', origen: '', orden: 'potencial' });
        RADAR.render();
      });
      pintar();
      const t = document.getElementById('f-texto');
      if (e.texto) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); }
    }
    return { titulo: 'Buscador', html, despues };
  }

  /* ------------------------------------------------------------------
     3. SIN VENDEDORES EN ARGENTINA
     ------------------------------------------------------------------ */
  function sinVendedores() {
    const lista = conPuntaje(S().todos())
      .filter(x => x.p.vendedores <= 3)
      .sort((a, b) => a.p.vendedores - b.p.vendedores || b.s.total - a.s.total)
      .map(x => x.p);
    const html = `
      ${encabezado('Productos que (aparentemente) nadie vende', 'Productos con 0 a 3 vendedores en Argentina. Ser de los primeros puede ser una gran ventaja.')}
      ${aviso('💡 <b>Ojo:</b> que nadie lo venda puede ser una oportunidad… o una señal de que hay trabas (importación, certificaciones, poca demanda). Revisá el <b>Contexto del mercado argentino</b> de cada ficha.', 'info')}
      ${grilla(lista, p => p.vendedores === 0
        ? '<div class="chip chip-ok">🚀 Nadie lo vende todavía</div>'
        : `<div class="chip chip-mid">Solo ${textoVendedores(p.vendedores).toLowerCase()}</div>`)}`;
    return { titulo: 'Sin vendedores', html };
  }

  /* ------------------------------------------------------------------
     4. ALTA DEMANDA Y POCA COMPETENCIA
     ------------------------------------------------------------------ */
  function demanda() {
    const lista = conPuntaje(S().todos())
      .filter(x => esOportunidadDemanda(x.s))
      .sort((a, b) => (b.p.busquedas / (b.p.vendedores + 1)) - (a.p.busquedas / (a.p.vendedores + 1)))
      .map(x => x.p);
    const html = `
      ${encabezado('Mucha demanda, poca competencia', 'Productos con puntaje de demanda y de competencia de 55 o más. Ordenados por búsquedas por vendedor.')}
      ${aviso('📐 <b>Búsquedas por vendedor</b> = búsquedas mensuales ÷ (vendedores + 1). Cuanto más alto, más compradores potenciales hay para cada vendedor.', 'info')}
      ${grilla(lista, p => `<div class="chip chip-ok">≈ ${U.num(p.busquedas / (p.vendedores + 1))} búsquedas por vendedor</div>`)}`;
    return { titulo: 'Alta demanda / baja competencia', html };
  }

  /* ------------------------------------------------------------------
     5. TENDENCIAS INTERNACIONALES
     ------------------------------------------------------------------ */
  function internacional(pais) {
    if (!RADAR.PAISES[pais]) pais = 'br';
    const pa = RADAR.PAISES[pais];
    const lista = S().todos()
      .filter(p => (Number((p.tendencias || {})[pais]) || 0) >= 50)
      .sort((a, b) => (b.tendencias[pais] || 0) - (a.tendencias[pais] || 0));
    const html = `
      ${encabezado('Tendencias internacionales', 'Productos populares afuera que podrían llegar (o ya están llegando) a Argentina.')}
      <div class="pestanas">
        ${Object.entries(RADAR.PAISES).map(([k, v]) => `
          <a href="#/internacional/${k}" class="pestana ${k === pais ? 'activa' : ''}" style="--c:${v.color}">
            <span class="pais-chip" style="--c:${v.color}">${v.corto}</span> ${v.nombre}</a>`).join('')}
      </div>
      ${aviso(`🌎 Productos con un crecimiento anual de ventas de <b>+50% o más en ${pa.nombre}</b>, ordenados de mayor a menor. <b>Datos ficticios de demostración.</b>`, 'info')}
      ${grilla(lista, p => `<div class="chip" style="--c:${pa.color}"><span class="pais-chip" style="--c:${pa.color}">${pa.corto}</span> ${U.pct(p.tendencias[pais])} en ${pa.nombre} · en AR: ${textoVendedores(p.vendedores).toLowerCase()}</div>`,
        `No hay productos con fuerte crecimiento en ${pa.nombre}.`)}`;
    return { titulo: `Tendencias · ${pa.nombre}`, html };
  }

  /* ------------------------------------------------------------------
     6. RANKING
     ------------------------------------------------------------------ */
  function ranking() {
    const r = RADAR.estado.ranking;
    const filas = conPuntaje(S().todos()).map(x => ({
      ...x,
      tendProm: ((Number(x.p.tendencias?.br) || 0) + (Number(x.p.tendencias?.us) || 0) + (Number(x.p.tendencias?.cn) || 0)) / 3
    }));
    const valor = {
      total: x => x.s.total, nombre: x => U.normalizar(x.p.nombre), categoria: x => U.normalizar(x.p.categoria),
      precio: x => x.p.precio, busquedas: x => x.p.busquedas, vendedores: x => x.p.vendedores,
      margen: x => x.s.margen, tendencia: x => x.tendProm
    };
    const f = valor[r.col] || valor.total;
    filas.sort((a, b) => { const va = f(a), vb = f(b); return (va > vb ? 1 : va < vb ? -1 : 0) * r.dir; });
    const pos = conPuntaje(S().todos()).sort((a, b) => b.s.total - a.s.total).map(x => x.p.id);

    const th = (col, txt, cls) => `<th class="${cls || ''} ordenable ${r.col === col ? 'activo' : ''}" data-col="${col}">
      ${txt}<span class="flecha">${r.col === col ? (r.dir === 1 ? '▲' : '▼') : '↕'}</span></th>`;

    const html = `
      ${encabezado('Ranking de oportunidades', 'Hacé clic en el título de una columna para ordenar. Clic en una fila para ver la ficha.')}
      <div class="caja tabla-caja">
        <table class="tabla">
          <thead><tr>
            <th class="num">#</th>${th('nombre', 'Producto')}${th('categoria', 'Categoría')}
            ${th('precio', 'Precio est.', 'num')}${th('busquedas', 'Búsquedas/mes', 'num')}
            ${th('vendedores', 'Vendedores', 'num')}${th('margen', 'Margen', 'num')}
            ${th('tendencia', 'Tend. intl.', 'num')}${th('total', 'Potencial', 'num')}
          </tr></thead>
          <tbody>
            ${filas.map(x => `<tr data-href="${link(x.p)}">
              <td class="num pos">${pos.indexOf(x.p.id) + 1}</td>
              <td><div class="celda-prod">${foto(x.p, 'xs')}<div><b>${U.esc(x.p.nombre)}</b>${etiqueta(x.p)}</div></div></td>
              <td>${U.esc(x.p.categoria)}</td>
              <td class="num">${U.ars(x.p.precio)}</td>
              <td class="num">${U.num(x.p.busquedas)}</td>
              <td class="num"><span class="comp-${nivelCompetencia(x.p.vendedores).cls}">${U.num(x.p.vendedores)}</span></td>
              <td class="num">${U.dec(x.s.margen * 100, 0)}%</td>
              <td class="num">${U.pct(x.tendProm)}</td>
              <td class="num">${insignia(x.s)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    function despues() {
      document.querySelectorAll('.tabla th.ordenable').forEach(el => el.addEventListener('click', () => {
        const col = el.dataset.col;
        if (r.col === col) r.dir *= -1;
        else { r.col = col; r.dir = (col === 'nombre' || col === 'categoria' || col === 'vendedores') ? 1 : -1; }
        RADAR.render({ mantenerScroll: true });
      }));
      document.querySelectorAll('.tabla tbody tr').forEach(tr => tr.addEventListener('click', () => { location.hash = tr.dataset.href; }));
    }
    return { titulo: 'Ranking', html, despues };
  }

  /* ------------------------------------------------------------------
     7. FICHA DE PRODUCTO
     ------------------------------------------------------------------ */
  function desglose(s, compacto) {
    return `<div class="desglose ${compacto ? 'compacto' : ''}">
      ${s.componentes.map(c => `
        <div class="comp">
          <div class="comp-cab">
            <span class="comp-nombre">${c.icono} ${c.nombre}</span>
            <span class="comp-peso">peso ${Math.round(c.peso * 100)}%</span>
          </div>
          <div class="comp-dato">${U.esc(c.dato)}</div>
          <div class="barra"><i class="n-bg-${P.nivel(Math.round(c.puntaje)).clase}" style="width:${c.puntaje}%"></i></div>
          <div class="comp-nums"><span>Puntaje: <b>${U.dec(c.puntaje)}</b> / 100</span><span>Aporta: <b>${U.dec(c.aporte)}</b> pts</span></div>
          ${compacto ? '' : `<p class="comp-exp">${U.esc(c.explicacion)}</p><div class="comp-formula"><span>Cálculo:</span> ${U.esc(c.formula)}</div>`}
        </div>`).join('')}
      <div class="desglose-total">
        <span>${s.componentes.map(c => U.dec(c.aporte)).join(' + ')} = ${U.dec(s.suma)}</span>
        <b>Potencial: ${s.total} / 100 · ${s.nivel.nombre}</b>
      </div>
    </div>`;
  }

  function producto(id) {
    const p = S().obtener(id);
    if (!p) return noEncontrado();
    const s = P.calcular(p);
    const nc = nivelCompetencia(p.vendedores);
    const cx = p.contexto || {};
    const lista = arr => (arr && arr.length) ? `<ul>${arr.map(t => `<li>${U.esc(t)}</li>`).join('')}</ul>` : '<p class="suave">Sin información cargada.</p>';
    const parrafo = t => t ? `<p>${U.esc(t)}</p>` : '<p class="suave">Sin información cargada.</p>';

    const html = `
      <div class="migas"><a href="javascript:history.back()">← Volver</a></div>
      ${p.demo ? aviso('🧪 <b>Producto de demostración.</b> Todos los datos de esta ficha son ficticios y sirven solo para mostrar cómo funciona RADAR ML.', 'demo')
               : aviso(`✍️ <b>Producto cargado por vos</b> el ${U.fecha(p.fechaCarga)}. Los datos son tus estimaciones.`, 'manual')}

      <section class="caja ficha-cab">
        ${foto(p, 'xl')}
        <div class="ficha-info">
          <div class="fila-tags">${etiqueta(p)}<span class="tag tag-cat">${cat(p.categoria).icono} ${U.esc(p.categoria)}</span></div>
          <h1>${U.esc(p.nombre)}</h1>
          <p class="ficha-desc">${U.esc(p.descripcion) || '<span class="suave">Sin descripción.</span>'}</p>
          <div class="ficha-datos">
            <div class="dato"><small>Precio estimado de venta</small><b>${U.ars(p.precio)}</b></div>
            <div class="dato"><small>Costo estimado</small><b>${U.ars(p.costo)}</b></div>
            <div class="dato"><small>Ganancia por unidad</small><b class="${s.ganancia < 0 ? 'neg' : 'pos'}">${U.ars(s.ganancia)}</b></div>
            <div class="dato"><small>Búsquedas mensuales</small><b>${U.num(p.busquedas)}</b></div>
            <div class="dato"><small>Competencia en Argentina</small><b class="comp-${nc.cls}">${textoVendedores(p.vendedores)}</b><em>${nc.txt}</em></div>
            <div class="dato"><small>Margen neto</small><b>${U.dec(s.margen * 100)}%</b><em>tras ${Math.round(P.COMISION_ML * 100)}% de comisión estimada</em></div>
          </div>
          ${!p.demo ? `<div class="ficha-acciones">
            <a class="btn" href="#/editar/${encodeURIComponent(p.id)}">✏️ Editar</a>
            <button class="btn btn-peligro" id="btn-eliminar">🗑️ Eliminar</button></div>` : ''}
        </div>
        <div class="ficha-medidor">
          <div class="caja-titulo">Potencial comercial</div>
          ${medidor(s)}
          <div class="nivel-txt n-${s.nivel.clase}">${s.nivel.nombre}</div>
          <p class="suave">${s.nivel.descripcion}</p>
          <a href="#desglose" class="btn btn-texto" id="ir-desglose">¿Cómo se calcula? ↓</a>
        </div>
      </section>

      <div class="ficha-grid">
        <section class="caja contexto">
          <div class="caja-titulo">📍 Contexto del mercado argentino</div>
          <div class="cx-grid">
            <div class="cx"><h4>👤 ¿Quién podría comprarlo?</h4>${parrafo(cx.compradores)}</div>
            <div class="cx"><h4>🎯 ¿Qué necesidad resuelve?</h4>${parrafo(cx.necesidad)}</div>
            <div class="cx"><h4>🔄 Usos alternativos</h4>${lista(cx.usos)}</div>
            <div class="cx cx-ok"><h4>✅ Por qué podría funcionar en Argentina</h4>${lista(cx.aFavor)}</div>
            <div class="cx cx-bad"><h4>⚠️ Por qué podría no funcionar</h4>${lista(cx.enContra)}</div>
          </div>
        </section>

        <section class="caja">
          <div class="caja-titulo">🌎 Tendencia internacional</div>
          <p class="suave">Crecimiento anual estimado de ventas en cada mercado.</p>
          ${barrasPaises(p.tendencias)}
        </section>
      </div>

      <section class="caja" id="desglose">
        <div class="caja-titulo">🧮 Cómo se calcula el potencial comercial</div>
        <p class="suave">El puntaje final es la suma ponderada de cuatro componentes. Cada componente se convierte a una escala de 0 a 100 y se multiplica por su peso.</p>
        ${desglose(s)}
      </section>`;

    function despues() {
      const b = document.getElementById('btn-eliminar');
      if (b) b.addEventListener('click', () => {
        if (confirm(`¿Seguro que querés eliminar "${p.nombre}"? Esta acción no se puede deshacer.`)) {
          S().eliminar(p.id);
          RADAR.toast('Producto eliminado');
          location.hash = '#/mis-productos';
        }
      });
      document.getElementById('ir-desglose').addEventListener('click', ev => {
        ev.preventDefault();
        document.getElementById('desglose').scrollIntoView({ behavior: 'smooth' });
      });
    }
    return { titulo: p.nombre, html, despues };
  }

  /* ------------------------------------------------------------------
     8. FORMULARIO: AGREGAR / EDITAR PRODUCTO
     ------------------------------------------------------------------ */
  function formulario(id) {
    const existente = id ? S().obtener(id) : null;
    if (id && (!existente || existente.demo)) return noEncontrado();
    const p = existente || { nombre: '', categoria: '', descripcion: '', precio: '', costo: '', busquedas: '', vendedores: '', tendencias: { br: '', us: '', cn: '' }, contexto: {} };
    const cx = p.contexto || {};
    let fotoData = p.foto || '';

    const campo = (name, label, ayuda, attrs, valor) => `
      <label class="campo"><span>${label}</span>
        <input name="${name}" ${attrs || ''} value="${U.esc(valor)}">
        ${ayuda ? `<small>${ayuda}</small>` : ''}</label>`;
    const area = (name, label, ayuda, valor, filas) => `
      <label class="campo"><span>${label}</span>
        <textarea name="${name}" rows="${filas || 3}">${U.esc(valor)}</textarea>
        ${ayuda ? `<small>${ayuda}</small>` : ''}</label>`;

    const html = `
      <div class="migas"><a href="javascript:history.back()">← Volver</a></div>
      ${encabezado(existente ? 'Editar producto' : 'Agregar producto para investigar',
        'Cargá tus propias estimaciones. RADAR ML calcula el potencial comercial al instante.')}
      <form id="form-prod" class="form-grid" novalidate>
        <div class="form-col">
          <section class="caja">
            <div class="caja-titulo">1. Datos básicos</div>
            ${campo('nombre', 'Nombre del producto *', 'Ej: "Lámpara solar para jardín"', 'type="text" maxlength="90" required', p.nombre)}
            <label class="campo"><span>Categoría *</span>
              <select name="categoria" required>
                <option value="">Elegí una categoría…</option>
                ${Object.keys(RADAR.CATEGORIAS).map(c => `<option ${p.categoria === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select></label>
            ${area('descripcion', 'Descripción', 'Qué es, cómo funciona y qué lo hace distinto.', p.descripcion, 3)}
            <label class="campo"><span>Fotografía (opcional)</span>
              <div class="foto-carga">
                <div id="foto-preview">${fotoData ? `<img src="${fotoData}" alt="">` : '<span>Sin foto</span>'}</div>
                <div>
                  <input type="file" id="foto-archivo" accept="image/*">
                  ${fotoData ? '<button type="button" class="btn btn-texto" id="foto-quitar">Quitar foto</button>' : ''}
                  <small>Se guarda reducida en tu computadora. Si no cargás una, se usa una ilustración.</small>
                </div>
              </div></label>
          </section>

          <section class="caja">
            <div class="caja-titulo">2. Números del mercado</div>
            <div class="campos-2">
              ${campo('precio', 'Precio estimado de venta (ARS) *', 'A cuánto lo venderías en Argentina.', 'type="number" min="1" step="1" required', p.precio)}
              ${campo('costo', 'Costo estimado (ARS) *', 'Costo del producto puesto en Argentina (compra + envío + impuestos).', 'type="number" min="0" step="1" required', p.costo)}
              ${campo('busquedas', 'Búsquedas mensuales estimadas *', 'Cuántas personas lo buscarían por mes.', 'type="number" min="0" step="1" required', p.busquedas)}
              ${campo('vendedores', 'Vendedores en Argentina *', 'Cuántos vendedores ya lo ofrecen. 0 si nadie.', 'type="number" min="0" step="1" required', p.vendedores)}
            </div>
            <div class="caja-titulo caja-sub">Crecimiento anual de ventas en otros mercados (%)</div>
            <div class="campos-3">
              ${campo('t_br', 'Brasil', 'Ej: 50 = +50%', 'type="number" step="1"', p.tendencias?.br)}
              ${campo('t_us', 'Estados Unidos', 'Puede ser negativo.', 'type="number" step="1"', p.tendencias?.us)}
              ${campo('t_cn', 'China', 'Dejalo vacío si no sabés (cuenta como 0).', 'type="number" step="1"', p.tendencias?.cn)}
            </div>
          </section>

          <section class="caja">
            <div class="caja-titulo">3. Contexto del mercado argentino</div>
            ${area('compradores', '👤 ¿Quién podría comprarlo?', '', cx.compradores, 2)}
            ${area('necesidad', '🎯 ¿Qué necesidad resuelve?', '', cx.necesidad, 2)}
            ${area('usos', '🔄 Usos alternativos', 'Escribí una idea por renglón.', (cx.usos || []).join('\n'), 3)}
            ${area('aFavor', '✅ Por qué podría funcionar en Argentina', 'Una razón por renglón.', (cx.aFavor || []).join('\n'), 3)}
            ${area('enContra', '⚠️ Por qué podría no funcionar', 'Una razón por renglón.', (cx.enContra || []).join('\n'), 3)}
          </section>
        </div>

        <aside class="form-lateral">
          <section class="caja pegajosa">
            <div class="caja-titulo">Vista previa del potencial</div>
            <div id="preview-puntaje"></div>
            <div class="form-botones">
              <button type="submit" class="btn btn-primario btn-bloque">💾 ${existente ? 'Guardar cambios' : 'Guardar producto'}</button>
              <a href="javascript:history.back()" class="btn btn-bloque">Cancelar</a>
            </div>
            <p class="suave chico">Los productos se guardan solo en esta computadora, dentro de este navegador.</p>
          </section>
        </aside>
      </form>`;

    function leer(form) {
      const fd = new FormData(form);
      const n = k => { const v = String(fd.get(k) || '').trim(); return v === '' ? '' : Number(v); };
      return {
        id: existente ? existente.id : 'm' + Date.now().toString(36),
        nombre: String(fd.get('nombre') || '').trim(),
        categoria: String(fd.get('categoria') || ''),
        descripcion: String(fd.get('descripcion') || '').trim(),
        precio: n('precio'), costo: n('costo'), busquedas: n('busquedas'), vendedores: n('vendedores'),
        tendencias: { br: n('t_br') || 0, us: n('t_us') || 0, cn: n('t_cn') || 0 },
        contexto: {
          compradores: String(fd.get('compradores') || '').trim(),
          necesidad: String(fd.get('necesidad') || '').trim(),
          usos: U.lista(fd.get('usos')), aFavor: U.lista(fd.get('aFavor')), enContra: U.lista(fd.get('enContra'))
        },
        foto: fotoData || undefined,
        fechaCarga: existente ? existente.fechaCarga : new Date().toISOString(),
        icono: undefined
      };
    }

    function validar(d) {
      const err = [];
      if (!d.nombre) err.push(['nombre', 'Ingresá un nombre.']);
      if (!d.categoria) err.push(['categoria', 'Elegí una categoría.']);
      if (!(d.precio > 0)) err.push(['precio', 'El precio debe ser mayor a 0.']);
      if (d.costo === '' || d.costo < 0) err.push(['costo', 'Ingresá un costo (0 o más).']);
      if (d.busquedas === '' || d.busquedas < 0) err.push(['busquedas', 'Ingresá las búsquedas (0 o más).']);
      if (d.vendedores === '' || d.vendedores < 0 || !Number.isInteger(d.vendedores)) err.push(['vendedores', 'Ingresá un número entero (0 o más).']);
      return err;
    }

    function despues() {
      const form = document.getElementById('form-prod');
      const prev = document.getElementById('preview-puntaje');

      const actualizar = () => {
        const d = leer(form);
        const s = P.calcular(d);
        prev.innerHTML = `<div class="preview-medidor">${medidor(s)}<div class="nivel-txt n-${s.nivel.clase}">${s.nivel.nombre}</div></div>${desglose(s, true)}`;
      };
      form.addEventListener('input', actualizar);
      actualizar();

      // Foto: se reduce a 480px para no ocupar mucho espacio
      const archivo = document.getElementById('foto-archivo');
      archivo.addEventListener('change', () => {
        const f = archivo.files[0];
        if (!f) return;
        if (!/^image\//.test(f.type)) { RADAR.toast('El archivo no es una imagen.', 'error'); return; }
        const lector = new FileReader();
        lector.onload = () => {
          const img = new Image();
          img.onload = () => {
            const max = 480, esc = Math.min(1, max / Math.max(img.width, img.height));
            const c = document.createElement('canvas');
            c.width = Math.round(img.width * esc); c.height = Math.round(img.height * esc);
            const ctx = c.getContext('2d');
            ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
            ctx.drawImage(img, 0, 0, c.width, c.height);
            fotoData = c.toDataURL('image/jpeg', 0.82);
            document.getElementById('foto-preview').innerHTML = `<img src="${fotoData}" alt="">`;
          };
          img.onerror = () => RADAR.toast('No se pudo leer la imagen.', 'error');
          img.src = lector.result;
        };
        lector.readAsDataURL(f);
      });
      const quitar = document.getElementById('foto-quitar');
      if (quitar) quitar.addEventListener('click', () => {
        fotoData = '';
        document.getElementById('foto-preview').innerHTML = '<span>Sin foto</span>';
        quitar.remove();
      });

      form.addEventListener('submit', ev => {
        ev.preventDefault();
        form.querySelectorAll('.campo.error').forEach(el => el.classList.remove('error'));
        form.querySelectorAll('.msg-error').forEach(el => el.remove());
        const d = leer(form);
        const errores = validar(d);
        if (errores.length) {
          errores.forEach(([name, msg]) => {
            const el = form.querySelector(`[name="${name}"]`);
            const lab = el.closest('.campo');
            lab.classList.add('error');
            lab.insertAdjacentHTML('beforeend', `<small class="msg-error">${msg}</small>`);
          });
          form.querySelector('.campo.error [name]').focus();
          RADAR.toast('Revisá los campos marcados en rojo.', 'error');
          return;
        }
        if (!d.foto) delete d.foto;
        delete d.icono;
        if (S().guardar(d)) {
          RADAR.toast(existente ? 'Cambios guardados' : 'Producto agregado');
          location.hash = `#/producto/${encodeURIComponent(d.id)}`;
        }
      });
    }
    return { titulo: existente ? 'Editar producto' : 'Agregar producto', html, despues };
  }

  /* ------------------------------------------------------------------
     9. MIS PRODUCTOS
     ------------------------------------------------------------------ */
  function misProductos() {
    const lista = conPuntaje(S().manuales().map(p => ({ ...p, demo: false })))
      .sort((a, b) => b.s.total - a.s.total).map(x => x.p);
    const html = `
      ${encabezado('Mis productos', 'Productos que cargaste vos para investigar.',
        `<button class="btn" id="btn-importar">⬆️ Importar copia</button>
         <button class="btn" id="btn-exportar" ${lista.length ? '' : 'disabled'}>⬇️ Exportar copia</button>
         <a class="btn btn-primario" href="#/agregar">＋ Agregar producto</a>
         <input type="file" id="archivo-importar" accept=".json,application/json" hidden>`)}
      ${aviso('💾 Tus productos se guardan en este navegador. Usá <b>Exportar copia</b> de vez en cuando para tener un respaldo en un archivo.', 'info')}
      ${lista.length ? grilla(lista) : vacio('Todavía no cargaste productos propios.', '<a class="btn btn-primario" href="#/agregar">＋ Agregar mi primer producto</a>')}`;

    function despues() {
      document.getElementById('btn-exportar').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(S().manuales(), null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `radar-ml-mis-productos-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        RADAR.toast('Copia exportada');
      });
      const inp = document.getElementById('archivo-importar');
      document.getElementById('btn-importar').addEventListener('click', () => inp.click());
      inp.addEventListener('change', () => {
        const f = inp.files[0];
        if (!f) return;
        const lector = new FileReader();
        lector.onload = () => {
          try {
            const datos = JSON.parse(lector.result);
            if (!Array.isArray(datos)) throw new Error('formato');
            const n = S().importar(datos);
            RADAR.toast(`${n} ${n === 1 ? 'producto importado' : 'productos importados'}`);
            RADAR.render();
          } catch (e) {
            RADAR.toast('El archivo no es una copia válida de RADAR ML.', 'error');
          }
        };
        lector.readAsText(f);
      });
    }
    return { titulo: 'Mis productos', html, despues };
  }

  function noEncontrado() {
    return {
      titulo: 'No encontrado',
      html: vacio('No encontramos esta página o producto.', '<a class="btn btn-primario" href="#/panel">Ir al panel principal</a>')
    };
  }

  RADAR.vistas = { panel, buscar, sinVendedores, demanda, internacional, ranking, producto, formulario, misProductos, noEncontrado };
})();
