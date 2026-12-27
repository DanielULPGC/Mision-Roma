# Las manos que construyeron la historia · v3.40 (edición para GitHub Pages)

Proyecto «Las manos que construyeron la historia». Geometría, patrimonio histórico y realidad aumentada en Educación Primaria (5.º y 6.º).

## Autoría

- **Daniel Becerra Romero**, Departamento de Didácticas Específicas, Facultad de Ciencias de la Educación, Universidad de Las Palmas de Gran Canaria (ULPGC).
- **Alejandro Santana Sánchez** y **Eduardo Quevedo Gutiérrez**, Departamento de Matemáticas, área de Didáctica de las Matemáticas, Universidad de Las Palmas de Gran Canaria.

## Marco del proyecto

La página se abre con la portada del proyecto «Las manos que construyeron la historia», que incluye una línea del tiempo. El recorrido va **desde la Prehistoria en adelante**: Prehistoria, Edad Antigua, Edad Media, Edad Moderna y Edad Contemporánea. Los cinco capítulos están disponibles:

| Edad | Capítulo | Archivo |
|---|---|---|
| Prehistoria | **Las primeras manos** | `prehistoria.html` |
| Edad Antigua | **Misión Roma · El acueducto** | `index.html` (abre la portada; `index.html#roma` abre el capítulo directamente) |
| Edad Media | **El compás y la piedra** | `edad-media.html` |
| Edad Moderna | **Nuevos horizontes** | `edad-moderna.html` |
| Edad Contemporánea | **Hierro, luz y viento** | `edad-contemporanea.html` |

Al terminar cada capítulo, un botón lleva al siguiente, en orden cronológico, hasta la Edad Contemporánea.

**Navegación:**
- «← Línea del tiempo» vuelve a la portada y apaga la cámara.
- «← Etapa anterior» y «Siguiente etapa →» mueven entre etapas.
- El botón «atrás» del navegador o de la tableta recorre el mismo camino a la inversa.

## Bienvenida y pasaporte del aprendiz (`bienvenida.html`, v3.9)

Es la **pantalla de inicio del sitio**: quien abre `https://danielulpgc.github.io/Mision-Roma/` llega a la bienvenida.

| Para abrir… | Dirección |
|---|---|
| La bienvenida (inicio) | `…/Mision-Roma/` o `…/bienvenida.html` |
| La línea del tiempo | `…/index.html#linea` (botón «Ver la línea del tiempo» de la bienvenida) |
| Misión Roma directamente | `…/index.html#roma` |
| Modo docente, sin pasar por la bienvenida | `…/?docente` |

Los botones «← Línea del tiempo» de los capítulos llevan a la línea del tiempo, no a la bienvenida. Al recargar la línea del tiempo se sigue en ella.

