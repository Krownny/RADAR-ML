/* =====================================================================
   RADAR ML · Cálculo del POTENCIAL COMERCIAL (0 a 100)
   ---------------------------------------------------------------------
   El puntaje combina 4 componentes. Cada uno se convierte en un
   número de 0 a 100 y luego se pondera según su peso:

     Demanda ............ 30 %
     Competencia ........ 30 %   (menos vendedores = más puntos)
     Margen ............. 25 %
     Tendencia intern. .. 15 %

   Para cambiar los pesos o los límites, modificá las constantes de
   abajo. Todo el resto de la aplicación se actualiza solo.
   ===================================================================== */
window.RADAR = window.RADAR || {};

(function () {
  const U = RADAR.util;

  const PESOS = { demanda: 0.30, competencia: 0.30, margen: 0.25, tendencia: 0.15 };
  const COMISION_ML = 0.15;    // Comisión + cargos de venta estimados (supuesto de demostración)
  const DEMANDA_MIN = 100;     // búsquedas/mes que equivalen a 0 puntos
  const DEMANDA_MAX = 50000;   // búsquedas/mes que equivalen a 100 puntos
  const VENDEDORES_MAX = 300;  // vendedores que equivalen a 0 puntos de competencia
  const MARGEN_MAX = 0.60;     // margen neto que equivale a 100 puntos
  const TENDENCIA_MAX = 120;   // crecimiento promedio (%) que equivale a 100 puntos

  const NIVELES = [
    { min: 80, nombre: 'Excelente', clase: 'excelente', descripcion: 'Oportunidad muy prometedora: vale la pena investigarla a fondo.' },
    { min: 65, nombre: 'Alto',      clase: 'alto',      descripcion: 'Buena oportunidad, con algunos puntos a validar.' },
    { min: 45, nombre: 'Medio',     clase: 'medio',     descripcion: 'Oportunidad posible, pero con desventajas importantes.' },
    { min: 0,  nombre: 'Bajo',      clase: 'bajo',      descripcion: 'Poco atractiva con los datos actuales.' }
  ];

  function nivel(total) {
    return NIVELES.find(n => total >= n.min);
  }

  /** Margen neto estimado como fracción (0,35 = 35 %) */
  function margen(p) {
    const precio = Number(p.precio) || 0;
    if (precio <= 0) return 0;
    return (precio - (Number(p.costo) || 0) - precio * COMISION_ML) / precio;
  }

  function calcular(p) {
    const b = Math.max(0, Number(p.busquedas) || 0);
    const v = Math.max(0, Math.round(Number(p.vendedores) || 0));
    const precio = Number(p.precio) || 0;
    const costo = Number(p.costo) || 0;
    const t = p.tendencias || {};
    const tb = Number(t.br) || 0, tu = Number(t.us) || 0, tc = Number(t.cn) || 0;

    // 1) DEMANDA — escala logarítmica
    const lg = Math.log10;
    const dem = U.clamp((lg(Math.max(b, 1)) - lg(DEMANDA_MIN)) / (lg(DEMANDA_MAX) - lg(DEMANDA_MIN)) * 100, 0, 100);

    // 2) COMPETENCIA — escala logarítmica invertida
    const comp = U.clamp((1 - lg(v + 1) / lg(VENDEDORES_MAX + 1)) * 100, 0, 100);

    // 3) MARGEN
    const m = margen(p);
    const comision = precio * COMISION_ML;
    const ganancia = precio - costo - comision;
    const mar = U.clamp(m / MARGEN_MAX * 100, 0, 100);

    // 4) TENDENCIA INTERNACIONAL
    const prom = (tb + tu + tc) / 3;
    const ten = U.clamp(prom / TENDENCIA_MAX * 100, 0, 100);

    const componentes = [
      {
        clave: 'demanda', nombre: 'Demanda', icono: '📈', puntaje: dem,
        dato: `${U.num(b)} búsquedas mensuales estimadas`,
        explicacion: 'Mide cuánta gente busca el producto. Usa una escala logarítmica: pasar de 100 a 1.000 búsquedas suma lo mismo que pasar de 1.000 a 10.000. 100 búsquedas o menos = 0 puntos; 50.000 o más = 100 puntos.',
        formula: `(log(${U.num(b)}) − log(100)) ÷ (log(50.000) − log(100)) × 100 = ${U.dec(dem)}`
      },
      {
        clave: 'competencia', nombre: 'Competencia', icono: '👥', puntaje: comp,
        dato: v === 0 ? 'Ningún vendedor en Argentina' : `${U.num(v)} ${v === 1 ? 'vendedor' : 'vendedores'} en Argentina`,
        explicacion: 'Cuantos menos vendedores, más puntos. Sin vendedores = 100 puntos; 300 vendedores o más = 0 puntos. Los primeros competidores restan más que los siguientes.',
        formula: `(1 − log(${U.num(v)} + 1) ÷ log(301)) × 100 = ${U.dec(comp)}`
      },
      {
        clave: 'margen', nombre: 'Margen', icono: '💰', puntaje: mar,
        dato: `Margen neto estimado ${U.dec(m * 100)}% · ganancia de ${U.ars(ganancia)} por unidad`,
        explicacion: `Ganancia que queda después de pagar el costo del producto y una comisión de venta estimada del ${Math.round(COMISION_ML * 100)}%. Un margen neto del 60% o más = 100 puntos; 0% o negativo = 0 puntos.`,
        formula: `(${U.ars(precio)} − ${U.ars(costo)} costo − ${U.ars(comision)} comisión) ÷ ${U.ars(precio)} = ${U.dec(m * 100)}% → ${U.dec(m * 100)}% ÷ 60% × 100 = ${U.dec(mar)}`
      },
      {
        clave: 'tendencia', nombre: 'Tendencia internacional', icono: '🌎', puntaje: ten,
        dato: `Brasil ${U.pct(tb)} · EE.UU. ${U.pct(tu)} · China ${U.pct(tc)} (promedio ${U.pct(prom, 1)})`,
        explicacion: 'Promedio del crecimiento anual de ventas en Brasil, Estados Unidos y China. Un producto que crece afuera suele llegar después a Argentina. Promedio de +120% o más = 100 puntos; 0% o menos = 0 puntos.',
        formula: `(${U.dec(tb, 0)} + ${U.dec(tu, 0)} + ${U.dec(tc, 0)}) ÷ 3 = ${U.dec(prom)}% → ${U.dec(prom)} ÷ 120 × 100 = ${U.dec(ten)}`
      }
    ];

    componentes.forEach(c => { c.peso = PESOS[c.clave]; c.aporte = c.puntaje * c.peso; });
    const suma = componentes.reduce((a, c) => a + c.aporte, 0);
    const total = Math.round(suma);
    const porClave = {};
    componentes.forEach(c => { porClave[c.clave] = c; });

    return { total, suma, nivel: nivel(total), componentes, porClave, margen: m, ganancia, comision };
  }

  RADAR.puntaje = { calcular, margen, nivel, PESOS, COMISION_ML, NIVELES };
})();
