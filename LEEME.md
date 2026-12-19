# RADAR ML · Versión 1.0 (demostración local)

Aplicación para encontrar oportunidades de productos para vender en Mercado Libre Argentina.

> ⚠️ **Los productos marcados como "DEMO" son FICTICIOS.** Sus precios, búsquedas, vendedores y tendencias fueron inventados para mostrar cómo funciona la aplicación.

## Cómo abrirla

1. Abrí la carpeta `RADAR ML`.
2. Hacé **doble clic en `index.html`**.
3. Se abre en tu navegador (Chrome, Edge o Firefox). No hace falta internet ni instalar nada.

## Secciones

| Sección | Para qué sirve |
|---|---|
| Panel principal | Resumen, mejor oportunidad, top 5 y gráficos |
| Buscador | Buscar y filtrar por categoría, competencia, precio y potencial |
| Ranking | Tabla con todas las oportunidades, ordenable por columna |
| Sin vendedores en AR | Productos con 0 a 3 vendedores en Argentina |
| Alta demanda / baja comp. | Productos con muchas búsquedas y pocos vendedores |
| Tendencias internacionales | Lo que crece en Brasil, EE.UU. y China |
| Mis productos | Los productos que cargaste vos, con copia de respaldo |
| Agregar producto | Formulario para cargar un producto nuevo |

## Cómo se calcula el potencial comercial (0 a 100)

| Componente | Peso | 0 puntos | 100 puntos |
|---|---|---|---|
| Demanda (búsquedas/mes) | 30% | 100 o menos | 50.000 o más |
| Competencia (vendedores) | 30% | 300 o más | ninguno |
| Margen neto (tras 15% de comisión estimada) | 25% | 0% o menos | 60% o más |
| Tendencia internacional (promedio BR/EE.UU./CN) | 15% | 0% o menos | +120% o más |

Niveles: **Excelente** 80+ · **Alto** 65+ · **Medio** 45+ · **Bajo** menos de 45.
Cada ficha muestra el cálculo completo, paso a paso. Los pesos se pueden cambiar en `js/puntaje.js`.

## Dónde se guardan mis productos

Se guardan **en tu navegador, en esta computadora**. Si borrás los datos de navegación o usás otro navegador, no los vas a ver.
Usá **Mis productos → Exportar copia** para guardar un respaldo y **Importar copia** para recuperarlo.

## Archivos

```
index.html              La aplicación
css/estilos.css         Diseño visual
js/utilidades.js        Formato de pesos, categorías y países
js/puntaje.js           Cálculo del potencial comercial
js/vistas.js            Las pantallas
js/app.js               Navegación y guardado
datos/productos-demo.js Productos ficticios de demostración
```
