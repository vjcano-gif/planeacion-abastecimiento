/* Diccionario español → inglés: frases de estados poco frecuentes y combinaciones que se arman por partes. */
(function () {
  'use strict';
  var D = window.I18N.dict, k;

  // Perfiles de buffer: tipo, lead time y variabilidad
  var T = { Fabricado: 'Manufactured', Comprado: 'Purchased', Distribuido: 'Distributed', Intermedio: 'Intermediate' };
  var L = { 'lead time largo': 'long lead time', 'lead time medio': 'medium lead time', 'lead time corto': 'short lead time' };
  var V = { 'variabilidad alta': 'high variability', 'variabilidad media': 'medium variability', 'variabilidad baja': 'low variability' };
  Object.keys(T).forEach(function (t) { Object.keys(L).forEach(function (l) { Object.keys(V).forEach(function (v) { D[t + ', ' + l + ', ' + v] = T[t] + ', ' + L[l] + ', ' + V[v]; }); }); });

  // Clases ABC · XYZ · FSN
  var A = { 'Alto volumen': 'High volume', 'Volumen medio': 'Medium volume', 'Bajo volumen': 'Low volume', 'Sin volumen': 'No volume' };
  var X = { estable: 'stable', 'variabilidad media': 'medium variability', 'muy variable': 'highly variable' };
  var F = { 'rota rápido': 'fast moving', 'rota lento': 'slow moving', 'casi sin movimiento': 'almost no movement' };
  Object.keys(A).forEach(function (a) { Object.keys(X).forEach(function (x) { Object.keys(F).forEach(function (f) { D[a + ', ' + x + ', ' + f] = A[a] + ', ' + X[x] + ', ' + F[f]; }); }); });

  // Variantes con y sin signo, y con cada categoría
  ['baja|low', 'media|medium', 'alta|high'].forEach(function (p) { p = p.split('|'); D['Factor de variabilidad (' + p[0] + ', CV #)'] = 'Variability factor (' + p[1] + ', CV #)'; D['Factor de variabilidad (' + p[0] + ', CV —)'] = 'Variability factor (' + p[1] + ', CV —)'; });
  ['pasado|past', 'futuro|future', 'mixto|blended'].forEach(function (p) { p = p.split('|'); D['ADU usado en el buffer (modo ' + p[0] + ')'] = 'ADU used in the buffer (' + p[1] + ' mode)'; });
  ['Tienda|the Store', 'Centro de distribución|the Distribution center', 'Planta|the Plant'].forEach(function (p) { p = p.split('|'); D['Usted como ' + p[0] + '; los demás con la regla reactiva.'] = 'You as ' + p[1] + '; the others with the reactive rule.'; });
  var fin = ' El consumidor pidió lo mismo en todas las corridas; lo único que cambia es cómo decide cada eslabón.', finEn = ' The consumer ordered the same in every run; the only thing that changes is how each link decides.';
  D['. Tres semanas de promoción y luego todo vuelve a lo normal.' + fin] = '. Three weeks of promotion and then everything goes back to normal.' + finEn;
  D['. El promedio no cambia, pero cada semana varía bastante.' + fin] = '. The average does not change, but each week varies quite a lot.' + finEn;

  var E = {
    'Planeación de Abastecimiento — inventarios por demanda': 'Supply Planning — demand driven inventory',
    'Inventario proyectado (mínimo # el #-#-#)': 'Projected on-hand (minimum # on #-#-#)',
    'Verde (por pedido mínimo)': 'Green (from minimum order quantity)', 'Verde (por ciclo de pedido × ADU)': 'Green (from order cycle × ADU)', 'Verde (por valor manual)': 'Green (from manual value)', 'valor manual': 'manual value',
    'Factor de lead time (manual)': 'Lead time factor (manual)', 'Factor de variabilidad (manual)': 'Variability factor (manual)',
    'Sin datos': 'No data', 'Sin datos: # %': 'No data: # %', 'Exceso: # %': 'Excess: # %', 'Rojo: # %': 'Red: # %', 'Amarillo: # %': 'Yellow: # %', 'Verde: # %': 'Green: # %',
    'Tendencia y estacionalidad': 'Trend and seasonality', 'Tendencia (la serie no es estacionaria)': 'Trend (the series is not stationary)', 'Estacionalidad': 'Seasonality', 'Aleatoria (sin patrón claro)': 'Random (no clear pattern)', 'Sin datos suficientes': 'Not enough data',
    'Los residuos aún tienen patrón: queda información que el método no aprovecha. Q de Ljung-Box = # (valor crítico #).': 'The residuals still show a pattern: there is information the method is not using. Ljung-Box Q = # (critical value #).',
    'No hay suficientes residuos para evaluarlos.': 'There are not enough residuals to evaluate.', 'Historia insuficiente para comparar métodos.': 'Not enough history to compare methods.',
    'No hay periodos completos de historia para graficar.': 'There are no complete periods of history to chart.', 'No hay historia de demanda suficiente.': 'There is not enough demand history.',
    'Agrupación por semana': 'Grouped by week', 'Agotado: #': 'Stocked out: #', 'Rojo: #': 'Red: #', 'Amarillo: #': 'Yellow: #', 'Verde: #': 'Green: #', 'Exceso: #': 'Excess: #', 'Sin datos: #': 'No data: #',
    'Más de # días: # artículos': 'More than # days: # items',

    // Planeación
    'Aprobar': 'Approve', 'Aprobada': 'Approved', 'Órdenes aprobadas abiertas': 'Open approved orders',
    'Cuentan como suministro en tránsito y siguen pidiendo a sus componentes u origen. Cierre cada una cuando se reciba o cuando ya aparezca en la hoja «Suministro» de su sistema, para no contarla dos veces.': 'They count as on-order supply and keep generating demand on their components or source. Close each one when it is received or once it shows up in your system\'s «Suministro» sheet, so it is not counted twice.',
    'Faltan $ # para el mínimo. Con las cantidades adicionales el pedido queda en $ #.': 'It is $ # short of the minimum. With the extra quantities the order comes to $ #.',
    'Ni llevando todos sus artículos al tope verde se alcanza el mínimo: quedaría en $ #. Conviene esperar o negociar el mínimo.': 'Even bringing all of its items to the top of green does not reach the minimum: it would come to $ #. Better to wait or negotiate the minimum.',
    'El pedido ocupa #. Ya lo llena.': 'The order takes up #. It already fills it.', 'El pedido ocupa #. Se completa agregando estibas a:': 'The order takes up #. It is completed by adding pallets to:',
    'Conviene': 'Worth it', 'No conviene: mantener el inventario extra cuesta más que el descuento': 'Not worth it: carrying the extra inventory costs more than the discount',
    'Todavía no se lanza: la red completa no justifica el pedido mínimo.': 'Not released yet: the whole network does not justify the minimum order quantity.',
    'Todavía no se lanza: la red completa no justifica el pedido mínimo, aunque hay destinos en amarillo o rojo. Vigílelos en Ejecución.': 'Not released yet: the whole network does not justify the minimum order quantity, even though some destinations are in yellow or red. Watch them in Execution.',
    'Pedidos de clientes': 'Customer orders', 'Sin capacidad definida': 'No capacity defined', 'sin capacidad definida en la hoja Recursos': 'no capacity defined in the Recursos sheet',
    'Se muestran # de # artículos. Use el buscador para ver otros.': 'Showing # of # items. Use the search box to see others.',
    'No cumple: faltan # días': 'Not met: # days short', 'Recurso alterno · Misma familia, sin alistamiento': 'Alternate resource · Same family, no setup',

    // Ejecución
    'Ninguna orden de los artículos vigilados por lead time está en su último tercio.': 'No order for the lead-time-managed items is in its last third.',
    'Artículo sin buffer. No se planea aquí; su demanda se traslada a sus componentes.': 'Non-buffered item. It is not planned by buffer; its demand is passed on to its components.',

    // Buffer en el tiempo y analítica con historia real
    'Historia real (# fotos guardadas)': 'Actual history (# saved snapshots)',
    'Está viendo el estado real que la app guardó en la carpeta de trabajo cada día que se leyeron los datos.': 'You are viewing the actual status the app saved in the working folder each day the data was read.',
    'No hay historia suficiente para simular este artículo.': 'There is not enough history to simulate this item.', 'No hay artículos con buffer.': 'There are no buffered items.',
    'inventario disponible promedio': 'average on-hand inventory', 'fotos con inventario dentro de la zona roja, de #': 'snapshots with inventory inside the red zone, out of #', 'fotos con orden sugerida': 'snapshots with a suggested order',
    'No hay historia suficiente para analizar.': 'There is not enough history to analyze.', 'Real': 'Actual',
    'Mide si cada buffer se mantuvo donde debe: entre el tope rojo y el tope rojo más la zona verde (rango óptimo). Por debajo hay riesgo de faltante; por encima hay inventario de más. Se calcula con las fotos reales guardadas en la carpeta de trabajo.': 'Measures whether each buffer stayed where it should: between the top of red and the top of red plus the green zone (optimal range). Below it there is shortage risk; above it there is too much inventory. It is calculated with the actual snapshots saved in the working folder.',
    'Mide si cada buffer se mantuvo donde debe: entre el tope rojo y el tope rojo más la zona verde (rango óptimo). Por debajo hay riesgo de faltante; por encima hay inventario de más. Usa las fotos reales donde hay al menos # y la simulación en el resto.': 'Measures whether each buffer stayed where it should: between the top of red and the top of red plus the green zone (optimal range). Below it there is shortage risk; above it there is too much inventory. It uses actual snapshots where there are at least # and the simulation for the rest.',
    'Recomendado': 'Recommended', 'Aprobado ese día': 'Approved that day', 'No se aprobó ese día': 'Not approved that day', 'Se aprobó de más': 'Over-approved', 'Se aprobó de menos': 'Under-approved', 'A tiempo y en cantidad': 'On time and in quantity',

    // Detalle del artículo
    'Ajustes planeados vigentes': 'Planned adjustments in effect', 'Mínimo de exhibición': 'Minimum display', 'zonas en enteros': 'zones in whole units', '# (define la zona roja)': '# (sets the red zone)',
    'ADU (con ajuste × #)': 'ADU (with adjustment × #)', 'No requiere': 'Not needed', 'Perfil de buffer (asignado a mano)': 'Buffer profile (assigned manually)',
    'demanda × #': 'demand × #', 'zona roja × #': 'red zone × #', 'zona amarilla × #': 'yellow zone × #', 'zona verde × #': 'green zone × #', 'lead time × #': 'lead time × #',

    // Modelo preentrenado
    't#-alpha (preentrenado)': 't#-alpha (pretrained)', 'Evaluar todos los artículos': 'Evaluate all items', 'Volver a evaluar todos los artículos': 'Re-evaluate all items',
    'Cargando el motor de inferencia…': 'Loading the inference engine…', 'Leyendo el modelo guardado en este navegador…': 'Reading the model saved in this browser…', 'Preparando el modelo…': 'Preparing the model…',
    'Descargando el modelo: # MB de #…': 'Downloading the model: # MB of #…', 'Descargando el modelo: # MB…': 'Downloading the model: # MB…', 'Evaluando # de #…': 'Evaluating # of #…', 'Evaluando…': 'Evaluating…',
    'Modelo activo. Falta evaluarlo contra los demás métodos.': 'Model active. It still needs to be evaluated against the other methods.',
    'Evaluado en # artículos; gana en # de ellos y en esos alimenta el ADU futuro. En este artículo quedó en el puesto # de #.': 'Evaluated on # items; it wins on # of them and feeds the future ADU for those. On this item it ranked # of #.',
    'Evaluado en # artículos; gana en # de ellos y en esos alimenta el ADU futuro. Este artículo cambió desde la evaluación; vuelva a evaluar.': 'Evaluated on # items; it wins on # of them and feeds the future ADU for those. This item changed since the evaluation; evaluate again.',
    'Compite en el mismo tramo de prueba que los demás métodos y solo se usa donde tiene el menor MAD. Si cambia los datos o la agrupación por mes o semana, hay que evaluarlo de nuevo.': 'It competes on the same test periods as the other methods and is only used where it has the lowest MAD. If you change the data or the grouping by month or week, it has to be evaluated again.',
    'Modelo preentrenado, con su rango del # % al # %': 'Pretrained model, with its # % to # % range',

    // Datos y carpeta de trabajo
    'Elija una carpeta de su computador o de la red de su empresa. La app leerá de ahí los datos y guardará ahí las órdenes aprobadas y una foto diaria de los buffers. Si la carpeta es compartida, todo el equipo ve lo mismo.': 'Choose a folder on your computer or your company network. The app will read the data from it and save the approved orders and a daily buffer snapshot there. If the folder is shared, the whole team sees the same thing.',
    'Elegir carpeta': 'Choose folder', 'Volver a leer la carpeta': 'Read the folder again', 'Desconectar': 'Disconnect', 'Conectada a': 'Connected to',
    'Crear datos.xlsx con los datos actuales': 'Create datos.xlsx with the current data', 'Sobrescribir datos.xlsx con los datos actuales': 'Overwrite datos.xlsx with the current data',
    '# fotos diarias': '# daily snapshots', '# órdenes abiertas': '# open orders', 'Carpeta:': 'Folder:', 'Datos propios': 'Your data', 'Datos cargados por usted. # artículos': 'Data uploaded by you. # items',
    'El archivo ordenes.json no se pudo leer. No se aprobarán órdenes para no sobrescribirlo; revíselo o retírelo de la carpeta.': 'The ordenes.json file could not be read. Orders will not be approved so it is not overwritten; check it or remove it from the folder.',
    '(lo que usted actualiza desde su sistema),': '(what you update from your system),', '(órdenes aprobadas) e': '(approved orders) and', '(una foto por día). Cada vez que se lee la carpeta se guarda la foto del día.': '(one snapshot per day). Each time the folder is read, the day\'s snapshot is saved.', 'Estructura:': 'Structure:',
    'Archivo cargado:': 'File uploaded:', 'No se pudo leer el archivo.': 'The file could not be read.', 'Avisos del cálculo': 'Calculation warnings',
    'No se pudo cargar el lector de Excel. Revise la conexión a internet y recargue la página.': 'The Excel reader could not be loaded. Check your internet connection and reload the page.',
    'No se pudo cargar el generador de Excel. Revise la conexión a internet y recargue la página.': 'The Excel writer could not be loaded. Check your internet connection and reload the page.',
    'El libro no tiene una hoja «Articulos» con filas.': 'The workbook has no «Articulos» sheet with rows.', 'No se encontró historia de demanda: los buffers quedarán en cero.': 'No demand history was found: buffers will be zero.', 'Ningún artículo tiene «S» en la columna buffer.': 'No item has «S» in the buffer column.',
    'Datos · Producción': 'Data · Production', 'Datos · Distribución': 'Data · Distribution',
    'Llene la columna und_estiba de la hoja Articulos para proyectar posiciones de estiba.': 'Fill in the und_estiba column of the Articulos sheet to project pallet positions.',
    'La proyección no considera las órdenes aprobadas abiertas; solo compara tamaños de buffer.': 'The projection does not consider open approved orders; it only compares buffer sizes.',
    'diferencia (-# %)': 'difference (-# %)', '−# % frente al buffer': '−# % versus the buffer', 'Flujo neto -# (inventario + lo que viene − lo que debe). Topes: rojo #, amarillo #, verde #. Un buffer pediría': 'Net flow -# (inventory + what is coming − what you owe). Tops: red #, yellow #, green #. A buffer would order',
    'Posicionar · Proteger · Halar': 'Position · Protect · Pull', 'Sin buffer': 'Not buffered',

    // Pronósticos: Croston y señal de rastreo
    'Croston (demanda intermitente)': 'Croston (intermittent demand)', 'Señal de rastreo': 'Tracking signal', 'Método ganador': 'Winning method', 'Periodos': 'Periods',
    'Sin sesgo': 'No bias', 'Subestima la demanda': 'Under-forecasts demand', 'Sobrestima la demanda': 'Over-forecasts demand',
    'artículos con pronóstico sesgado, de #': 'items with a biased forecast, out of #',
    'Suma de los errores del método ganador dividida por su error absoluto medio, sobre los últimos periodos. Fuera de ±# el pronóstico falla de forma sostenida hacia un lado: el método se quedó corto o el patrón de la demanda cambió. En este artículo vale': 'Sum of the winning method’s errors divided by its mean absolute error, over the latest periods. Outside ±# the forecast keeps missing to the same side: the method fell short or the demand pattern changed. For this item it is',
    'Suma de los errores del método ganador dividida por su error absoluto medio, sobre los últimos periodos. Fuera de ±# el pronóstico falla de forma sostenida hacia un lado: el método se quedó corto o el patrón de la demanda cambió.': 'Sum of the winning method’s errors divided by its mean absolute error, over the latest periods. Outside ±# the forecast keeps missing to the same side: the method fell short or the demand pattern changed.',
    'Repuesto: par de brazos': 'Spare part: pair of armrests',

    // Analítica: indicadores, cumplimiento del suministro y conteo cíclico
    'Indicadores de inventario': 'Inventory indicators', 'rotación anual (consumo del año ÷ inventario)': 'annual turns (yearly usage ÷ inventory)', 'días de inventario': 'days of inventory',
    'inventario por encima del tope verde (# %)': 'inventory above top of green (# %)', 'en artículos con # días o más sin demanda': 'in items with # days or more without demand',
    'Cumplimiento del suministro': 'Supply performance', 'Recepciones': 'Receipts', 'A tiempo': 'On time', 'Atraso promedio': 'Average delay', 'Lead time real': 'Actual lead time',
    'Desviación del lead time': 'Lead time deviation', 'Variabilidad del suministro': 'Supply variability', 'Proveedor': 'Supplier', '# días': '# days', '-# días': '-# days', '# días hábiles': '# working days',
    'medida, la usa el buffer': 'measured, used by the buffer', 'medida; el buffer usa la fijada a mano': 'measured; the buffer uses the one set by hand', 'medida': 'measured',
    'Medido con las recepciones registradas. La variabilidad sale de la desviación del lead time frente a su promedio: baja hasta # %, media hasta # %. Si el artículo no tiene una categoría fijada a mano, esta es la que usa el buffer.': 'Measured from the recorded receipts. Variability comes from the lead time deviation against its average: low up to # %, medium up to # %. If the item has no category set by hand, this is the one the buffer uses.',
    'Con la hoja Recepciones (fecha prometida y fecha real de cada entrega) la app mide el atraso y la variabilidad del lead time de cada artículo, y la usa en el buffer en lugar de una categoría puesta a ojo.': 'With the Recepciones sheet (promised and actual date of each delivery) the app measures each item’s delay and lead time variability, and uses it in the buffer instead of a category set by eye.',
    'Conteo cíclico': 'Cycle counting', 'artículos por contar cada día hábil': 'items to count each working day', 'Clase': 'Class', 'Se cuenta cada': 'Counted every', 'Artículos por día': 'Items per day',
    'El flujo neto depende de que el inventario registrado sea el real. En lugar de un inventario físico anual, se cuenta un poco cada día: más seguido lo que más pesa.': 'Net flow depends on the recorded inventory being the real one. Instead of a yearly physical inventory, a little is counted every day: more often what weighs the most.',
    'Los artículos sin volumen se cuentan con la clase C. Las frecuencias se cambian en Ajustes.': 'Items with no volume are counted with class C. Frequencies are changed in Settings.',
    'Surtido teórico': 'Theoretical fill rate', 'Cuando hay recepciones registradas, σ incluye la variación del lead time:': 'When receipts are recorded, σ includes lead time variation:',
    '. El surtido teórico es la parte de la demanda que el mín-máx atendería desde inventario. Sirve para mostrar el cambio a quien hoy maneja mín-máx. No es una comparación de servicio: las políticas clásicas reaccionan al inventario disponible, y el buffer al flujo neto.': '. The theoretical fill rate is the share of demand that min-max would serve from stock. It helps show the change to whoever runs min-max today. It is not a service comparison: classic policies react to on-hand inventory, and the buffer to net flow.',

    // Buffers: lote económico
    'Lote económico frente a la zona verde': 'Economic order quantity versus the green zone', 'Lote económico': 'Economic order quantity', 'Costo de pedir': 'Ordering cost', 'Días que cubre': 'Days covered',
    'Verde ÷ lote': 'Green ÷ EOQ', 'Costo anual con la verde': 'Annual cost with green', 'Con el lote económico': 'With the EOQ', 'Sobrecosto': 'Extra cost',
    'sobrecosto anual por pedir con la zona verde actual y no con el lote económico': 'annual extra cost of ordering with the current green zone instead of the EOQ',
    'El lote económico equilibra el costo de pedir con el de mantener inventario. La zona verde define el tamaño real del pedido; cuando es mucho mayor que el lote económico (casi siempre por el pedido mínimo), la diferencia tiene un costo anual que se puede llevar a la negociación con el proveedor.': 'The economic order quantity balances the cost of ordering with the cost of holding inventory. The green zone sets the actual order size; when it is much larger than the EOQ (almost always because of the minimum order quantity), the difference has a yearly cost you can take to the negotiation with the supplier.',
    'Costo anual = pedidos al año × costo de pedir + mitad del lote × costo de mantener (# % del costo al año). El lote económico es una referencia: el buffer no lo usa para calcular zonas.': 'Annual cost = orders per year × ordering cost + half the lot × holding cost (# % of cost per year). The EOQ is a reference: the buffer does not use it to size zones.',

    // Red: centralizar o descentralizar
    'Centralizar o descentralizar': 'Centralize or decentralize', 'Producto': 'Product', 'Sedes': 'Sites', 'Hoy': 'Today', 'Solo en el centro': 'Hub only', 'Solo en las sedes': 'Sites only',
    'σ diaria sumada de las sedes': 'Daily σ summed across sites', 'σ diaria agrupada': 'Pooled daily σ', 'Reducción por agrupar': 'Reduction from pooling',
    'como está hoy: buffer en el centro y en cada sede': 'as it is today: buffer at the hub and at each site', 'solo en el centro; las sedes piden y esperan el traslado': 'hub only; sites order and wait for the transfer',
    'solo en las sedes; cada una espera al proveedor más el traslado': 'sites only; each one waits for the supplier plus the transfer',
    'Al juntar la demanda de varias sedes en un solo punto, las subidas de unas se compensan con las bajadas de otras y la variabilidad total baja. La tabla compara el inventario promedio objetivo de tres diseños de red para cada producto.': 'When the demand of several sites is pooled at a single point, the peaks of some offset the dips of others and total variability drops. The table compares the target average inventory of three network designs for each product.',
    'Menos inventario no es lo único que cuenta: con el buffer solo en el centro el cliente de cada sede espera el tiempo de traslado. Revise la tolerancia del cliente antes de decidir. «Solo en las sedes» reparte el pedido mínimo del proveedor entre ellas según su consumo.':'Less inventory is not the only thing that counts: with the buffer only at the hub, each site’s customer waits for the transfer time. Check customer tolerance before deciding. “Sites only” splits the supplier’s minimum order quantity among them by usage.',

    // Datos y ajustes
    'Hoja «Recepciones»': '«Recepciones» sheet', 'Fecha en que debía llegar': 'Date it was due', 'Fecha en que llegó': 'Date it arrived', 'Opcional: fecha en que se hizo el pedido': 'Optional: date the order was placed', 'Opcional: unidades recibidas': 'Optional: units received',
    'Opcional: costo de hacer un pedido o un alistamiento, para calcular el lote económico': 'Optional: cost of placing an order or doing a setup, to compute the economic order quantity',
    'Señal de rastreo: límite a partir del cual hay sesgo': 'Tracking signal: limit beyond which there is bias', 'Lead time medido: variación hasta la que es baja': 'Measured lead time: variation up to which it is low', 'Lead time medido: variación hasta la que es media': 'Measured lead time: variation up to which it is medium',
    'Conteo cíclico: días hábiles entre conteos de la clase A': 'Cycle counting: working days between class A counts', 'Conteo cíclico: días hábiles entre conteos de la clase B': 'Cycle counting: working days between class B counts', 'Conteo cíclico: días hábiles entre conteos de la clase C': 'Cycle counting: working days between class C counts',
    'Inventario': 'Inventory', 'ADU de la ventana': 'ADU of the window', 'ADU últimos # días': 'ADU last # days', 'Días sin demanda': 'Days without demand', 'lead time # d': 'lead time # d',

    // Ayuda
    '#. Demanda intermitente y señal de rastreo': '#. Intermittent demand and tracking signal',
    'Para artículos que pasan varios periodos sin demanda compite además el método de Croston, que pronostica por separado el tamaño de cada demanda y el tiempo entre demandas. La señal de rastreo divide la suma de los errores por el error absoluto medio; fuera de ±# el pronóstico está sesgado y conviene revisarlo.': 'For items that go several periods without demand, Croston’s method also competes: it forecasts separately the size of each demand and the time between demands. The tracking signal divides the sum of errors by the mean absolute error; outside ±# the forecast is biased and should be reviewed.',
    '#. Cumplimiento del suministro': '#. Supply performance',
    'Con la hoja Recepciones se mide, por artículo, el porcentaje de entregas a tiempo, el atraso promedio y la desviación del lead time. Esa desviación define la variabilidad del suministro cuando no se fijó a mano, y entra al inventario de seguridad de las políticas clásicas con': 'With the Recepciones sheet the app measures, per item, the on-time delivery percentage, the average delay and the lead time deviation. That deviation sets supply variability when it was not set by hand, and enters the safety stock of the classic policies with',
    '. El surtido teórico del mín-máx es': '. The theoretical fill rate of min-max is',
    '# − faltante esperado por ciclo ÷ lote': '# − expected shortage per cycle ÷ lot',
    '#. Lote económico, indicadores y conteo cíclico': '#. Economic order quantity, indicators and cycle counting',
    'se calcula el lote económico': 'the economic order quantity is computed as', 'Con': 'With',
    '√(# × demanda anual × costo de pedir ÷ costo de mantener)': '√(# × annual demand × ordering cost ÷ holding cost)',
    'y se compara con la zona verde; es una referencia para negociar pedidos mínimos, no cambia las zonas. Analítica muestra la rotación, los días de inventario, el inventario sobre el tope verde y el inmovilizado, y cuántos artículos contar cada día según su clase ABC.': 'and compared with the green zone; it is a reference for negotiating minimum order quantities and does not change the zones. Analytics shows turns, days of inventory, inventory above top of green and idle inventory, and how many items to count each day by ABC class.',
    '#. Centralizar o descentralizar': '#. Centralize or decentralize',
    'En distribución, la pestaña de la red compara el inventario promedio objetivo de tres diseños: buffer en el centro y en las sedes, solo en el centro, o solo en las sedes. La variabilidad agrupada es menor que la suma de las variabilidades de cada sede; esa es la ganancia de centralizar, a cambio de que el cliente espere el traslado.': 'In distribution, the network tab compares the target average inventory of three designs: buffer at the hub and at the sites, hub only, or sites only. Pooled variability is lower than the sum of each site’s variability; that is the gain from centralizing, in exchange for the customer waiting for the transfer.'
  };
  for (k in E) if (Object.prototype.hasOwnProperty.call(E, k)) D[k] = E[k];
})();
