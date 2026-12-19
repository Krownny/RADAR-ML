/* =====================================================================
   RADAR ML · Utilidades generales
   Formato de moneda argentina, textos, categorías y países.
   ===================================================================== */
window.RADAR = window.RADAR || {};

(function () {
  const fmtARS = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
  const fmtNum = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });

  RADAR.util = {
    /** $ 45.990 */
    ars: n => fmtARS.format(Math.round(Number(n) || 0)),
    /** 12.500 */
    num: n => fmtNum.format(Math.round(Number(n) || 0)),
    /** Número con decimales y coma: 21,9 */
    dec: (n, d = 1) => (Number(n) || 0).toFixed(d).replace('.', ','),
    /** +45% / -10% */
    pct: (n, d = 0) => ((Number(n) || 0) > 0 ? '+' : '') + (Number(n) || 0).toFixed(d).replace('.', ',') + '%',
    /** Protege los textos antes de mostrarlos en pantalla */
    esc: s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    clamp: (n, min, max) => Math.min(max, Math.max(min, n)),
    /** Minúsculas y sin acentos, para buscar */
    normalizar: s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
    /** Convierte un texto con una idea por renglón en una lista */
    lista: texto => String(texto || '').split('\n').map(t => t.trim()).filter(Boolean),
    fecha: iso => {
      try { return new Date(iso).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
      catch (e) { return ''; }
    }
  };

  RADAR.CATEGORIAS = {
    'Hogar':        { icono: '🏠', color: ['#6366f1', '#8b5cf6'] },
    'Cocina':       { icono: '🍳', color: ['#f97316', '#ef4444'] },
    'Tecnología':   { icono: '💻', color: ['#0ea5e9', '#2563eb'] },
    'Mascotas':     { icono: '🐾', color: ['#f59e0b', '#d97706'] },
    'Deportes':     { icono: '⚽', color: ['#10b981', '#059669'] },
    'Bebés':        { icono: '🍼', color: ['#f472b6', '#ec4899'] },
    'Belleza':      { icono: '💄', color: ['#e879f9', '#c026d3'] },
    'Herramientas': { icono: '🔧', color: ['#64748b', '#334155'] },
    'Jardín':       { icono: '🌻', color: ['#84cc16', '#16a34a'] },
    'Autos':        { icono: '🚙', color: ['#ef4444', '#991b1b'] },
    'Oficina':      { icono: '📎', color: ['#14b8a6', '#0f766e'] },
    'Juguetes':     { icono: '🧸', color: ['#facc15', '#f97316'] },
    'Otros':        { icono: '📦', color: ['#94a3b8', '#64748b'] }
  };

  RADAR.PAISES = {
    br: { nombre: 'Brasil', corto: 'BR', color: '#16a34a' },
    us: { nombre: 'Estados Unidos', corto: 'EE.UU.', color: '#2563eb' },
    cn: { nombre: 'China', corto: 'CN', color: '#dc2626' }
  };
})();
