/* =====================================================================
   RADAR ML · DATOS DE DEMOSTRACIÓN
   ---------------------------------------------------------------------
   ATENCIÓN: TODOS los productos de este archivo son FICTICIOS.
   Los precios, búsquedas, vendedores y tendencias fueron inventados
   para mostrar cómo funciona la aplicación. NO son datos reales de
   Mercado Libre ni de ningún otro mercado.

   Campos de cada producto:
   - precio:      precio de venta estimado en Argentina (ARS)
   - costo:       costo estimado del producto puesto en Argentina (ARS)
   - busquedas:   búsquedas mensuales estimadas
   - vendedores:  cantidad de vendedores que lo ofrecen en Argentina
   - tendencias:  crecimiento anual de ventas (%) en Brasil (br),
                  Estados Unidos (us) y China (cn)
   ===================================================================== */
window.RADAR = window.RADAR || {};

RADAR.datosDemo = [
  {
    id: 'd01', nombre: 'Cepillo secador para mascotas', categoria: 'Mascotas', icono: '🐶',
    descripcion: 'Cepillo con aire caliente regulable que seca y desenreda el pelo de perros y gatos después del baño. Tres temperaturas y modo silencioso.',
    precio: 38990, costo: 14000, busquedas: 9200, vendedores: 6, tendencias: { br: 85, us: 60, cn: 40 },
    contexto: {
      compradores: 'Dueños de perros de pelo largo, peluquerías caninas chicas y personas que bañan a su mascota en casa para ahorrar.',
      necesidad: 'Secar a la mascota rápido y sin miedo al ruido del secador común, sobre todo en invierno.',
      usos: ['Peluquerías caninas móviles', 'Regalo para dueños de mascotas', 'Secado de mantas y camas de mascotas'],
      aFavor: ['Argentina tiene una de las tasas de mascotas por hogar más altas de la región.', 'Pocos vendedores y una necesidad clara en los meses fríos.'],
      enContra: ['Producto estacional: las ventas pueden caer en verano.', 'Requiere explicar bien el uso (videos o fotos de demostración).']
    }
  },
  {
    id: 'd02', nombre: 'Organizador magnético de cables', categoria: 'Oficina', icono: '🧲',
    descripcion: 'Base magnética adhesiva que mantiene los cables de carga ordenados sobre el escritorio o la mesa de luz. Pack x6 clips.',
    precio: 12990, costo: 3500, busquedas: 4100, vendedores: 2, tendencias: { br: 40, us: 95, cn: 70 },
    contexto: {
      compradores: 'Personas que trabajan desde casa, estudiantes y gamers que quieren un escritorio prolijo.',
      necesidad: 'Evitar que los cables se caigan detrás del escritorio y ordenar el espacio de trabajo.',
      usos: ['Organizar cables en el auto', 'Colgar llaves o auriculares', 'Ordenar herramientas pequeñas en el taller'],
      aFavor: ['Bajo costo y muy liviano: el envío es barato.', 'Ideal para combos y venta por volumen.'],
      enContra: ['Ticket bajo: se necesita vender mucha cantidad para ganar bien.', 'Fácil de copiar por otros vendedores.']
    }
  },
  {
    id: 'd03', nombre: 'Lámpara de lectura de cuello recargable', categoria: 'Hogar', icono: '💡',
    descripcion: 'Luz LED flexible que se apoya sobre el cuello, con dos brazos orientables y tres tonos de luz. Batería USB-C de 20 horas.',
    precio: 24990, costo: 8200, busquedas: 6800, vendedores: 14, tendencias: { br: 55, us: 70, cn: 35 },
    contexto: {
      compradores: 'Lectores, tejedoras, personas que hacen manualidades y quienes leen de noche sin molestar a su pareja.',
      necesidad: 'Tener luz directa y cómoda sin depender de un velador fijo.',
      usos: ['Tejido y costura', 'Reparaciones o mecánica', 'Corte de luz (como luz de emergencia)'],
      aFavor: ['Los cortes de luz en verano aumentan la demanda de luces recargables.', 'Funciona muy bien como regalo.'],
      enContra: ['Competencia creciente con modelos más baratos.', 'La calidad de la batería define las reseñas.']
    }
  },
  {
    id: 'd04', nombre: 'Freidora de aire 5 litros con visor', categoria: 'Cocina', icono: '🍟',
    descripcion: 'Freidora sin aceite con ventana para ver la cocción, panel digital y 8 programas. Canasto antiadherente desmontable.',
    precio: 189990, costo: 105000, busquedas: 38000, vendedores: 380, tendencias: { br: 20, us: 10, cn: 15 },
    contexto: {
      compradores: 'Familias y personas que buscan cocinar más sano y rápido.',
      necesidad: 'Cocinar sin aceite y con menos tiempo.',
      usos: ['Recalentar comida', 'Deshidratar frutas', 'Hornear porciones chicas'],
      aFavor: ['Demanda enorme y sostenida.', 'Producto conocido: no hace falta explicar qué es.'],
      enContra: ['Mercado saturado: cientos de vendedores y grandes marcas.', 'Margen bajo y alta inversión por unidad.']
    }
  },
  {
    id: 'd05', nombre: 'Botella motivacional con infusor', categoria: 'Deportes', icono: '🥤',
    descripcion: 'Botella de 1 litro con marcas horarias para tomar agua durante el día e infusor para frutas. Libre de BPA.',
    precio: 15990, costo: 4800, busquedas: 7400, vendedores: 45, tendencias: { br: 90, us: 40, cn: 30 },
    contexto: {
      compradores: 'Personas que van al gimnasio, oficinistas y quienes quieren mejorar su hidratación.',
      necesidad: 'Acordarse de tomar agua y hacerlo más rico sin azúcar.',
      usos: ['Botella para chicos en el colegio', 'Uso en el auto o viajes', 'Infusiones frías de hierbas'],
      aFavor: ['Muy fuerte en Brasil, con clima y hábitos parecidos.', 'Buen producto para el verano argentino.'],
      enContra: ['Competencia media con botellas genéricas.', 'La diferenciación depende del diseño.']
    }
  },
  {
    id: 'd06', nombre: 'Rodillo de espuma con vibración', categoria: 'Deportes', icono: '🏋️',
    descripcion: 'Rodillo de masaje con 4 niveles de vibración para recuperación muscular. Batería recargable y superficie texturada.',
    precio: 89990, costo: 41000, busquedas: 3100, vendedores: 3, tendencias: { br: 60, us: 120, cn: 50 },
    contexto: {
      compradores: 'Corredores, crossfiteros, kinesiólogos y personas con contracturas.',
      necesidad: 'Recuperar los músculos después de entrenar y aliviar contracturas en casa.',
      usos: ['Consultorios de kinesiología', 'Gimnasios que lo revenden', 'Alivio de dolor de espalda por trabajo de oficina'],
      aFavor: ['Casi sin competencia y muy popular en Estados Unidos.', 'Ticket alto: buena ganancia por unidad.'],
      enContra: ['Requiere más inversión inicial por unidad.', 'El comprador necesita entender la diferencia con un rodillo común.']
    }
  },
  {
    id: 'd07', nombre: 'Mini selladora de bolsas portátil', categoria: 'Cocina', icono: '🔥',
    descripcion: 'Selladora a pilas que cierra bolsas de snacks, yerba o café con calor. Incluye imán para la heladera.',
    precio: 9990, costo: 2600, busquedas: 5600, vendedores: 1, tendencias: { br: 70, us: 65, cn: 110 },
    contexto: {
      compradores: 'Familias, estudiantes y cualquiera que abra paquetes y no los termine.',
      necesidad: 'Mantener frescos alimentos abiertos (yerba, galletitas, café, snacks).',
      usos: ['Sellar bolsas de yerba', 'Emprendimientos de alimentos caseros', 'Reparar bolsas de freezer'],
      aFavor: ['Usarla con la yerba es un argumento muy argentino.', 'Casi nadie lo vende y es muy barato de traer.'],
      enContra: ['Ticket muy bajo.', 'Algunos modelos tienen poca durabilidad: elegir bien el proveedor.']
    }
  },
  {
    id: 'd08', nombre: 'Rodilleras para jardinería', categoria: 'Jardín', icono: '🌱',
    descripcion: 'Almohadilla de espuma de alta densidad con manijas, para arrodillarse cómodo en el jardín o la huerta.',
    precio: 18990, costo: 6100, busquedas: 1200, vendedores: 0, tendencias: { br: 30, us: 85, cn: 20 },
    contexto: {
      compradores: 'Personas mayores que hacen jardinería, aficionados a la huerta y paisajistas.',
      necesidad: 'Proteger las rodillas al trabajar en el suelo.',
      usos: ['Lavar el auto', 'Bañar a chicos o mascotas en la bañera', 'Trabajos de plomería o pisos'],
      aFavor: ['Nadie lo vende en Argentina según los datos de demo.', 'El auge de la huerta en casa sigue fuerte.'],
      enContra: ['Demanda baja: es un nicho chico.', 'Puede competir con almohadones genéricos.']
    }
  },
  {
    id: 'd09', nombre: 'Kit de germinación de brotes', categoria: 'Jardín', icono: '🌿',
    descripcion: 'Frasco con tapa de malla y soporte para germinar brotes de alfalfa, lentejas o soja en la cocina.',
    precio: 22990, costo: 7900, busquedas: 2900, vendedores: 2, tendencias: { br: 75, us: 50, cn: 25 },
    contexto: {
      compradores: 'Personas veganas o vegetarianas, interesadas en alimentación saludable y familias con chicos.',
      necesidad: 'Tener brotes frescos y baratos en casa todo el año.',
      usos: ['Actividad educativa para chicos', 'Microverdes para restaurantes chicos', 'Regalo saludable'],
      aFavor: ['Tendencia saludable en crecimiento.', 'Se puede vender junto con semillas (combo).'],
      enContra: ['Hay que educar al comprador sobre cómo usarlo.', 'Las semillas pueden tener restricciones para importarse.']
    }
  },
  {
    id: 'd10', nombre: 'Corrector de postura inteligente', categoria: 'Tecnología', icono: '🧍',
    descripcion: 'Pequeño sensor que se pega en la espalda y vibra cuando te encorvás. Se conecta a una app con estadísticas.',
    precio: 34990, costo: 11500, busquedas: 4700, vendedores: 0, tendencias: { br: 45, us: 140, cn: 90 },
    contexto: {
      compradores: 'Oficinistas, estudiantes y personas que trabajan muchas horas frente a la computadora.',
      necesidad: 'Corregir la postura y evitar dolores de espalda y cuello.',
      usos: ['Rehabilitación supervisada por kinesiólogos', 'Uso para chicos que estudian', 'Choferes de larga distancia'],
      aFavor: ['Sin vendedores locales y con fuerte crecimiento en EE.UU.', 'El trabajo remoto aumentó los dolores posturales.'],
      enContra: ['Depende de una app: verificar que esté en español.', 'Si no funciona bien, genera malas reseñas.']
    }
  },
  {
    id: 'd11', nombre: 'Soporte de celular para ducha', categoria: 'Hogar', icono: '🚿',
    descripcion: 'Funda impermeable con ventosa para ver videos o escuchar música en la ducha. Pantalla táctil a través del plástico.',
    precio: 11990, costo: 3100, busquedas: 3800, vendedores: 4, tendencias: { br: 95, us: 55, cn: 60 },
    contexto: {
      compradores: 'Jóvenes, personas que escuchan podcasts y quienes se maquillan o afeitan mirando tutoriales.',
      necesidad: 'Usar el celular en el baño sin riesgo de mojarlo.',
      usos: ['Soporte en la cocina para recetas', 'Uso en la pileta o la playa', 'Soporte en el espejo para videollamadas'],
      aFavor: ['Muy popular en Brasil.', 'Barato de traer y fácil de enviar.'],
      enContra: ['Ticket bajo.', 'La ventosa debe ser de buena calidad para evitar quejas.']
    }
  },
  {
    id: 'd12', nombre: 'Fuente bebedero para gatos', categoria: 'Mascotas', icono: '🐱',
    descripcion: 'Bebedero eléctrico de 2,5 litros con filtro de carbón, que mantiene el agua en movimiento para que el gato tome más.',
    precio: 42990, costo: 17000, busquedas: 15500, vendedores: 160, tendencias: { br: 35, us: 25, cn: 30 },
    contexto: {
      compradores: 'Dueños de gatos, en especial de gatos con problemas renales.',
      necesidad: 'Que el gato tome más agua y evitar enfermedades urinarias.',
      usos: ['Perros chicos', 'Aves o conejos', 'Varios gatos en un mismo hogar'],
      aFavor: ['Demanda alta y constante.', 'Los filtros de repuesto generan compras repetidas.'],
      enContra: ['Muchos vendedores ya lo ofrecen.', 'Difícil destacarse sin un diferencial claro.']
    }
  },
  {
    id: 'd13', nombre: 'Babero de silicona con bolsillo', categoria: 'Bebés', icono: '👶',
    descripcion: 'Babero de silicona suave con bolsillo que atrapa la comida. Se lava bajo la canilla.',
    precio: 7990, costo: 2200, busquedas: 6100, vendedores: 210, tendencias: { br: 10, us: 5, cn: 8 },
    contexto: {
      compradores: 'Madres y padres de bebés de 6 meses a 3 años.',
      necesidad: 'Comer con menos enchastre y lavar fácil.',
      usos: ['Regalo de baby shower', 'Jardines maternales', 'Combos con platos de silicona'],
      aFavor: ['Producto conocido con demanda estable.', 'Ideal para combos de regalo.'],
      enContra: ['Mercado muy saturado y precio muy bajo.', 'Tendencia internacional estancada.']
    }
  },
  {
    id: 'd14', nombre: 'Máquina de ruido blanco portátil', categoria: 'Bebés', icono: '🌙',
    descripcion: 'Dispositivo con 20 sonidos relajantes (lluvia, latido, ventilador) y luz nocturna. Se cuelga del cochecito.',
    precio: 29990, costo: 9800, busquedas: 5200, vendedores: 9, tendencias: { br: 50, us: 80, cn: 45 },
    contexto: {
      compradores: 'Madres y padres primerizos y también adultos con insomnio.',
      necesidad: 'Ayudar al bebé a dormir y tapar ruidos de la calle.',
      usos: ['Adultos que duermen con ruido', 'Consultorios (privacidad acústica)', 'Viajes y hoteles'],
      aFavor: ['Los padres primerizos compran rápido si resuelve el sueño.', 'Pocos vendedores especializados.'],
      enContra: ['Puede competir con apps gratuitas de celular.', 'Las reseñas dependen del volumen y la batería.']
    }
  },
  {
    id: 'd15', nombre: 'Organizador plegable para baúl', categoria: 'Autos', icono: '🚗',
    descripcion: 'Caja con divisiones y tapa para ordenar el baúl del auto. Se pliega cuando no se usa.',
    precio: 27990, costo: 9500, busquedas: 3600, vendedores: 11, tendencias: { br: 40, us: 35, cn: 20 },
    contexto: {
      compradores: 'Familias que viajan, vendedores ambulantes y quienes hacen las compras del supermercado en auto.',
      necesidad: 'Que las cosas no se vuelquen ni rueden en el baúl.',
      usos: ['Organizar el placard', 'Guardar juguetes', 'Llevar herramientas de trabajo'],
      aFavor: ['Útil para las vacaciones de verano en ruta.', 'Competencia baja.'],
      enContra: ['Voluminoso: el envío puede ser más caro.', 'Crecimiento internacional moderado.']
    }
  },
  {
    id: 'd16', nombre: 'Aspiradora de mano inalámbrica para auto', categoria: 'Autos', icono: '🧹',
    descripcion: 'Aspiradora compacta recargable con boquillas para alfombras y rincones. Filtro lavable.',
    precio: 45990, costo: 21000, busquedas: 11200, vendedores: 140, tendencias: { br: 25, us: 20, cn: 40 },
    contexto: {
      compradores: 'Conductores, choferes de aplicaciones y dueños de mascotas.',
      necesidad: 'Limpiar el auto sin ir al lavadero.',
      usos: ['Limpiar el teclado o el escritorio', 'Pelos de mascotas en el sillón', 'Migas en la cocina'],
      aFavor: ['Alta demanda.', 'Los choferes de apps la usan a diario.'],
      enContra: ['Muchos vendedores.', 'La potencia real suele decepcionar en modelos baratos.']
    }
  },
  {
    id: 'd17', nombre: 'Masajeador eléctrico de cuero cabelludo', categoria: 'Belleza', icono: '💆',
    descripcion: 'Masajeador resistente al agua con cabezales de silicona, para usar en seco o durante el lavado del pelo.',
    precio: 26990, costo: 8700, busquedas: 2400, vendedores: 1, tendencias: { br: 110, us: 75, cn: 85 },
    contexto: {
      compradores: 'Personas interesadas en el cuidado capilar, peluquerías y spas.',
      necesidad: 'Relajarse y estimular el cuero cabelludo durante el lavado.',
      usos: ['Masaje de mascotas', 'Masaje de cuello y hombros', 'Spas y centros de estética'],
      aFavor: ['Fuerte tendencia en redes sociales en Brasil.', 'Casi nadie lo ofrece en Argentina.'],
      enContra: ['La demanda local todavía es baja.', 'Requiere marketing en redes para despegar.']
    }
  },
  {
    id: 'd18', nombre: 'Parches de hidrogel para ojeras', categoria: 'Belleza', icono: '✨',
    descripcion: 'Caja de 60 parches de hidrogel con colágeno y cafeína para desinflamar la zona de los ojos.',
    precio: 13990, costo: 3900, busquedas: 8900, vendedores: 55, tendencias: { br: 130, us: 60, cn: 70 },
    contexto: {
      compradores: 'Mujeres y hombres de 20 a 45 años interesados en el skincare.',
      necesidad: 'Reducir hinchazón y ojeras de forma rápida.',
      usos: ['Regalo en combos de belleza', 'Uso antes de eventos', 'Centros de estética'],
      aFavor: ['Compra repetida: se terminan y se vuelven a comprar.', 'Explosión del skincare en la región.'],
      enContra: ['Los cosméticos pueden requerir permisos de ANMAT.', 'Competencia media y en aumento.']
    }
  },
  {
    id: 'd19', nombre: 'Cinta métrica láser digital', categoria: 'Herramientas', icono: '📏',
    descripcion: 'Medidor que combina cinta tradicional de 5 m y láser de 40 m con pantalla digital.',
    precio: 32990, costo: 12800, busquedas: 2700, vendedores: 5, tendencias: { br: 35, us: 90, cn: 120 },
    contexto: {
      compradores: 'Albañiles, arquitectos, instaladores y aficionados al bricolaje.',
      necesidad: 'Medir rápido y con precisión sin ayuda de otra persona.',
      usos: ['Medir ambientes para comprar muebles', 'Inmobiliarias', 'Instalación de cortinas y aires'],
      aFavor: ['Muy popular en China y EE.UU.', 'Pocos vendedores y buen margen.'],
      enContra: ['El público profesional es exigente con la precisión.', 'Demanda moderada.']
    }
  },
  {
    id: 'd20', nombre: 'Destornillador eléctrico de precisión', categoria: 'Herramientas', icono: '🪛',
    descripcion: 'Atornillador tipo lapicera con 24 puntas de precisión, luz LED y carga USB-C.',
    precio: 39990, costo: 15500, busquedas: 4300, vendedores: 22, tendencias: { br: 45, us: 70, cn: 95 },
    contexto: {
      compradores: 'Técnicos de celulares y computadoras, aficionados a la electrónica y modelistas.',
      necesidad: 'Abrir y reparar equipos chicos sin cansar la mano.',
      usos: ['Armado de muebles chicos', 'Reparación de anteojos', 'Juguetes a pilas'],
      aFavor: ['La cultura de reparar en lugar de comprar nuevo es fuerte en Argentina.', 'Crecimiento sostenido en China.'],
      enContra: ['Competencia baja a media.', 'Compite con kits manuales baratos.']
    }
  },
  {
    id: 'd21', nombre: 'Tabla de picar de titanio', categoria: 'Cocina', icono: '🔪',
    descripcion: 'Tabla de titanio puro, higiénica y sin marcas de cuchillo. No absorbe olores y se lava en segundos.',
    precio: 54990, costo: 23000, busquedas: 3300, vendedores: 0, tendencias: { br: 60, us: 150, cn: 80 },
    contexto: {
      compradores: 'Amantes de la cocina, parrilleros y personas que buscan productos premium para el hogar.',
      necesidad: 'Una tabla higiénica que no acumule bacterias como las de madera o plástico.',
      usos: ['Tabla para servir picadas', 'Cortar carne en la parrilla', 'Regalo de casamiento o Día del Padre'],
      aFavor: ['Fenómeno viral en EE.UU. y nadie la vende en Argentina.', 'Encaja con la cultura del asado.'],
      enContra: ['Precio alto para el bolsillo promedio.', 'Hay que explicar por qué vale más que una tabla común.']
    }
  },
  {
    id: 'd22', nombre: 'Pizarra LCD para chicos', categoria: 'Juguetes', icono: '🎨',
    descripcion: 'Tablet de dibujo de 10 pulgadas con lápiz y botón de borrado. Sin papel ni tinta.',
    precio: 9990, costo: 2900, busquedas: 12000, vendedores: 290, tendencias: { br: 15, us: 10, cn: 20 },
    contexto: {
      compradores: 'Madres, padres y abuelos de chicos de 3 a 10 años.',
      necesidad: 'Entretener a los chicos sin pantallas y sin ensuciar.',
      usos: ['Lista de compras en la heladera', 'Anotador en la oficina', 'Comunicación con personas hipoacúsicas'],
      aFavor: ['Mucha demanda, sobre todo en el Día del Niño y en Navidad.', 'Barato y fácil de enviar.'],
      enContra: ['Mercado saturado con cientos de vendedores.', 'Guerra de precios.']
    }
  },
  {
    id: 'd23', nombre: 'Bloques magnéticos de construcción', categoria: 'Juguetes', icono: '🧩',
    descripcion: 'Set de 64 piezas magnéticas translúcidas para armar figuras en 3D. Estimula la creatividad.',
    precio: 64990, costo: 28000, busquedas: 7800, vendedores: 38, tendencias: { br: 65, us: 45, cn: 55 },
    contexto: {
      compradores: 'Familias con chicos de 3 a 10 años, jardines y escuelas Montessori.',
      necesidad: 'Juguetes educativos y duraderos.',
      usos: ['Material didáctico en escuelas', 'Terapia ocupacional', 'Decoración de cuartos infantiles'],
      aFavor: ['Juguete educativo con alta demanda en fechas clave.', 'Buen ticket promedio.'],
      enContra: ['Las piezas chicas requieren certificación de seguridad de juguetes.', 'Competencia media.']
    }
  },
  {
    id: 'd24', nombre: 'Comedero lento antiansiedad', categoria: 'Mascotas', icono: '🦴',
    descripcion: 'Plato con laberinto que obliga al perro a comer despacio y evita atragantamientos e hinchazón.',
    precio: 14990, costo: 4300, busquedas: 4900, vendedores: 18, tendencias: { br: 70, us: 50, cn: 40 },
    contexto: {
      compradores: 'Dueños de perros que comen muy rápido o con sobrepeso.',
      necesidad: 'Evitar vómitos y problemas digestivos en la mascota.',
      usos: ['Juego de estimulación mental', 'Gatos que comen rápido', 'Recomendación de veterinarias'],
      aFavor: ['Los veterinarios lo recomiendan cada vez más.', 'Bajo costo.'],
      enContra: ['Ticket bajo.', 'Alternativas caseras (pelotas dentro del plato).']
    }
  },
  {
    id: 'd25', nombre: 'Vianda eléctrica térmica', categoria: 'Oficina', icono: '🍱',
    descripcion: 'Lunchera que calienta la comida enchufada a 220 V o al auto, sin microondas. Recipiente de acero desmontable.',
    precio: 36990, costo: 14200, busquedas: 2100, vendedores: 0, tendencias: { br: 80, us: 110, cn: 60 },
    contexto: {
      compradores: 'Trabajadores de oficina, obreros, choferes y estudiantes que llevan comida de casa.',
      necesidad: 'Comer caliente en el trabajo sin depender del microondas compartido.',
      usos: ['Uso en camiones y viajes largos', 'Llevar comida a la obra', 'Viandas para personas mayores'],
      aFavor: ['Llevar comida de casa es cada vez más común para ahorrar.', 'Sin vendedores en el mercado local.'],
      enContra: ['Debe ser 220 V y tener certificación eléctrica.', 'La demanda actual es moderada.']
    }
  },
  {
    id: 'd26', nombre: 'Alfombra de acupresión', categoria: 'Deportes', icono: '🧘',
    descripcion: 'Esterilla con puntos de presión y almohada a juego, para relajación y alivio de tensiones.',
    precio: 31990, costo: 10500, busquedas: 1700, vendedores: 3, tendencias: { br: 90, us: 65, cn: 40 },
    contexto: {
      compradores: 'Personas con estrés, practicantes de yoga y quienes sufren dolores de espalda.',
      necesidad: 'Relajarse y aliviar tensiones sin ir a un masajista.',
      usos: ['Centros de yoga y bienestar', 'Regalo para el Día de la Madre', 'Uso en pies después de trabajar parado'],
      aFavor: ['Fuerte tendencia de bienestar en Brasil.', 'Muy poca competencia.'],
      enContra: ['Demanda local todavía chica.', 'Es un producto que conviene mostrar con videos.']
    }
  },
  {
    id: 'd27', nombre: 'Proyector de estrellas y galaxias', categoria: 'Hogar', icono: '🌌',
    descripcion: 'Proyector de luz que llena el techo de estrellas y nebulosas, con control remoto y temporizador.',
    precio: 48990, costo: 22000, busquedas: 9800, vendedores: 85, tendencias: { br: 30, us: 25, cn: 35 },
    contexto: {
      compradores: 'Adolescentes, padres de chicos que temen a la oscuridad y gamers que decoran su cuarto.',
      necesidad: 'Crear un ambiente relajante o decorativo.',
      usos: ['Fiestas y cumpleaños', 'Ambientación de streaming', 'Salas de relajación'],
      aFavor: ['Buena demanda y regalo popular.', 'Funciona muy bien en redes sociales.'],
      enContra: ['Competencia media-alta.', 'Tendencia internacional en meseta.']
    }
  },
  {
    id: 'd28', nombre: 'Cargador solar plegable para camping', categoria: 'Tecnología', icono: '☀️',
    descripcion: 'Panel solar plegable de 28 W con dos puertos USB, resistente al agua, para cargar el celular al aire libre.',
    precio: 79990, costo: 38000, busquedas: 2600, vendedores: 7, tendencias: { br: 55, us: 85, cn: 70 },
    contexto: {
      compradores: 'Campamentistas, pescadores, ciclistas de larga distancia y gente de zonas rurales.',
      necesidad: 'Tener energía donde no hay enchufe.',
      usos: ['Cortes de luz prolongados', 'Puestos de feria al aire libre', 'Uso en el campo'],
      aFavor: ['Argentina tiene una gran cultura de camping y pesca.', 'Útil ante cortes de luz.'],
      enContra: ['Producto caro: hay que generar confianza.', 'Rendimiento real menor al anunciado en modelos baratos.']
    }
  },
  {
    id: 'd29', nombre: 'Teclado plegable bluetooth', categoria: 'Tecnología', icono: '⌨️',
    descripcion: 'Teclado de bolsillo que se pliega en tres partes, compatible con celular, tablet y PC.',
    precio: 42990, costo: 19500, busquedas: 3900, vendedores: 60, tendencias: { br: 15, us: 20, cn: 25 },
    contexto: {
      compradores: 'Periodistas, estudiantes y viajeros que escriben desde la tablet o el celular.',
      necesidad: 'Escribir cómodo sin llevar una notebook.',
      usos: ['Smart TV', 'Presentaciones', 'Uso en viajes'],
      aFavor: ['Producto conocido.', 'Ticket medio.'],
      enContra: ['Competencia media y tendencia baja en el mundo.', 'Necesita la letra Ñ: verificar el modelo.']
    }
  },
  {
    id: 'd30', nombre: 'Cepillo facial sónico de silicona', categoria: 'Belleza', icono: '🧴',
    descripcion: 'Limpiador facial con vibración sónica, cerdas de silicona hipoalergénicas y resistencia al agua.',
    precio: 28990, costo: 10200, busquedas: 5100, vendedores: 120, tendencias: { br: 20, us: 15, cn: 30 },
    contexto: {
      compradores: 'Personas con rutinas de cuidado de la piel.',
      necesidad: 'Limpiar la piel más a fondo que con las manos.',
      usos: ['Aplicar cremas', 'Masaje facial', 'Regalo'],
      aFavor: ['Demanda estable.', 'Funciona bien en combos de belleza.'],
      enContra: ['Muchos vendedores.', 'Tendencia internacional estancada.']
    }
  },
  {
    id: 'd31', nombre: 'Termo inteligente con display', categoria: 'Cocina', icono: '🧉',
    descripcion: 'Termo de acero de 1 litro con tapa que muestra la temperatura del agua en pantalla LED. Pico cebador.',
    precio: 34990, costo: 12900, busquedas: 10400, vendedores: 25, tendencias: { br: 100, us: 70, cn: 130 },
    contexto: {
      compradores: 'Materos de todas las edades, oficinistas y estudiantes.',
      necesidad: 'Saber si el agua está a la temperatura justa para el mate sin quemar la yerba.',
      usos: ['Té y café', 'Mamaderas (control de temperatura)', 'Viajes en ruta'],
      aFavor: ['El mate es parte de la vida diaria en Argentina.', 'Alta demanda y competencia todavía baja-media.'],
      enContra: ['Los materos son fieles a sus marcas tradicionales.', 'La pila del display debe ser reemplazable.']
    }
  },
  {
    id: 'd32', nombre: 'Mochila antirrobo con puerto USB', categoria: 'Oficina', icono: '🎒',
    descripcion: 'Mochila para notebook de 15,6" con cierre oculto, tela impermeable y puerto USB para cargar el celular.',
    precio: 59990, costo: 27000, busquedas: 8600, vendedores: 190, tendencias: { br: 10, us: 15, cn: 20 },
    contexto: {
      compradores: 'Estudiantes universitarios y trabajadores que viajan en transporte público.',
      necesidad: 'Llevar la notebook con más seguridad.',
      usos: ['Viajes', 'Fotógrafos', 'Mochila de trabajo diario'],
      aFavor: ['Buena demanda en grandes ciudades.', 'Ticket alto.'],
      enContra: ['Mercado saturado.', 'Muchas marcas reconocidas compiten en el mismo rubro.']
    }
  }
];