- **La mano en la pared.** La página abre con la pared de una cueva. El alumnado mantiene pulsado (o usa el botón del teclado) y sopla pigmento alrededor de una mano dibujada; al retirarla queda la mano en negativo. Un texto breve la relaciona con la mano de El Castillo (Cantabria), de al menos 37 300 años (Pike et al., 2012, https://doi.org/10.1126/science.1219957). La mano es un dibujo, no la de quien juega: no se usa la cámara.
- **El pasaporte.** Tiene una tapa con la mano que se ha dejado en la cueva y una página por capítulo, en orden cronológico. Cada página muestra qué se hará con las manos, cuántas etapas están hechas (lee el progreso que guarda cada capítulo) y un enlace para entrar o seguir.
- **Ideas previas.** Antes de entrar, cada página plantea una pregunta sencilla con tres opciones, sin nota. Al completar el capítulo, se estampa el sello y aparece «Antes pensabas…» junto con la respuesta comprobada. Sirve para iniciar la sesión en el aula activando conocimientos previos.
- **Sellos.** Son dibujos originales (pintadera, arcos, rosetón, carabela y faro). La primera vez que se ve un sello nuevo, se estampa con una animación, que no aparece si el sistema pide reducir el movimiento.
- **Privacidad.** Los datos se guardan solo en el navegador (detalle en el apartado «Privacidad»). El botón «Empezar de cero» borra el pasaporte abierto junto con su progreso en los capítulos.

## Novedades de la v3.40 (27-12-2026): explicar por qué y franja de fechas

- **«Explicar por qué».** Al terminar una etapa con predicción, cada alumno puede escribir su explicación (hasta 300 caracteres). Es opcional, no se corrige y no bloquea el avance.
- **De cinco a ocho etapas.** Se predice, se observa y se explica en la pintadera, el canal, los arcos, el ingenio y el puente, y ahora también en el portulano, el metro y el faro. Son las etapas en las que el resultado se ve en la escena. No se añade a las demás para no alargar los capítulos ni volverla rutinaria.
- **En el pasaporte.** Las explicaciones se leen y se pueden borrar en el pasaporte, y se incluyen en la descarga (HTML y CSV, columna `explicacion`). La predicción sigue sin guardarse.
- **Privacidad.** El texto se guarda solo en el navegador, dentro del pasaporte de cada código. La pantalla pide no escribir nombres ni datos personales y avisa de que otras personas que usen el equipo podrían leerlo. El código no es una contraseña.
- **Franja de fechas.** Cada capítulo empieza con sus etapas ordenadas en el tiempo, y el contexto de cada una marca su lugar. Avisa cuando se salta hacia delante o hacia atrás y cuando una fecha queda fuera de la edad del capítulo. No está a escala.
- **Todo en un solo archivo**, `lib/cuaderno.js`, común a los cinco capítulos y al pasaporte.
- **Límites.** Falta probarlo en el aula. Si dos personas comparten equipo y código, la explicación es de ambas: para que sea individual, cada una necesita su código o su cuaderno.

## Novedades de la v3.39 (27-12-2026): los cinco capítulos en 2D cuando falla el 3D

- **Las veinticinco etapas, sin WebGL.** Prehistoria, Edad Media, Edad Moderna y Edad Contemporánea se dibujan ahora en 2D, como Roma desde la v3.38: las mismas piezas, personas y paisaje, los mismos gestos y los mismos retos.
- **Un solo motor de dibujo.** `lib/dibujo2d.js` sirve a los cinco capítulos: un fallo se corrige una sola vez. Roma deja su dibujo propio y pasa a usarlo, con más detalle; conserva la lupa del corobate.
- **Si el 3D falla a mitad de una etapa**, a los tres segundos aparece el dibujo en 2D y se conserva lo hecho, en cualquier capítulo.
- **En equipos lentos**, el dibujo pierde algo de nitidez mientras hay movimiento y la recupera cuando la escena se detiene.
- **Para verlo en cualquier equipo**, añade `?dibujo=2d` a la dirección del capítulo, por ejemplo `prehistoria.html?dibujo=2d`.
- **Límites.** En 2D no se usa la cámara. Falta probarlo en los equipos del aula, en Safari y en Firefox.

## Novedades de la v3.38 (27-12-2026): Roma en 2D cuando falla el 3D

- **Las cinco etapas de Roma, sin WebGL.** Si el navegador no puede mostrar el 3D, la escena se dibuja en 2D con las mismas piezas, personas y paisaje. Las piezas se mueven con el dedo, el ratón o los controles, y los retos no cambian.
- **Si el 3D falla a mitad de la actividad**, a los tres segundos aparece el dibujo en 2D y se conserva lo hecho.
- **Para verlo en cualquier equipo**, añade `?dibujo=2d` a la dirección: `index.html?dibujo=2d#roma`.
- **Corobate.** El dibujo en 2D añade una lupa para ver si la plomada cae sobre la marca. Además se corrige un fallo que también afectaba al 3D: al nivelarlo arrastrando, el mismo gesto quitaba la exageración y terminaba la etapa sin dar tiempo a ver el canal.
- **Límites.** Es un piloto: los otros cuatro capítulos siguen sin dibujo cuando falla el 3D. En 2D no se usa la cámara. Falta probarlo en los equipos del aula.

## Novedades de la v3.37 (27-12-2026): situación de aprendizaje

- **«Las manos que construyeron Canarias».** La página `situacion-aprendizaje.html` reúne una propuesta de 12 sesiones de Conocimiento del Medio y Matemáticas para el tercer ciclo. Usa la etapa 5 de cada capítulo. Se enlaza desde la bienvenida y desde la línea del tiempo.
- **Materiales imprimibles.** La carpeta `materiales/` contiene las láminas, con dos hojas para 5.º, y un anexo con lista de control, registro, organizador, tarjetas, respuestas de cierre, guion y glosario.
- **Sin soluciones.** Las de las láminas se entregan aparte al profesorado.
- **Límites.** No se ha probado en el aula ni se ha cotejado con la plantilla oficial de la Consejería. El trimestre y los planes del centro quedan por completar. El dosier de fuentes aún no se publica.

## Novedades de la v3.36 (27-12-2026): rigor, aviso sin 3D y un pasaporte por código

- **Textos científicos.** Se corrigen el rosetón, las baldosas en perspectiva, las soluciones romanas para cruzar un valle, el reparto del agua y la fecha de las manos paleolíticas. Las respuestas de los retos no cambian.
- **Saltos en el tiempo.** Se avisa en la perspectiva y en el agua en Canarias, y el encabezado de la pintadera indica su periodo.
- **Sin WebGL.** Si el navegador no puede mostrar el 3D, el capítulo lo avisa y mantiene activos los textos y los botones. La escena no se dibuja: algunas etapas no se entienden sin ella. Falta una versión 2D.
- **Un pasaporte por código.** Al escribir otro código se puede empezar o abrir otro pasaporte, o corregir el código. Lo guardado hasta ahora se conserva.
- **Idea previa.** El pasaporte descargado ya no dice que una idea se ha revisado: la da por pendiente si el capítulo no está terminado y, si lo está, muestra la respuesta comprobada.

## Novedades de la v3.35 (27-12-2026): caña de azúcar, no bambú

- **Cañas rehechas.** En «Saber más», el trabajador del ingenio sostiene ahora una caña de azúcar reconocible, con nudos anchos, yemas y hojas. Las del haz también se han corregido.
- **Con fuentes.** Los rasgos de la planta están en `docs/matriz-evidencias.md`.

## Novedades de la v3.34 (27-12-2026): las figuras, de cerca

- **Diez imágenes más para observar.** «Saber más» muestra también al medidor, al cantero, al nivelador, al acequiero, a la obrera, al maestro de obra, a la pareja florentina, al trabajador del ingenio y a la vendedora de telas. Las figuras 3D de las escenas no cambian.
- **Rotuladas.** Están hechas con inteligencia artificial y así se indica. No son fotografías ni pruebas históricas.
- **Retocadas según las fuentes.** Las varas del medidor y de la vendedora miden lo que deben, el maestro lleva guantes, el barreño de la obrera lleva argamasa y la ropa de trabajo no está deshilachada.

## Novedades de la v3.33 (27-12-2026): el calafate, de cerca

- **Una imagen para observar.** «Saber más» de la etapa 1 de la Edad Moderna muestra una reconstrucción realista del calafate, con una pregunta: qué sabemos y qué hemos imaginado. La figura 3D de la escena no cambia.
- **Rotulada.** La imagen está hecha con inteligencia artificial y así se indica. No es una fotografía ni una prueba histórica.
- **Límites.** Solo están documentados el oficio, las herramientas y el bonete de la gente de mar. No se ha localizado fuente para los botines con cordones.

## Novedades de la v3.32 (26-12-2026): últimos detalles de las figuras

- **Tres detalles según las fuentes.** El calafate lleva el bonete rojo y cónico de la gente de mar. El trabajador del ingenio calza alpargatas. El maestro de obra lleva guantes.
- **Páginas cotejadas** en copias digitalizadas: Pérez Cruz (1996), Viña Brito (2006), Rodríguez Pérez, Fernández Duro (1892-1893) y Bengtsson (2015). La camisa y las alpargatas del ingenio están en la p. 378 de Viña Brito, no en la 376.
- **Corrección.** Los pañuelos amarillos los describen dos viajeras: Elizabeth Murray (1859) y Olivia Stone (1887). La v3.31 citaba solo a la segunda.
- **Límites.** La forma exacta de las alpargatas es una reconstrucción. La carpeta de la FEDAC no permite dar páginas. Siguen sin consultar Frick (2002) y el original de Grau-Bassas.

## Novedades de la v3.31 (26-12-2026): revisión histórica de las figuras

- **Ropa según las fuentes.** El acequiero lleva camisa de manga larga y fajín negro. La vendedora de telas lleva justillo, pañuelo de hombros y pañuelo de cabeza anudado atrás. La pareja del cuadro viste a la moda florentina de hacia 1450.
- **«Lo sabemos» y «Lo hemos imaginado».** «Saber más» separa, en cada una de las once figuras, lo documentado de lo reconstruido.
- **Correcciones.** El ceñidor azul del acequiero no se ha localizado en la fuente citada. La toca y la saya de la obrera sí están documentadas. La ropa de la vendedora es de finales del siglo XIX. El relieve romano del cantero muestra solo las herramientas.
- **Límites.** Las figuras no son retratos. Algunas páginas citadas se leyeron en copias digitalizadas y están por cotejar (`docs/matriz-evidencias.md`).

## Novedades de la v3.30.1 (26-12-2026): adscripción completa

- La autoría indica el nombre completo de la universidad en las dos adscripciones.

## Novedades de la v3.30 (26-12-2026): pinza con la cámara

- **La pinza se reconoce mejor.** La separación entre el pulgar y el índice se mide ahora en la imagen. Desde la v3.12 se usaban las coordenadas 3D del detector, que a menudo separan las yemas cuando se tocan. Con 150 fotografías reales de dedos juntos, el cálculo anterior reconocía el 25 % y el nuevo, el 96 % (`docs/registro-decisiones.md`).
- **No se suelta sola.** Una imagen dudosa, o perder la mano menos de medio segundo, ya no suelta la pieza. Un botón no se pulsa dos veces si la pinza tiembla.
- **Más fácil acertar.** El círculo está en el punto exacto que agarra y se encoge al juntar los dedos. Si la pinza se cierra un poco fuera de un anillo azul, o un poco antes de llegar, también agarra.
- **Comprobar cámara y manos.** La prueba dura 12 segundos, cuenta las pinzas y muestra la separación mínima y máxima. Si la tarjeta gráfica da problemas, `?manos=cpu` en la dirección la evita.
- **Portulano.** El anillo inicial de la regla quedaba fuera del mapa y no se podía agarrar.
- **Comprobado** en Chromium sin interfaz, con fotografías de manos reales y con manos simuladas. **Sin comprobar:** la cámara con manos en directo y los equipos del aula. Un puño cerrado puede contar como pinza.

## Novedades de la v3.29 (26-12-2026): inicio, mapa de Canarias y enunciado de las velas

- **Pantalla de inicio y pasaporte.** Tienen el mismo aspecto que las etapas: barra granate, fichas de papel y los mismos botones. La barra lleva a la mano, al pasaporte y a la línea del tiempo. La cueva sigue de fondo.
- **Línea del tiempo y paneles.** La presentación de cada capítulo, «Contexto», «Saber más», la comprobación de la cámara y el final usan también ese aspecto.
- **Portulano.** Las costas y las ocho islas Canarias tienen su forma real, y un recuadro las muestra de cerca con sus nombres. Son las costas actuales (Natural Earth, dominio público, simplificadas), no las que dibujó Dulcert. El rumbo y la distancia no cambian. La regla llega ahora hasta Lanzarote; antes se quedaba corta.
- **Velas.** Los enunciados dicen las medidas de cada vela: «la misma base y la misma altura» se podía entender como que la base y la altura medían lo mismo.

## Novedades de la v3.28 (26-12-2026): autoría

- **Autoría** del recurso en la bienvenida, la línea del tiempo, la entrada del área docente, este archivo y los metadatos de las siete páginas.
- **Matriz de evidencias.** Corregida la página de los partícipes de la Heredad de Arucas y Firgas (p. 384).

## Novedades de la v3.27 (26-12-2026): correcciones de la auditoría

- **Faro.** Al conseguir el ajuste, los haces dejan de moverse mientras se responde.
- **Vasija.** El cuaderno muestra las jarras usadas en lugar del total, y las tres opciones son siempre distintas.
- **Puente.** Sin peso, el cuaderno ya no dice que una viga sin diagonales es rígida.
- **Ciudadela.** Los baluartes se pueden colocar girando hacia los dos lados.
- **Pintadera.** La tira se actualiza con cada sello nuevo, el soporte es siempre papel y hay un «motivo de ensayo» sin simetría, inventado para la actividad, con el que se ve bien cómo cambia el dibujo. El menú es más alto en el móvil.
- **Lacería.** Dos preguntas en lugar de cuatro: los grados del giro y el tipo de ángulo.
- **Portulano, población y nivelación.** Se revisan enunciados, opciones y avisos.
- **Textos al día.** Poblamiento de Canarias (Santana et al., 2024, https://doi.org/10.1073/pnas.2302924121), censo anual (INE), producción renovable de El Hierro en 2025 (Red Eléctrica) y expedición al meridiano.
- **Anillos azules** en cuatro etapas más: terreno, mano en la pared, ciudadela y portulano.
- **Comprobado** en Chromium sin interfaz, con ratón y controles alternativos. **Sin comprobar:** cámara con manos reales y equipos del aula.

## Novedades de la v3.26 (26-12-2026): la veta de la madera

- **Madera más fiel.** La textura anterior parecía formada por ondas. Ahora tiene anillos de anchura irregular y fibras finas, y la veta corre a lo largo de cada tabla, viga o mástil. Se nota sobre todo en las ruedas del ingenio, el casco de la carabela y el corobate.
- **Suelos de tablas.** Los suelos de madera del puerto y del taller se ven como tablas con sus juntas.
- **Cuaderno de la carabela.** Al terminar la etapa, el cuaderno muestra las dos áreas en lugar de seguir pidiendo que se calculen.
- **Avisos al día.** Se retiran tres avisos ya resueltos: la fecha de la Heredad de Aguas de Arucas y Firgas y, en dos lugares, el cotejo de los códigos curriculares con el BOC.
- **Alcance.** La veta es un dibujo generado en el navegador: no representa una especie concreta ni reconstruye cómo se ensamblaban las ruedas de un ingenio. No cambia ninguna actividad.
- **Comprobado** en Chromium sin interfaz, a 1024 × 768: doce etapas de los cinco capítulos, sin errores de página, y la etapa de la carabela completa. **Sin comprobar:** la fluidez en los equipos del aula.

## Novedades de la v3.25 (26-12-2026): predecir antes de actuar

- **En una etapa de cada capítulo se pide una idea antes de actuar.** El alumnado elige qué cree que pasará, lo comprueba con las manos y compara su idea con lo ocurrido. La pantalla le propone comentar el porqué con su grupo.
- **La idea no se corrige ni cuenta como fallo.** Queda a la vista mientras se comprueba, no se guarda en el pasaporte y pedir una pista en ese momento tampoco se registra.

| Capítulo | Etapa | Qué se predice |
|---|---|---|
| Prehistoria | 5. La pintadera | Qué parte del barro dejará color |
| Misión Roma | 2. Nivelar el canal | Hasta dónde llegará el agua |
| Edad Media | 2. Los arcos | Qué altura tendrá el arco apuntado frente al de medio punto |
| Edad Moderna | 5. El ingenio | Cómo girará el molino respecto a la rueda grande |
| Edad Contemporánea | 2. El puente | Qué le pasará a la viga con el peso |

- **Fundamento curricular.** Conocimiento del Medio, tercer ciclo, criterios 2.1 (formular preguntas y realizar predicciones razonadas) y 2.4 (comparar los resultados con las predicciones).
- **Fundamento didáctico.** La secuencia predecir, observar y explicar procede de White y Gunstone (1992), *Probing Understanding* (Falmer Press). Brod (2021, https://doi.org/10.3758/s13423-021-01904-1) revisa la predicción como estrategia de aprendizaje: la sorpresa ante un resultado inesperado ayuda a atender a la respuesta correcta. Breitwieser y Brod (2021, https://doi.org/10.1111/cdev.13393) hallaron en 25 niños y niñas de 9 a 11 años que predecir les ayudaba a recordar más datos que inventar ejemplos. Son estudios sobre recuerdo de datos; no demuestran el efecto de este recurso, que no se ha evaluado en el aula.
- **Textos de contexto.** Se retiran o se cambian las frases que adelantaban el resultado.
- **Comprobado** en Chromium sin interfaz: las cinco etapas en cinco tamaños de pantalla, con ratón, con teclado para elegir la idea y con movimiento reducido; axe, sin infracciones en dos tamaños. **Limitación:** en un móvil apaisado, el cuaderno de datos queda tapado en parte. **Sin comprobar:** cámara con manos reales, equipos del aula y lector de pantalla.

## Novedades de la v3.24 (26-12-2026): la línea del tiempo es un muro de manos

- **Cinco losas, una por edad.** Cada una guarda un hueco con la silueta de una mano; al completar las cinco etapas del capítulo aparece la huella, hecha con una técnica de esa época: pigmento soplado, barro de teja, piedra tallada, dibujo a pluma y los 21 puntos con los que un ordenador reconoce la mano.
- **El muro muestra el progreso de cada capítulo** («3 de 5 etapas»), que se guarda solo en el navegador. En el modo docente se ven todas las huellas.
- **Una franja a escala compara cuánto duró cada edad,** porque las cinco losas miden lo mismo y las edades no.
- **Comprobado** en Chromium sin interfaz: cinco tamaños de pantalla y axe, sin infracciones en dos de ellos. **Sin comprobar:** equipos del aula y lector de pantalla.

## Novedades de la v3.23.1 (26-12-2026): rúbrica contrastada con las oficiales de Matemáticas

- **Se ajustan tres filas al nivel que piden las rúbricas oficiales.** Para Suficiente / Bien ya hace falta justificar la estrategia y argumentar la explicación (Matemáticas 2.1 y 6.2), y relacionar los hechos en el tiempo (Conocimiento del Medio 7.1). La versión anterior situaba parte de ello en Notable.

## Novedades de la v3.23 (26-12-2026): rúbrica cualitativa en el área del profesorado

- **La rúbrica pasa de cuatro niveles numerados a los calificadores de Primaria:** Insuficiente, Suficiente / Bien, Notable y Sobresaliente. Las instrucciones de evaluación de Canarias vigentes desde el curso 2026/2027 excluyen los calificadores numéricos en esta etapa.
- **Cada fila concreta un criterio de evaluación** del Decreto 211/2022: Matemáticas 2.1, 2.3 y 6.2, y Conocimiento del Medio 7.1, 7.2 y 5.3. Una tabla indica qué filas usar en cada capítulo y ciclo.
- **Autoevaluación para el alumnado,** sin calificación y con un espacio para el próximo paso.
- **Límites:** es una propuesta que no sustituye a las rúbricas oficiales y que no se ha probado en el aula.

## Novedades de la v3.22 (26-12-2026): para qué servía cada obra (los cinco capítulos)

- **Todos los finales de etapa muestran ya la utilidad de lo aprendido**, en lugar del confeti. Con el movimiento reducido se ve el resultado sin animación.
  - *Prehistoria:* el bifaz abre una piel, aparecen más manos en la pared, la vasija guarda grano, el sol ilumina la cámara del dolmen y el sello repite su dibujo.
  - *Misión Roma:* el agua cruza el valle, llena la fuente, pasa por un acueducto cada vez más largo, corre con la pendiente real y riega las tres fincas.
  - *Edad Media:* la latitud se lleva a un mapa, los arcos forman una nave, la vidriera ilumina el suelo, la lacería cubre la pared y un barco viaja a Lanzarote.
  - *Edad Moderna:* la carabela navega, el cuadro queda terminado, los baluartes vigilan los muros, los triángulos forman una cadena y el ingenio da panes de azúcar.
- **Lo que no se sabe, se dice.** En las manos de la cueva y en las pintaderas, el final recuerda que su función sigue en estudio.
- **El capítulo termina cuando se quiere** en los cinco: un botón sustituye al panel que se abría solo.
- **Comprobado** en Chromium sin interfaz: las veinte etapas completas en cinco tamaños de pantalla y otra vez con el movimiento reducido; las acciones principales con el ratón; axe, sin infracciones en dos tamaños. **Sin comprobar:** la cámara y la pinza con manos reales, los equipos del aula y un lector de pantalla.

## Novedades de la v3.21 (26-12-2026): para qué servía cada obra (Edad Contemporánea)

- **Al terminar una etapa, la escena muestra para qué sirvió la obra**, en lugar del confeti: el mismo metro en tres lugares, la barquilla que cruza la ría, el barco que ve de noche los destellos, la barra de 1900 repetida dentro de la de 2001 y las casas de El Hierro con luz. Quien tiene activado el movimiento reducido ve el resultado sin animación.
- **Cada cosa en su sitio.** El barco del faro está en el mar y el Puente de Vizcaya cruza una ría con agua; antes los dos estaban sobre tierra.
- **Los depósitos de Gorona se entienden mejor.** Un corte de la ladera muestra el agua en el depósito de arriba y en el de abajo, y la tubería por la que sube o baja. El tercer momento del día es de noche.
- **El capítulo termina cuando se quiere.** El último panel ya no se abre solo: hay un botón para terminar, después de ver el final.
- **Comprobado** en Chromium sin interfaz: las cinco etapas completas en cinco tamaños de pantalla y sus acciones con el ratón; axe, sin infracciones en dos tamaños. **Sin comprobar:** la cámara y la pinza con manos reales, los equipos del aula y un lector de pantalla.

## Novedades de la v3.20 (26-12-2026): pantalla de obra en Edad Contemporánea

- **Los cinco capítulos comparten ya el mismo diseño.** Reto fijo, respuestas grandes junto a la pregunta y un «cuaderno de datos». Las cuentas y las respuestas no cambian.
- **Manos y personas del oficio.** Una vendedora de telas con su vara (etapa 1), la mano del torrero en la manivela del faro (etapa 3), una mano con lápiz que sigue a la barra elegida (etapa 4) y una mano en la palanca de la central (etapa 5). Las fuentes están en «Saber más» y en `docs/matriz-evidencias.md`; los rasgos y buena parte de la ropa son una recreación. El puente es un modelo a otra escala, así que no lleva figuras.
- **Marcas de las reglas corregidas (etapa 1).** La vara se divide en cuartas y el metro, en decímetros. Antes ambos llevaban diez partes, también el trozo de metro que sobra, y sus marcas no valían 10 cm.
- **La barquilla parece una barquilla (etapa 2):** tiene suelo, techo y cabinas, y cuelga con cables de un carro.
- **Comprobado** en Chromium sin interfaz: las cinco etapas completas en cinco tamaños de pantalla y sus acciones con el ratón; axe, sin infracciones en dos tamaños. **Sin comprobar:** la cámara y la pinza con manos reales, los equipos del aula y un lector de pantalla.

## Novedades de la v3.19 (26-12-2026): pantalla de obra en Edad Moderna

- **Mismo diseño que los capítulos anteriores en las cinco etapas.** Reto fijo, respuestas grandes junto a la pregunta y un «cuaderno de cálculo» con los datos. Las cuentas y las respuestas no cambian.
- **Manos y personas del oficio.** Un calafate da la escala del barco (etapa 1), la mano de un pintor sigue al punto de fuga (etapa 2) y un trabajador lleva la caña al ingenio (etapa 5). Las fuentes están en «Saber más» y en `docs/matriz-evidencias.md`; los rasgos y parte de la ropa son una recreación. La ciudadela se ve desde arriba y el mapa está ampliado, así que no llevan figuras.
- **Personas dentro del cuadro (etapa 2).** Al encontrar el punto de fuga aparecen cuatro personas en la plaza, cerca y lejos: sus ojos quedan en la línea del horizonte.
- **El compás de puntas se ve (etapa 4)**, como en el portulano de la Edad Media.
- **La rueda hidráulica se distingue de la dentada (etapa 5).** Antes la rueda dentada la tapaba, y la base del molino no llegaba al suelo.
- **Comprobado** en Chromium sin interfaz: las cinco etapas completas en cinco tamaños de pantalla y sus arrastres con el ratón; axe, sin infracciones en dos tamaños. **Sin comprobar:** la cámara y la pinza con manos reales, los equipos del aula y un lector de pantalla.

## Novedades de la v3.18 (26-12-2026): pantalla de obra en Edad Media

- **Mismo diseño que Misión Roma y Prehistoria en las cinco etapas.** Reto fijo, respuestas grandes junto a la pregunta y un «cuaderno de taller» con los datos.
- **Manos y personas del oficio.** Una mano sostiene el astrolabio por la argolla (etapa 1), un maestro de obra lleva el compás y la vara (etapa 2) y una obrera transporta mortero (etapa 3). Sus fuentes están en «Saber más» y en `docs/matriz-evidencias.md`; la ropa es una recreación. La lacería y el portulano están ampliados, así que no llevan figuras.
- **El compás de puntas se ve (etapa 5).** Toma la medida en la barra de escala y avanza por el rumbo.
- **Un fallo corregido (etapa 1).** Al seguir arrastrando después de medir, el cuaderno cambiaba la altura del sol.
- **Comprobado** en Chromium sin interfaz: las cinco etapas completas en cinco tamaños de pantalla y sus arrastres con el ratón; axe, sin infracciones en dos tamaños. **Sin comprobar:** la cámara y la pinza con manos reales, los equipos del aula y un lector de pantalla.

## Novedades de la v3.17.2 (26-12-2026): la cuadrícula de la mano en la cueva

- **Se colorean todos los cuadros que toca la mano (Prehistoria, etapa 2).** Con el contorno nuevo quedaban sin color la punta del pulgar, la yema de un dedo y parte de la palma. La mano aparece ahora un poco girada y la cuadrícula se ha recolocado para que ningún cuadro quede tapado solo por una pizca.
- **Un criterio que se puede aplicar a la vista.** Cada cuadro lleva escrito su valor (1, entero; ½, trozo), de modo que no depende solo del color. Una línea discontinua marca la muñeca, desde donde se cuenta. La longitud no cambia; sí lo hacen las respuestas sobre la superficie y la pared libre (están en el solucionario).
- **Comprobado** en Chromium sin interfaz, en ordenador y en móvil vertical y apaisado. **Sin comprobar** en los equipos del aula.

## Novedades de la v3.17.1 (26-12-2026): la mano de la bienvenida

- **Una sola mano en todo el proyecto.** La mano de la portada deja de estar dibujada con formas simples: es la misma figura realista de la cueva de Prehistoria, con uñas, nudillos y piel. Cada vez sale un poco distinta (giro, dedos más o menos abiertos, derecha o izquierda) y su negativo copia exactamente su contorno.
- **También con la cámara.** La figura se adapta a la posición de la mano que localiza el detector. Si el equipo no puede mostrarla, aparece la mano anterior.
- **Comprobado** en Chromium sin interfaz, en ordenador y móvil, con ratón, con teclado y con posiciones de mano simuladas. **Sin comprobar:** la cámara con manos reales y la fluidez en los equipos del aula.

## Novedades de la v3.17 (26-12-2026): pantalla de obra en Prehistoria

- **Mismo diseño que Misión Roma en las cinco etapas.** Reto fijo, respuestas grandes junto a la pregunta y un «cuaderno de campo» con los datos. Los controles que no sirven en una fase se ocultan.
- **Una mano realista en la cueva (etapa 2).** Sustituye a la mano dibujada con formas simples. Mide lo mismo que la anterior. Como su contorno es otro, cambian los cuadros que ocupa y las respuestas sobre la superficie (están en el solucionario). Los trocitos de menos de un quinto de cuadro no se cuentan. Si la imagen no se carga, aparece la mano anterior.
- **La elección de la piedra (etapa 1)** se puede hacer en la escena o con botones, en orden cambiante.
- **Sin personas a escala.** El bifaz, la mano, la vasija y la pintadera se ven muy ampliados y el dolmen, desde arriba: una figura de cuerpo entero falsearía la escala.
- **Comprobado** en Chromium sin interfaz: las cinco etapas completas en ordenador, tableta y móvil, y sus arrastres con el ratón. **Sin comprobar:** la cámara y la pinza con manos reales, los equipos del aula y un lector de pantalla.

## Novedades de la v3.16 (26-12-2026): pantalla de obra en toda Misión Roma

- **Mismo diseño en las cinco etapas.** El reto fijo, las respuestas grandes junto a la pregunta y el «cuaderno de obra», que se probaron en la etapa 3, llegan a las etapas 1, 2, 4 y 5. Los contenidos, los cálculos y las respuestas no cambian.
- **Las manos de cada oficio.** Se añaden un medidor con su vara de diez pies (etapa 2), un nivelador junto al corobate (etapa 4) y un acequiero con ropa campesina de Gran Canaria de finales del siglo XIX (etapa 5). Las fuentes están en «Saber más» y en `docs/matriz-evidencias.md`; los rasgos, los gestos y parte de la ropa son un modelo didáctico. Cada figura pesa unos 0,8 MB y se descarga al entrar en su etapa; sin ella, la etapa funciona igual.
- **La etapa 1 no lleva figura, a propósito.** Representa 1200 m de terreno con las alturas exageradas: una persona falsearía la escala.
- **Etapa 1.** Al acertar, una arcada cruza el valle. El corte del terreno y la línea del canal ya no se deforman al estirar las alturas, y el encuadre se abre a medida que crece el relieve.
- **Comprobado** en Chromium sin interfaz: las etapas 1, 2, 4 y 5 completas en cinco tamaños de pantalla, y sus arrastres con el ratón. **Sin comprobar:** la cámara y la pinza con manos reales, los equipos del aula y un lector de pantalla.

## Novedades de la v3.15 (26-12-2026): respuestas siempre a la vista y etapa piloto

- **Las tablillas de respuesta ya no quedan tapadas.** En Misión Roma, la tablilla superior de las etapas 2 y 3 quedaba detrás del panel en tabletas y ordenadores. Ahora el encuadre tiene en cuenta las tablillas visibles en los cinco capítulos.
- **El dolmen ya no da la respuesta.** En Prehistoria, etapa 4, el rótulo del giro mostraba los grados mientras se preguntaban. Ahora aparecen después de acertar.
- **Las instrucciones se adaptan a la forma de mover.** Con la cámara se dice «haz pinza»; con el dedo, el ratón o el teclado, «pulsa» y «arrastra».
- **Etapa piloto: Roma, etapa 3 (Construir el pilar).** Prueba un diseño nuevo con el lenguaje visual del pasaporte: el reto queda siempre visible, las respuestas son botones grandes junto a la pregunta (valen para la pinza, el dedo, el ratón y el teclado), los datos forman un «cuaderno de obra» y un cantero con maza y cincel, modelado sobre una base anatómica de dominio público (MakeHuman, CC0), permite comparar tamaños. Mide 1,65 m, cerca de la media masculina de época romana en Italia central (164,4 cm; Giannecchini y Moggi-Cecchi, 2008, https://doi.org/10.1002/ajpa.20742); las fuentes de la ropa y las herramientas están en `docs/matriz-evidencias.md`. Las otras 24 etapas conservan su diseño.
- **Comprobado** en Chromium sin interfaz, con cinco tamaños de pantalla. **Sin comprobar:** la cámara y la pinza con manos reales, los equipos del aula y un lector de pantalla.

## Novedades de la v3.14 (22-12-2026): lectura, teclado y pinza

Revisión de las 25 etapas en cuatro tamaños de pantalla, con teclado y con una mano simulada. Son correcciones y añadidos; no cambia ninguna actividad.

**Contenido y didáctica**
- *Puente de Vizcaya:* se añade el contexto histórico, que faltaba (era la única de las 25 etapas sin él). El panel ya no muestra «Triángulos: 8» mientras se pregunta cuántos hay.
- *Dolmen:* el panel ya no indica los grados que faltan, porque son la respuesta a la pregunta sobre el giro.
- *Respuestas:* en el astrolabio y en las etapas 1 a 4 de la Edad Contemporánea, las opciones se barajan (la correcta salía siempre en el mismo lugar) y los botones de respuesta aparecen solo cuando se hace la pregunta.
- *Población de Canarias:* el mensaje final recoge el matiz de la v3.11.6 sobre el saldo migratorio, que solo estaba en el contexto y en «Saber más».

**Manos (cámara)**
- La pinza ya no atraviesa los paneles: antes, al hacer pinza sobre un texto, se movía la escena de detrás.
- Con la pinza se desplazan los textos largos («Contexto», «Saber más» y panel final), sin tocar la pantalla.
- Los deslizadores son más altos y resulta más fácil acertar en ellos.

**Lectura y accesibilidad**
- Los paneles se abren por el principio. En pantallas bajas o ampliadas se abrían por el final.
- El foco del teclado se conserva al cambiar de pregunta o de fase; antes se perdía y había que volver a recorrer la página (WCAG 2.4.3).
- Con un panel abierto, lo que queda detrás no recibe el foco ni lo lee el lector de pantalla.
- En el móvil, los botones pasan a otra línea en lugar de salirse de la pantalla (las bocas 6 a 8 de la cantonera no se podían pulsar). En apaisado, la instrucción se ve antes que las métricas y los controles no tapan el panel.
- La letra del panel, de las etapas y de los rótulos es mayor en tabletas, ordenadores y pizarra.

**Documentación.** La matriz curricular pública (`docs/alineacion-curricular.md`) ya no da los resultados de las etapas: están en la «Máquina del tiempo».

**Datos.** En el CSV, un nombre o un comentario que empiece por `=`, `+`, `-` o `@` se marca con un apóstrofo, para que la hoja de cálculo no lo ejecute como fórmula.

**Probado** en Chromium sin interfaz: las 25 etapas completas solo con el teclado, sin errores ni pérdidas de foco; 100 combinaciones de etapa y pantalla; axe (WCAG 2.2 AA) sin violaciones en tableta. La pinza se ha probado con una mano simulada. **Pendiente:** manos reales, Safari para iPad y tabletas del aula.

## Novedades de la v3.10 (revisión de la usuaria del 26-10-2026)

**Con la cámara, la pinza también pulsa botones.** Al acercar la pinza a un botón, un enlace, una casilla o un deslizador, este se marca en verde; al juntar los dedos se pulsa (o se arrastra el deslizador). La mano dibujada se ve ahora por encima de los paneles, para poder apuntar.

**Bienvenida y pasaporte:**
- **Mano real con la cámara** (botón «Usar mi mano real»). Con una mano abierta y quieta, el pigmento se sopla solo alrededor de su silueta real. Con dos manos, una queda abierta en la pared y la otra hace pinza y sopla donde está, como un tubo soplador. La imagen se procesa en el dispositivo y no se graba ni se envía.
- **Nombre o código** en la tapa del pasaporte, para el seguimiento docente. Se recomienda un código.
- **Registro por etapa** en los cinco capítulos: tiempo de trabajo (solo cuenta con la etapa a la vista y sin terminar), intentos fallidos y pistas usadas.
- **Valoración por edad:** al completar cada capítulo, el alumnado indica si los retos le han parecido fáciles, justos o difíciles, cuánto le han gustado y, si quiere, un comentario.
- **Descargas:** «Descargar mi pasaporte» genera un archivo HTML imprimible (con los datos también en formato JSON dentro del archivo); «Descargar los datos (CSV)» genera una tabla para hoja de cálculo. El alumnado los entrega por la vía que indique el docente. No hay servidor: nada se envía automáticamente.
- **Empezar de cero** (con doble pulsación de confirmación) borra el pasaporte abierto y su progreso en los cinco capítulos en ese navegador, para repetir la experiencia o dejar la tableta lista para otra persona.

**Contexto histórico de cada reto (Prehistoria).** Al entrar por primera vez en cada etapa se abre un panel «Contexto» con la época, la situación histórica y el reto, y puede volver a abrirse con el botón «Contexto». El motor lo admite en los cinco capítulos; de momento solo lo tienen las etapas de la Prehistoria.

**Prehistoria:**
- **Tallar.** Primero se elige la piedra entre cuatro: nódulo de sílex, canto pequeño, sílex con grietas y arenisca, con la explicación de por qué solo sirve el primero. Los golpes ya no se pasan de la línea, de modo que la forma y la simetría llegan exactamente al 100 %, y solo entonces se completa la talla. Al final, el alumnado traza el eje de simetría con la pinza (o elige entre vertical, horizontal e inclinado).
- **Pintar.** La mano mide ahora exactamente 4 cuadros (20 cm) desde la línea de la muñeca. La pregunta aclara que se mide la longitud, no la superficie, y se señalan la muñeca y la punta del dedo corazón. Se añaden dos preguntas de tercer ciclo: la superficie que tapa la mano (contando cuadros de 25 cm²) y la pared que queda libre (un panel de 44 × 32 cm menos la mano; la pared representa ahora 44 × 32 cm para que la mano se vea grande). Al final se comenta cuántas manos cabrían sin huecos y por qué en realidad caben menos.
- **Modelar.** Tras decorar la vasija, se mide su capacidad con jarras de 2 L, 1 L y 0,5 L: se vierte (o se saca, con el cartel «verter/sacar») hasta llenarla justo hasta el borde. La vasija se ve transparente para seguir el nivel del agua. Después se elige su capacidad aproximada.
- **Orientar.** El corredor empieza cada vez en una posición distinta (marcada con una línea discontinua). Tras orientarlo al este, el alumnado indica cuántos grados lo ha girado, por el camino más corto, y qué tipo de ángulo forma (agudo, recto, obtuso o llano). Un sector azul muestra el giro.
- **Canarias.** El menú de forma, técnica, orden y esquemas se muestra siempre, también con la cámara. «Borrar» deja la pintadera y el papel como al principio, y hay además «Limpiar solo el papel».

## Novedades de la v3.13 (9-12-2026): Gorona del Viento con más rigor

Cambios en la etapa 5 de la Edad Contemporánea («Hierro, luz y viento»), tras la auditoría del 9-12-2026:

- **Potencia y energía.** La actividad habla de «electricidad que sobra o falta» y «Saber más» incluye una nota para el profesorado: el MW mide potencia; la energía es esa potencia durante un tiempo (MWh).
- **Isla sostenible como proceso.**
  - El contexto, «Saber más» y el cierre explican que el agua devuelve menos energía de la que costó subirla.
  - También explican que, tras varios días sin viento, la isla aún usa la central de gasóleo.
  - Se da la cobertura renovable anual con su año: el 56,6 % en 2018 (Briongos et al., 2020, doi:10.3390/su12020668; Frydrychowicz-Jastrzębska, 2018, doi:10.3390/en11102812).
- **Escena.**
  - Se ven cinco aerogeneradores, como en la central real.
  - Una palanca de tres posiciones (bombear, parado, turbinar) muestra la decisión tomada.
- **Preguntas finales.** Son cuatro:
  - dos porcentajes: 20 % y 100 %;
  - la cadena de transformaciones de la energía (saber I.3.3);
  - qué ocurre cuando pasan días sin viento.
- **Accesibilidad.** Desaparece el avance automático a los 3,2 s: el alumnado pulsa «Continuar» cuando ha leído el resultado (WCAG 2.2.1).
- **Probado** con el teclado en Chromium sin interfaz: la etapa completa, sin errores.
- **Solucionario.** El solucionario y la matriz curricular de la Máquina del tiempo (etapa C5) están actualizados y cifrados con la misma contraseña.
- **Pendiente:** probar con manos reales.

## Novedades de la v3.12 (28-11-2026): toda la mano

- **Pinza más fiable.** La distancia entre pulgar e índice se mide con las coordenadas 3D que da el detector (en metros, relativas a la mano), de modo que la pinza depende menos de la inclinación; si faltan, se usa la imagen como antes. El punto de la pinza se suaviza con el filtro 1 € (Casiez, Roussel y Vogel, 2012, *CHI '12*, pp. 2527-2530, doi:10.1145/2207676.2208639), que estabiliza la mano quieta sin retrasar los movimientos rápidos. Los umbrales de confianza del detector suben de 0,5 a 0,6 para la detección y la presencia de la mano.
- **Silueta de toda la mano.** El esqueleto de líneas se sustituye por una silueta translúcida (palma, falanges con grosor decreciente y arranque del antebrazo) calculada con los 21 puntos; las yemas del pulgar y del índice se resaltan y la silueta se vuelve verde mientras agarra.
- **Giro de la muñeca.** En el dolmen (Prehistoria, etapa 4), el astrolabio y la lacería (Edad Media, etapas 1 y 4), tras hacer pinza sobre el objeto, el giro de la muñeca gira el objeto los mismos grados (1° de muñeca = 1° de objeto), que se muestran junto a la mano. El ángulo se vive como giro (MAT II.2.10). Si no se alcanza, se suelta y se repite, como con una llave. El ratón, el dedo y los deslizadores funcionan como antes.
- No se añaden modelos ni bibliotecas: todo se calcula con los 21 puntos del mismo detector.
- **Probado** con manos simuladas en Chromium sin interfaz (las cinco páginas, las 25 etapas, sin errores). **Pendiente:** probar con manos reales y en tabletas.

## Novedades de la v3.11.2 (29-10-2026)

**Mano de la bienvenida.** La mano que se deja en la pared tiene ahora una silueta anatómica, la misma para el ratón, el teclado y la cámara. Se construye a partir de los 21 puntos del modelo de manos: los dedos se estrechan hacia la punta y se abren en abanico, hay membranas entre los dedos, el pulgar nace de la base de la palma y la muñeca se prolonga en un antebrazo que se desvanece, como en las manos en negativo de las cuevas. Cada huella varía un poco en la apertura de los dedos, el pulgar y la longitud de los dedos. Desde la v3.11.3, mientras se sopla, la mano apoyada muestra el dorso con volumen, nudillos, pliegues y uñas; al retirarla, el pigmento queda algo más denso junto al borde, como en las manos reales. Desde la v3.11.4, la pared se dibuja a la resolución real de la pantalla (hasta el doble en tabletas y pantallas Retina), el pigmento es más fino y se concentra junto al contorno de los dedos, de modo que la silueta queda nítida; la mano apoyada se calcula una sola vez para no perder fluidez.

**Cantonera corregida (v3.11.5).** Al cotejar las fuentes de la matriz de evidencias se comprobó que la cantonera divide el agua en bocas iguales (cada una, una azada) y que cada heredero recibe tantas bocas como derechos tiene (Delgado Quintana, 2017). La etapa 5 de la Edad Antigua ya no usa bocas de abertura proporcional: el alumnado decide a qué finca va cada una de las ocho bocas y después calcula el reparto de otra cantonera de 12, 16 o 20 bocas. Se actualizaron el contexto, «Saber más», el solucionario del área docente y la matriz de evidencias, que ya no tiene afirmaciones pendientes de fuente. En la mano en negativo, la hipótesis de la «firma», sin respaldo en las fuentes revisadas, se sustituye por la del recuento. En la v3.11.6 se matiza la etapa 4 de la Edad Contemporánea: el saldo migratorio empezó a cambiar en la segunda mitad del siglo XX y se consolidó sobre todo desde finales de siglo.

## Novedades de la v3.11 (propuestas de mejora del 26-10-2026)

**Máquina del tiempo · área del profesorado** (`maquina-del-tiempo.html`). Se enlaza desde la bienvenida y desde la línea del tiempo. Contiene la guía didáctica, la fundamentación curricular, las instrucciones de uso y evaluación (con rúbrica cualitativa y autoevaluación), material de apoyo y ampliación por capítulo y el solucionario de las 25 etapas. El contenido se publica **cifrado** (AES-256-GCM con clave derivada por PBKDF2-SHA-256, 600 000 iteraciones) y solo se descifra en el navegador con la contraseña. En un sitio estático no se puede «ocultar» una página: sin cifrado, cualquiera podría leer el solucionario en el código fuente. El texto en claro y la herramienta de cifrado no están en el repositorio. Para cambiar la contraseña o el contenido, se vuelve a cifrar con `cifrar.mjs` (se entrega aparte).

**Contexto histórico en las 25 etapas.** El panel «Contexto» que ya tenía la Prehistoria se extiende a la Edad Antigua, la Media, la Moderna y la Contemporánea.

**Sin respuestas a la vista.** Se ha revisado «Saber más», las métricas y los enunciados de los cinco capítulos para que no adelanten la solución: por ejemplo, la medida de la tela en metros, «casi 5 veces», el 20 %, el ángulo interior del pentágono, los 40° de Toledo o los 20 cm de la mano. Donde hacía falta un ejemplo, se usan otros números.

**Prehistoria.** La mano de la cueva encaja con la cuadrícula: la palma y los dedos se recortan sobre cuadros de 5 cm, y la superficie se cuenta con cuadros enteros (verdes) y trozos (amarillos), que valen medio cuadro. La respuesta sale del dibujo real, no de una cifra fija.

**Edad Antigua (Misión Roma).**
- *Terreno:* el alumnado calcula la altura de la arcada restando cotas (canal − valle).
- *Nivelar:* se añade el problema de la pendiente del −8 % en un tramo de 2,5 m y se quita el volumen del prisma.
- *Construir:* primero se calcula cuántos sillares hacen falta para el pilar de 3,20 m; después se apilan; por último, se calculan el volumen del pilar y el de los sillares y se comparan.
- *Medir:* el enunciado de la etapa 4 es más claro.
- *Cantonera:* cada boca tiene una regla de 0 a 80 cm con la abertura rotulada; al final, el reparto se aplica sin tantear a una abertura nueva.

**Edad Media.**
- *Arcos:* se añaden una regla de 0 a 2 m y una mira con la distancia a A para localizar el punto medio.
- *Rosetón:* primero hay que abrir el compás hasta el radio.
- *Alhambra:* las piezas empiezan en posiciones al azar y, para cada una, se pregunta cuántos grados se ha girado y qué tipo de ángulo es.
- *Portulano:* la distancia se mide con un compás de puntas abierto como la barra de escala (500 km), paso a paso.

**Edad Moderna.**
- *Velas:* se explica que en la época «vela redonda» designaba la vela cuadrada o rectangular, y el alumnado calcula las dos áreas y cuántas veces es mayor la rectangular.
- *Perspectiva:* se corrige el aviso que pedía mover el cuadro y se añade una pregunta sobre posiciones de rectas (secantes, paralelas, perpendiculares, tangentes).
- *Ciudadela:* al colocar cada baluarte se ven el sector y los grados; desaparece la suma de 540° y se usa el enunciado propuesto (180° − 72°), con una pregunta sobre el tipo de los ángulos central e interior.
- *Meridiano:* primero se calcula el ángulo de la cumbre y después se mide la distancia con un compás de puntas y una escala visible (tramos de 2 km).
- *Ingenio:* antes de probar, el alumnado calcula los dientes (40 : 4) y luego lo comprueba.

**Edad Contemporánea.**
- *Metro:* el enunciado ya no da la medida en metros y centímetros.
- *Faro:* nuevo modelo de barco de vapor. Se exigen 3 haces y 15 s, y no basta cualquier combinación que dé 5 s. Los controles siguen activos durante la pregunta.
- *Población:* los datos del censo aparecen en un cuadro blanco con letra grande y oscura, sin sombras.
- *Gorona del Viento:* razonamiento guiado. En cada momento del día se calcula primero si sobra o falta energía y cuánta, y después se decide si bombear, turbinar o no hacer nada. Se sustituyen los arrastres de agua, que funcionaban mal.

## Capítulo «Las primeras manos» (Prehistoria)

| Etapa | Área | Qué hace el alumnado con las manos | Contenidos |
|---|---|---|---|
| 1. Tallar un bifaz | Geometría | Golpea el borde de una piedra para quitar lascas hasta que los dos lados son iguales. | Simetría axial, eje de simetría. |
| 2. La mano en la pared | Arte rupestre, medida | Sopla pigmento alrededor de una mano apoyada y mide el negativo con una cuadrícula de 5 cm. | Negativo/positivo, medida, multiplicación. |
| 3. Modelar una vasija | Geometría, medida | Ensancha o estrecha los anillos del barro hasta encajar con el modelo y lo decora con conchas. | Cuerpo de revolución, capacidad en litros, friso (traslación). |
| 4. Orientar el dolmen | Geografía, geometría | Gira el corredor del dolmen hasta que el sol del equinoccio entra en la cámara. | Ángulos en grados, puntos cardinales. |
| 5. La pintadera canaria | Patrimonio canario, geometría | Dibuja en un sector de la pintadera, que se repite al girar, y la estampa. | Simetría de rotación (360° : n), reflexión al estampar. |

**Fuentes del capítulo:**
- Lepre et al. (2011), *Nature*, 477, 82-85, https://doi.org/10.1038/nature10372
- Vallverdú et al. (2014), *PLoS ONE*, 9(7), e103634, https://doi.org/10.1371/journal.pone.0103634
- Pike et al. (2012), *Science*, 336, 1409-1413, https://doi.org/10.1126/science.1219957
- Hoffmann et al. (2018), *Science*, 359, 912-915, https://doi.org/10.1126/science.aap7778 (presentado como debate)
- White et al. (2020), *Journal of Human Evolution*, 144, 102640, https://doi.org/10.1016/j.jhevol.2019.102640
- Zilhão (2001), *PNAS*, 98(24), 14180-14185, https://doi.org/10.1073/pnas.241522898
- Lozano Rodríguez et al. (2024), *Science Advances*, https://doi.org/10.1126/sciadv.adp1295
- UNESCO, bienes n.º 310 (Altamira y arte rupestre del norte de España) y «Antequera Dolmens Site» (2016)
- El Museo Canario, catálogo «Pintaderas»
- Velasco-Vázquez et al. (2021), *Complutum*, 32(1), 167-189, https://doi.org/10.5209/cmpl.76453

**Simplificaciones declaradas:**
- La piedra, la mano (20 cm), la vasija y el dolmen son modelos.
- En la etapa 4, el horizonte es plano.
- La pintadera es circular, para mostrar la simetría de rotación; las reales son mayoritariamente rectangulares.
- La fecha de llegada de la primera población a Canarias («hace unos dos mil años») se presenta como discutida.

## Capítulo «El compás y la piedra» (Edad Media)

| Etapa | Área | Qué hace el alumnado con las manos | Contenidos |
|---|---|---|---|
| 1. Medir con el astrolabio | Historia de la ciencia, geometría | Gira la alidada hasta que la luz del sol pasa por sus dos agujeros y calcula lo que falta para 90°. | Medida de ángulos, ángulos complementarios, latitud. |
| 2. Del medio punto al arco apuntado | Arte, geometría | Clava el compás en el punto medio (románico) y después en cada apoyo (gótico). | Radio, diámetro y luz; triángulo equilátero; comparación de alturas. |
| 3. Trazar el rosetón | Geometría | Marca seis puntos con el compás abierto como el radio y colorea los pétalos. | Hexágono regular, simetría de rotación (órdenes 6 y 3). |
| 4. La lacería de la Alhambra | Patrimonio, geometría | Gira cuadrados hasta formar estrellas de ocho puntas. | Giros de 45°, 360° : 8, teselados. |
| 5. El portulano y Canarias | Geografía, medida | Gira una regla desde Mallorca hasta Lanzarote y estima la distancia con la escala. | Rumbos, rosa de 16 vientos (22,5°), escala. |

**Fuentes del capítulo:**
- History of Science Museum (Universidad de Oxford), Astrolabe Catalogue, inv. 55331 (al-Sahli, Toledo, 1068)
- Chaucer, G. (1391), *Treatise on the Astrolabe*, parte II, §2
- Wu, N. (2000), «Hugues Libergier and His Instruments», *Nexus Network Journal*, 2(4)
- Redondo de Fuenmayor, M. (2021), *Mirabilia Journal*, 32, 282-328
- Iparraguirre Martínez, J. (2023), «Mujeres en la construcción», *Base de datos digital de iconografía medieval*, UCM
- UNESCO: «Burgos Cathedral» (1984), Caminos de Santiago (1993), «Alhambra, Generalife and Albayzín, Granada» (1984)
- Díez Jorge, M. E. (2007), *Archivo Español de Arte*, 80(317), 25-43
- Quartapelle, A. (2017), *Revista de Historia Canaria*, 199, 11-37
- Quartapelle, A. (2023), *Revista de Historia Canaria*, 205, 323-336, https://doi.org/10.25145/j.histcan.2023.205.13

**Simplificaciones declaradas:**
- Altura del sol a mediodía en un equinoccio, en Toledo (≈ 50°).
- El arco apuntado es el «equilátero».
- La lacería es un patrón de dos cuadrados.
- El portulano es un esquema de costas orientativo, no una reproducción; los rumbos se miden en el plano del mapa.

## Capítulo «Nuevos horizontes» (Edad Moderna)

| Etapa | Qué hace el alumnado con las manos | Contenidos |
|---|---|---|
| 1. Las velas de la carabela (Gran Canaria, 1492) | Arrastra la esquina de la vela latina (triangular) hasta convertirla en redonda (rectangular). | Área del triángulo y del rectángulo; escala de Colón en Canarias. |
| 2. La perspectiva del Renacimiento | Mueve el punto de fuga hasta donde convergen los bordes de la plaza. | Horizonte, punto de fuga, rectas paralelas y tamaño aparente (Alberti, 1435). |
| 3. La ciudadela de Jaca (1592) | Coloca cinco baluartes girando la mano alrededor del centro. | Pentágono regular: 360° : 5 = 72°; ángulo interior de 108°. |
| 4. La expedición al meridiano (1735-1744) | Orienta dos rayos con los ángulos medidos hasta que se cortan en la cumbre. | Triangulación, ángulos de un triángulo y escala (Jorge Juan y Antonio de Ulloa). |
| 5. Canarias: el ingenio de azúcar (s. XVI) | Abre la compuerta de la acequia y cambia la rueda dentada del molino. | Proporcionalidad inversa: 40 : 10 = 4 vueltas. |

## Capítulo «Hierro, luz y viento» (Edad Contemporánea)

| Etapa | Qué hace el alumnado con las manos | Contenidos |
|---|---|---|
| 1. El metro (ley de 1849) | Mide una tela con varas de Burgos y después con metros. | Unidades antiguas y sistema métrico; 3 × 0,835905 m ≈ 2,51 m. |
| 2. El Puente de Vizcaya (1893) | Carga la barquilla y pone diagonales en la viga. | Rigidez del triángulo frente al cuadrado. |
| 3. El faro de Maspalomas (1890) | Ajusta el número de haces y el tiempo de cada vuelta. | 360° : n; un destello cada T : n segundos. |
| 4. La población de Canarias (1900-2001) | Sube cada barra hasta el dato del censo. | Gráfico de barras, escala y comparación (casi ×5). |
| 5. Canarias: Gorona del Viento (2014) | Calcula en tres momentos del día si sobra o falta electricidad y decide si bombear, turbinar o parar. | Igualdades, porcentajes y transformaciones de la energía; isla sostenible. |

## Capítulo «Misión Roma» (Edad Antigua): el proceso evolutivo

La actividad sigue el orden de una obra hidráulica real, en cinco etapas. Cada etapa se desbloquea al completar la anterior.

| Etapa | Área | Qué hace el alumnado con las manos | Contenidos |
|---|---|---|---|
| 1. Leer el terreno | Geografía | Estira las alturas del perfil y señala el valle donde el canal queda en el aire. | Perfil topográfico, cota, exageración vertical. |
| 2. Nivelar el canal | Matemáticas | Sube o baja el pilar hasta que los dos tramos bajan igual. | Pendiente en porcentaje, números enteros. |
| 3. Construir el pilar | Medida y geometría | Coloca sillares de 0,40 m hasta llegar a 3,20 m. | Prisma, volumen, arco de medio punto (radio y luz). |
| 4. Cómo lo hacían los romanos | Historia | Nivela un corobate con una cuña y quita la exageración del canal. | Instrumentos romanos, pendiente real, patrimonio. |
| 5. El agua en Canarias | Transferencia al territorio | Decide a qué finca va cada una de las ocho bocas iguales de una cantonera (1/2, 1/4 y 1/4) y calcula el reparto de otra. | Fracciones, porcentajes, proporcionalidad, patrimonio hidráulico canario. |

Todas las etapas se pueden hacer de tres formas:
- con las manos ante la cámara, haciendo pinza;
- con el dedo o el ratón;
- con los controles de «Otra forma de mover» (deslizadores y botones accesibles con teclado).

## Para el profesorado

- **Ayudas de juego (v3.8).** Son comunes a los cinco capítulos:
  - **Pista.** Cada etapa tiene dos pistas graduadas: la primera dice qué hacer y dónde; la segunda orienta el razonamiento sin dar la respuesta hecha. El botón se ilumina tras dos errores o tras 45 segundos sin avances.
  - **Anillos de agarre.** Unos anillos azules marcan lo que se puede mover mientras la etapa no está terminada. Con la cámara, el círculo de la pinza se pone verde cuando está sobre uno de ellos. En las etapas donde elegir el lugar es la propia tarea (el valle, el centro del arco, el borde del bifaz) no se muestran, para no dar la solución.
  - **Respuesta a la pinza.** Una onda verde confirma que se ha agarrado algo; una onda naranja discontinua indica que la pinza no ha tocado nada. Tras tres pinzas fallidas seguidas aparece una ayuda.
  - **Celebración.** Al completar una etapa por primera vez aparece un rótulo, confeti (no se muestra si el sistema pide reducir el movimiento) y el botón «Siguiente etapa» se ilumina.
  - **Sonido.** Sonidos breves y suaves, sintetizados en el navegador sin archivos: acierto, error, agarre y fanfarria final. El botón «Sonido» del panel superior los activa o desactiva, y la elección se recuerda en el navegador. Ningún mensaje depende solo del sonido.
  - **Faro de Maspalomas.** Los haces y los segundos por vuelta se controlan ahora por separado: la linterna cambia los haces y la esfera de la relojería, el tiempo. Antes, un mismo gesto cambiaba las dos cosas.
- **Máquina del tiempo (v3.11).** Área del profesorado cifrada con contraseña: `maquina-del-tiempo.html`. Guía, currículo, evaluación, material de apoyo y solucionario.
- **Modo docente.** Añade `?docente` a la dirección (por ejemplo, `http://localhost:8000/?docente`) para abrir cualquier etapa sin completar las anteriores.
- **Progreso.** Las etapas completadas se recuerdan solo en ese navegador. Para reiniciar, borra los datos del sitio en el navegador.
- **«Saber más».** Cada etapa tiene un panel con la explicación, preguntas y la fuente.
- **Decorados (v3.5).** Cada etapa tiene un telón pintado en el navegador acorde con su época y lugar (sabana del lago Turkana, cueva, aldea neolítica, cumbres de Gran Canaria, valle de Segovia, barranco con bancales, Toledo, obra de una catedral, nave gótica, patio nazarí, puerto de Mallorca), con suelo, niebla y luz propios. Al mostrar la imagen de la cámara, el decorado se retira.
- **Bifaz (v3.5).** El nódulo empieza cubierto de córtex; cada golpe saca una lasca invasora de una cara distinta (talla bifacial), con negativos en abanico, ondas de percusión y retoque final del filo. Puede conservar córtex en la base, como muchos bifaces.
- **Cerámica cardial (v3.5).** Pasta parda bruñida con manchas de cocción. Las impresiones se graban en la superficie de la vasija (siguen su curvatura) y reproducen el borde dentado de la valva de berberecho; se ordenan en una franja del hombro, como en la decoración cardial.
- **Pintadera (v3.6).** Se añaden la excisión (vaciar una figura que acompaña a la forma del campo; 60 piezas del catálogo) y la forma rómbica (3 piezas).
- **Pintadera (v3.5.1).** Rehecha a partir de Cruz de Mercadal, Delgado Darias y Velasco Vázquez (2013), *Pintaderas de El Museo Canario* (ISBN 978-84-695-6874-3). Tiene cuerpo (campo, laterales y dorso) y apéndice perforado, que se ve al girar la pieza. Se elige entre las cuatro formas más frecuentes del catálogo: rectangular (77 de 183 matrices simples), cuadrada (34), circular (29) y triangular (29). Cada forma tiene su simetría: orden 2, 4, 3 o libre en la circular. Se decora con punzón (impresión, la técnica más frecuente) o con incisión. El botón «Esquema del museo» muestra hileras que siguen la forma del campo, como en los esquemas pautados del catálogo. La medida real y el área del campo se muestran en pantalla. Al estampar, la imagen sale al revés (reflejo) y en negativo.
- **Calidad gráfica.** Por defecto se usa la calidad alta: materiales con textura (granito, caliza, barro, sílex, latón, estuco, vidriado, pergamino y madera), sombras suaves, reflejos, aristas biseladas, trazos con grosor real y lienzos de 1024 a 1536 píxeles. Las texturas se generan en el propio navegador, sin descargar imágenes. Si el equipo no llega a 24 imágenes por segundo durante unos 4 segundos, la actividad quita las sombras y baja la resolución por sí sola.
  - `?calidad=ligera` arranca directamente en modo ligero (útil en tabletas antiguas).
  - `?calidad=alta` mantiene siempre la calidad máxima (útil para proyectar en la pizarra digital o hacer capturas).
  - Se pueden combinar: `?docente&calidad=ligera`.

### Datos inventados y simplificaciones (declarados en la propia actividad)
- El terreno de la etapa 1 y las fincas y cifras de la etapa 5 son inventados.
- Las etapas 2 y 3 usan exageración vertical (−8 %). La etapa 4 muestra la pendiente de ejemplo, 0,3 %.
- En la cantonera, las ocho bocas son iguales y cada una equivale a una azada; las reales tenían también bocas de media o de doble capacidad.

### Fuentes de contenido
- Vitruvio, *De architectura*, VIII, 5: descripción del corobate. VIII, 6: pendiente de los canales.
- Lewis, M. (1999). Vitruvius and Greek aqueducts. *Papers of the British School at Rome*, *67*, 145-172. https://doi.org/10.1017/S0068246200004530. Explica que los manuscritos de Vitruvio y de Plinio dan cifras de pendiente distintas.
- UNESCO, «Old Town of Segovia and its Aqueduct», inscrito en 1985: https://whc.unesco.org/en/list/311
- Real Academia Española, *Tesoro de los diccionarios históricos de la lengua española*, entrada «cantonera»: https://www.rae.es/tdhle/cantonera
- Las fuentes de los capítulos de la Edad Moderna y de la Edad Contemporánea figuran en el panel «Saber más» de cada etapa y en [`docs/matriz-evidencias.md`](docs/matriz-evidencias.md).
- Heredad de Aguas de Arucas y Firgas. La propia Heredad sitúa su fundación en 1505, según Alemán Ruiz et al. (2017); no se ha localizado el documento fundacional. Las fuentes están en [`docs/matriz-evidencias.md`](docs/matriz-evidencias.md).

### Encaje curricular (Decreto 211/2022, Canarias)

La matriz completa está en [`docs/alineacion-curricular.md`](docs/alineacion-curricular.md). En resumen:
- **Matemáticas:** todas las etapas trabajan saberes del tercer ciclo, como simetrías y giros, ángulos, áreas, volumen, escalas, porcentajes, fracciones y el uso del compás. El saber III.1.4 cita expresamente la realidad aumentada.
- **Conocimiento del Medio:** el currículo canario sitúa la Prehistoria y la Edad Antigua en el **segundo ciclo** (saberes III.2.3-2.5). En el tercer ciclo están la Edad Media, la Moderna y la Contemporánea, y la sociedad indígena canaria (III.2.1; criterio 7.2).
  - En 5.º y 6.º, la pintadera y el capítulo de la Edad Media encajan de lleno.
  - Las demás etapas de la Prehistoria y de Roma sirven para activar conocimientos previos y dar contexto a la geometría. También pueden usarse en 3.º y 4.º.
- Los códigos se cotejaron con el texto oficial del BOC n.º 231, de 23 de noviembre de 2022 (29-10-2026).

### Documentación del protocolo ARQ-3D-01 (adopción parcial)
- [`docs/matriz-evidencias.md`](docs/matriz-evidencias.md): qué está documentado, qué es interpretación y qué es modelo didáctico.
- [`docs/registro-decisiones.md`](docs/registro-decisiones.md): decisiones de diseño por versión.
- [`docs/alineacion-curricular.md`](docs/alineacion-curricular.md): matriz curricular e instrumentos de evaluación.

## Puesta en marcha

### 1. Modelo de manos

**Incluido desde la v3.6.1** en `modelo/hand_landmarker.task`. Es la copia descargada de Google por la usuaria, comprobada con su tamaño y su huella. Si alguna vez hubiera que reponerlo, descárgalo desde:

`https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`

Guárdalo como `modelo/hand_landmarker.task` y súbelo a la carpeta `modelo/` del repositorio («Add file → Upload files» en GitHub).

**Comprobación:** el archivo correcto ocupa 7 819 105 bytes y su huella SHA-256 es `fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1`. El panel `?diagnostico` la comprueba solo; también puede hacerse a mano:
- Windows: `certutil -hashfile hand_landmarker.task SHA256`
- macOS o Linux: `shasum -a 256 hand_landmarker.task`

Antes de redistribuirlo fuera del centro, revisa sus condiciones de uso en la documentación de MediaPipe.

### 2. Modelo remoto (desactivado en esta edición)

Esta edición trae `PERMITIR_MODELO_REMOTO = false`: la página nunca descarga el modelo de Google. Si quieres permitirlo, cambia el valor a `true`.

### 2 bis. Valores posibles

En `index.html` y en los otros cuatro capítulos está la línea `const PERMITIR_MODELO_REMOTO = false;`.
- Con `true`, si falta el modelo local, se descarga de Google.
- Con `false`, nada sale del centro. Si falta el modelo, la actividad pasa al modo táctil con un aviso.

### 3. Publicar en GitHub Pages

1. En github.com, crea un repositorio **público** (por ejemplo, `mision-roma`). Con la cuenta gratuita, Pages solo funciona en repositorios públicos.
2. Entra en «Add file → Upload files» y arrastra **el contenido** de esta carpeta, de modo que `index.html` quede en la raíz. Pulsa «Commit changes».
3. Entra en «Settings → Pages» y elige «Deploy from a branch», `main` y `/ (root)`. Pulsa «Save».
4. Abre `https://TU-USUARIO.github.io/mision-roma/`. Para el modo docente, añade `?docente` al final.

GitHub registra la IP de quienes visitan el sitio. Comunícalo al delegado o la delegada de protección de datos antes de usarlo con alumnado.

### 3 bis. Servir la carpeta en otro sitio

No funciona con doble clic: los navegadores bloquean los módulos y la cámara en `file://`.

- **En el propio equipo:** ejecuta `python3 -m http.server 8000` en la carpeta y abre `http://localhost:8000`.
- **En las tabletas:** publica la carpeta en un servidor con **https**. Sin https funciona en modo táctil, pero no con las manos.

### 4. Comprobar la integridad

Ejecuta `sha256sum -c MANIFIESTO.txt`. Además, la página verifica `lib/three.module.js` y `lib/vision_bundle.mjs` con SRI.

## Si la cámara no funciona

Pulsa **«Comprobar cámara y manos»** en la pantalla de inicio, o abre la dirección añadiendo `?diagnostico`. El panel revisa cada requisito y propone la solución. «Probar la cámara ahora» hace una prueba de 4 segundos e indica si ve manos y a qué velocidad.

| Síntoma | Causa | Solución |
|---|---|---|
| «Falta el archivo modelo/hand_landmarker.task» | No se ha subido el modelo (es la causa más frecuente). | Descárgalo con el enlace de `modelo/LEEME.txt`, guárdalo con ese nombre exacto en `modelo/` y súbelo al repositorio. |
| No pasa nada al abrir el archivo | Se ha abierto con doble clic (`file://`). | Usa la dirección de GitHub Pages o un servidor local. |
| «La dirección no es segura» | Página servida por `http://` desde otra máquina. | Usa `https://` (GitHub Pages lo hace por defecto) o `localhost`. |
| «Permiso de cámara denegado» | Se pulsó «Bloquear». | Permite la cámara desde el candado de la barra de direcciones y recarga. |
| La cámara funciona pero no veo nada del vídeo | La imagen está oculta por privacidad. | Marca «Ver mi imagen…» al empezar o pulsa «Mostrar mi imagen». |
| «No veo ninguna mano» | Distancia, luz o encuadre. | Mano a 30-60 cm de la cámara, con buena luz y la palma hacia la pantalla. |
| Va a saltos | Equipo lento. | Si la GPU falla, la página cambia sola a CPU. Si sigue lento, usa el modo táctil. |

El indicador **«Cámara: …»**, bajo el panel superior, muestra en todo momento si la cámara está activa, cuántas manos ve y si se está agarrando algo.

## Privacidad

- La imagen se procesa en el dispositivo y no se graba ni se envía.
- Por defecto solo se ven unas manos dibujadas, no la imagen del alumnado.
- La cámara se apaga al salir, al ocultar la página y si falla el arranque.
- En el navegador se guardan las etapas hechas, el tiempo, los intentos fallidos y las pistas de cada etapa y, en el pasaporte, el nombre o código, las ideas previas, las valoraciones, los comentarios y el dibujo de la mano. Nada se envía: solo sale del dispositivo si alguien descarga el pasaporte o el CSV. Con un nombre o un comentario identificable son datos personales de menores; por eso se recomienda un código.
- En dispositivos compartidos, cada código tiene su propio pasaporte (v3.36). El código no es una contraseña: quien lo escriba puede abrirlo. Al acabar la actividad, pulsa «Borrar todos los pasaportes».

Su uso con menores debe valorarse con el delegado o la delegada de protección de datos del centro.

## Verificación realizada (Chromium sin interfaz)

- Recorrido completo de las cinco etapas con controles y con arrastres reales de puntero.
- Ninguna violación de accesibilidad con axe-core (WCAG 2.2 AA) en las cinco etapas ni en sus paneles. El foco se gestiona en los diálogos.
- HTML válido.
- Encuadre comprobado en móvil vertical, móvil horizontal y tableta.
- Sin peticiones externas salvo el modelo, cuando falta y está permitido.
- La cámara se apaga cuando el detector no arranca.
- v3.10: ver «Novedades de la v3.10». Comprobados el recorrido completo de la Prehistoria con los controles alternativos, la carga del detector de manos en la bienvenida (con cámara simulada), las descargas (HTML y CSV, con el texto del alumnado escapado), «Empezar de cero», la accesibilidad (axe) y la regresión de los cinco capítulos. La pinza sobre botones y la mano real de la bienvenida quedan pendientes de probar con una mano de verdad.
- v3.9.1: la bienvenida pasa a ser la pantalla de inicio. Comprobada la navegación: raíz, línea del tiempo, recarga, «atrás», vuelta desde los capítulos, Misión Roma directa y modo docente.
- v3.9: bienvenida y pasaporte del aprendiz. Probados en escritorio y en móvil vertical: soplo con puntero y con teclado, miniatura guardada, lectura del progreso, sello estampado e ideas previas. Sin violaciones de accesibilidad (axe, WCAG 2.2 AA), HTML válido, sin desbordamiento horizontal y sin errores.
- v3.8: ayudas de juego comunes. Probadas pistas, aviso tras dos errores, celebración, anillos, ayuda tras tres pinzas fallidas, sonido desactivable y nuevo control del faro. Regresión de los cinco capítulos sin errores, axe sin violaciones y HTML válido.
- v3.7: capítulos de la Edad Moderna y de la Edad Contemporánea. Recorridos completos de sus diez etapas, accesibilidad sin violaciones (portada, etapas, «Saber más» y panel final), HTML válido y sin peticiones externas. Regresión de los tres capítulos anteriores sin errores.
- v3.6.1: con el modelo de manos incluido, el diagnóstico confirma su huella. El detector arranca con una cámara simulada (GPU) sin peticiones externas; la detección de una mano real queda pendiente de probar en el aula.
- v3.6: pared de la cueva integrada en la roca; pintadera con excisión y forma rómbica; comprobación de la huella del modelo en el diagnóstico; fecha del poblamiento de Canarias precisada (siglos II-III d. C., en debate). Regresión completa sin errores.
- Decorados, bifaz y cerámica cardial (v3.5): recorridos de los tres capítulos sin errores, accesibilidad sin violaciones y capturas revisadas.
- Calidad gráfica alta (v3.4): recorridos de los tres capítulos repetidos sin errores, capturas de las quince etapas revisadas y modo ligero comprobado.

**Pendiente:**
- Prueba de la pinza real con alumnado y en las tabletas del aula.
- Revisión de Safari para iPad.
- Comprobar en las tabletas del aula si salta el modo ligero automático; si va lenta, usar `?calidad=ligera`.
- Probar en el aula la situación de aprendizaje (v3.37).
- Revisión humana de los contenidos.
