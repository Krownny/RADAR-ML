/* =====================================================================
   RADAR ML · Aplicación principal
   - Guarda los productos que cargás vos (en este navegador)
   - Maneja la navegación entre secciones
   ===================================================================== */
window.RADAR = window.RADAR || {};

(function () {
  const CLAVE = 'radarml.productos.v1';

  /* ------------------------------------------------------------------
     Almacenamiento: demo (solo lectura) + productos propios
     ------------------------------------------------------------------ */
  RADAR.store = {
    manuales() {
      try {
        const d = JSON.parse(localStorage.getItem(CLAVE) || '[]');
        return Array.isArray(d) ? d : [];
      } catch (e) { return []; }
    },
    guardarManuales(arr) {
      try {
        localStorage.setItem(CLAVE, JSON.stringify(arr));
        return true;
      } catch (e) {
        RADAR.toast('No se pudo guardar: el espacio del navegador está lleno. Probá con una foto más chica o sin foto.', 'error');
        return false;
      }
    },
    todos() {
      return [
        ...this.manuales().map(p => ({ ...p, demo: false })),
        ...RADAR.datosDemo.map(p => ({ ...p, demo: true }))
      ];
    },
    obtener(id) { return this.todos().find(p => p.id === id); },
    guardar(p) {
      const arr = this.manuales();
      const i = arr.findIndex(x => x.id === p.id);
      const limpio = { ...p }; delete limpio.demo;
      if (i >= 0) arr[i] = limpio; else arr.unshift(limpio);
      return this.guardarManuales(arr);
    },
    eliminar(id) { return this.guardarManuales(this.manuales().filter(p => p.id !== id)); },
    importar(lista) {
      const arr = this.manuales();
      let n = 0;
      lista.forEach(p => {
        if (!p || typeof p !== 'object' || !p.nombre || !(Number(p.precio) > 0)) return;
        const copia = { ...p }; delete copia.demo;
        if (!copia.id || arr.some(x => x.id === copia.id) || /^d\d+$/.test(copia.id)) {
          copia.id = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        }
        if (copia.foto && !/^data:image\//.test(copia.foto)) delete copia.foto;
        arr.push(copia); n++;
      });
      this.guardarManuales(arr);
      return n;
    }
  };

  /* ------------------------------------------------------------------
     Avisos emergentes
     ------------------------------------------------------------------ */
  RADAR.toast = function (msg, tipo) {
    const cont = document.getElementById('toasts');
    if (!cont) return;
    const el = document.createElement('div');
    el.className = `toast ${tipo === 'error' ? 'toast-error' : ''}`;
    el.textContent = msg;
    cont.appendChild(el);
    setTimeout(() => el.classList.add('salir'), 3200);
    setTimeout(() => el.remove(), 3700);
  };

  /* ------------------------------------------------------------------
     Navegación: #/seccion/parametro
     ------------------------------------------------------------------ */
  const V = () => RADAR.vistas;
  const RUTAS = {
    'panel':          () => V().panel(),
    'buscar':         () => V().buscar(),
    'sin-vendedores': () => V().sinVendedores(),
    'demanda':        () => V().demanda(),
    'internacional':  p => V().internacional(p || 'br'),
    'ranking':        () => V().ranking(),
    'producto':       p => V().producto(p),
    'agregar':        () => V().formulario(),
    'editar':         p => V().formulario(p),
    'mis-productos':  () => V().misProductos()
  };

  let ultimaRuta = '';

  RADAR.render = function (opciones) {
    opciones = opciones || {};
    const hash = location.hash.replace(/^#\/?/, '') || 'panel';
    const [seccion, ...resto] = hash.split('/');
    const param = resto.length ? decodeURIComponent(resto.join('/')) : undefined;
    const fn = RUTAS[seccion];
    let vista;
    try {
      vista = fn ? fn(param) : V().noEncontrado();
    } catch (e) {
      console.error(e);
      vista = { titulo: 'Error', html: '<div class="vacio"><div class="vacio-icono">⚠️</div><p>Ocurrió un error al mostrar esta sección.</p></div>' };
    }
    const cont = document.getElementById('contenido');
    cont.innerHTML = vista.html;
    document.title = `${vista.titulo} · RADAR ML`;

    // Marcar la sección activa en el menú
    const activa = seccion === 'editar' ? 'mis-productos' : seccion;
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('activo', a.dataset.nav === activa));
    document.getElementById('cant-mios').textContent = RADAR.store.manuales().length || '';

    if (!opciones.mantenerScroll && hash !== ultimaRuta) window.scrollTo(0, 0);
    ultimaRuta = hash;
    document.body.classList.remove('menu-abierto');
    if (vista.despues) vista.despues();
  };

  /* ------------------------------------------------------------------
     Inicio
     ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('hashchange', () => RADAR.render());

    // Búsqueda rápida de la barra superior
    const rapida = document.getElementById('busqueda-rapida');
    rapida.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      RADAR.estado.busqueda.texto = rapida.value.trim();
      rapida.value = '';
      if (location.hash === '#/buscar') RADAR.render(); else location.hash = '#/buscar';
    });

    // Menú en pantallas chicas
    document.getElementById('btn-menu').addEventListener('click', () => document.body.classList.toggle('menu-abierto'));
    document.getElementById('velo').addEventListener('click', () => document.body.classList.remove('menu-abierto'));

    RADAR.render();
  });
})();
