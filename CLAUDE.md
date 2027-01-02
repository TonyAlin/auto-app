# AUTO: lo vigente

App de Android para dar clases de conducir: graba la ruta y anota zonas, puntos y ejercicios por alumno.
Este archivo se lee al empezar cada sesión y solo lleva lo que vale hoy. La historia, con fechas y frases literales, está en `HISTORIAL.md`: se consulta cuando haga falta.

## Cómo trabajamos
- Español de España, de tú, frases cortas y sin jerga.
- Nada se ejecuta sin el «adelante» de Tony. Con el «adelante» dado, se sube a GitHub sin volver a preguntar.
- Cada entrega lleva: qué cambia y qué no se toca, qué queda fuera, y el estado de cada cosa (probado en el móvil real / solo en ordenador / sin probar).
- Lo que propone Claude y Tony no ha aprobado se dice como tal.
- Juntar los cambios en una sola versión: cada subida a `main` que toque la app fabrica una nueva.
- Nombres de alumnos y copias de datos, nunca en GitHub. Pruebas con alumnos ficticios. Tampoco el DNI ni el sello de Tony.
- La clave de firma no se cambia: obligaría a desinstalar y se perderían los datos. Cada versión se instala encima, con copia antes.
- «si la diseña un tuercebotas como yo, no puede ser compleja»
- Simplificar: «Cuantos menos botones tenga que dar o cuanto menos tenga que escribir, más claro y más fácil de manejar».
- Sin preguntas en negativo y con botones que digan lo que hacen.
- **Al valorar pantallas de AUTO (1/01/2027):** «actúa como experto en UX/UI: la uso en el coche, así que prima menos toques y lo automático. Sin jerga. Propón solo sobre lo que estemos tratando; decido yo». Excepción (propuesta de Claude, aprobada): si hay riesgo de perder datos o algo que impida seguir, avisar.
- **Apuntar en el momento (regla de Tony, 22/12/2026, 04:10):** cada decisión, hecho, prueba o pendiente, en el momento, «por si cambio de sesión o se compacta», y se sube a GitHub. Desde la separación: lo que queda vigente, aquí (sustituyendo a lo que deja de valer); la anotación con fecha, hora y frase literal, al final de `HISTORIAL.md`. Subir solo archivos `.md` no fabrica versión.

## Dónde está cada cosa
- `www/index.html`: la app entera.
- `www/mapa/index.html`: la página de zonas metida en la app. Es el mismo archivo que el de `gh-pages`: al cambiar uno, copiar al otro.
- `.github/workflows/fabricar.yml`: fabrica y publica el archivo de instalación.
- `LEEME.txt`: guía de instalación.
- Rama `gh-pages`: la página de zonas (`index.html`) y las muestras de nubes (`nubes.html`, https://tonyalin.github.io/auto-app/nubes.html), aparte de AUTO. Subir ahí no fabrica versión. https://tonyalin.github.io/auto-app/

## Dónde estamos (AUT0012-CODE cerrada el 1/01/2027; sigue AUT0013: v19, mejorar la interfaz)
- **v19, preparado y sin fabricar:** logo (tortuga, «AUTO Tony Alin») en el icono del móvil y en «Hoy», uno de día y otro de noche. Fondo del icono azul (aprobado por Tony). El código está **solo en la rama `claude/optimistic-babbage-2yglj7`**: a `main` sube con el «adelante» a la v19. Probado solo en ordenador. Hasta entonces, las notas suben a `main` sin ese código.
- **Encargo de la v19:** `diseno/encargo-v19.md` (previsión de examen, «No viene», avería y mantenimiento, recuento). Sin «adelante». Contestado: previsión, cobro, avisos y sustituciones (las respuestas mandan). Tony sigue revisando pantallas.
- **Traspaso:** `diseno/traspaso-aut0013.md` (lo anterior, en `traspaso-aut0012.md`).
- **v18 (1/01, adelante de Tony: «Yo te dejo haciéndolo»):** construida; ver «v18, construida». Probada solo en ordenador.
- **Fuera de la v18:** corregir puntos con «Toca y habla» (primero ver si la app recoge bien los puntos a 10 m y, con el tiempo, por dónde no pasa nunca); comparar clases con recorridos de examen (sin aclarar si la quiere); estilo nuevo en el editor del mapa.
- **Regla para las pantallas (Tony, 1/01):** en clase, el teléfono solo al principio, al final (anotar fallos) y en los estacionamientos.
- **Copias, lo visto al contestar (1/01):** la copia de fin de clase de la v17 se guarda (probado solo en ordenador, móvil simulado); la v16 no la hace. No comprueba el archivo, el aviso no dice el motivo y, si falla antes de escribir, no avisa. Con la app vacía, la de cierre de jornada aún se ofrece a enviar. App vacía del 31/12: se borró o se rehízo toda la base («Vaciar TODO» e importar, descartados); causa sin saber. La actualización de Samsung (29/12, 21:27), descartada: la app tenía datos después.
- Tony quiere probar antes del 4/01, sin obligación: lleva en paralelo su sistema antiguo, aunque sea todo 2027.
- **v15 fabricada (v15-15, 30/12)**, con su «adelante»; misma firma que la v11, comprobada sobre el archivo publicado. https://github.com/TonyAlin/auto-app/releases/download/v15-15/AUTO-v15.apk Probada solo en ordenador, con datos inventados y leyendo su Excel provisional. **Instalada en el móvil** (se ve en sus capturas del 30/12); datos intactos, sin confirmar. Ver «v15, construida».
- **v17 (1/01/2027, «Vamos a por la v17»):** el resto del encargo. Fabricada v17-17, **instalada** (dicho por Tony el 1/01); ver «v17, construida». «Toca y habla», v18.
- **v16-16 instalada el 1/01:** copia en Documentos/AUTO funcionando; «conservar datos: no» (Android no lo concede).
- **Aparcado:** tiempo. **Más adelante:** agenda. **Sin fecha:** repaso filtrado, firmas, sello, archivo histórico.
- Nunca reinstalar una versión anterior: cualquier arreglo sale como versión nueva, encima y con copia antes. No quitar nada que funcione.
- En el móvil: AUTO v17 como mínimo; **v18-18 instalada** (dicho por Tony el 1/01).
- **Mapa de zonas y puntos, acabado** («Creo que con esto he acabado», 27/12). Informe del 27/12: 218 puntos, 200 CheckPoints, 9 WPC, ninguno fuera de zona, hay «Bossa». Nombres de los puntos puestos (44 zonas). Archivo guardado y en el correo. «Subzona 36», borrada. El pico del límite de Exámenes, quitado. Los «puntos de referencia» se quedan en la app.
- Con la v12 entra el mapa nuevo: Tony acepta que el porcentaje de Exámenes baje hasta la niebla nueva.
- La v12 y la v13 no hace falta instalarlas: la v14 lleva todo lo suyo (encargo de la v13 en `diseno/encargo-v13.md`).
- Visto en capturas, sin revisar: al acercar mucho, los bordes de las subzonas se cruzan y ensucian el mapa.

**Incidencia (31/12, 15:07): la app del móvil apareció vacía** (0 alumnos, sin ninguna copia registrada). Causa sin saber. Copia del 30/12 a las 11:29: probada en ordenador, entra entera (100 alumnos, 19 clases, 13 entradas). No lleva lo escrito después (tipo, género y edad). Tony: no hizo nada raro y le sobra memoria. Mientras no se sepa: copia enviada tras cada jornada. **Datos recuperados:** esa copia, el 31/12 (100 alumnos, 24 en curso). Tipo, género y edad, rellenados de nuevo y en la copia del 31/12 a las 16:42 (el género propuesto no se guardó: ver el punto 20 de `diseno/encargo-v16.md`).

## Cómo funciona hoy (decidido y construido)
**Alumnos, horas, jornada**
- Los datos viven en el móvil. El Excel, la agenda y la ficha DGT siguen en paralelo hasta probar la app.
- Situaciones: no empezado, manejo, circulación (al superar 13 h), examen (con fecha o si ya hizo uno), pendiente de resultado, apto, baja. La fase se puede fijar a mano.
- Listados por nombre, y el nombre delante.
- Solo cuenta la hora facturada, en medias horas. Clase normal, 2 h. Examen, 1 h por alumno. Mínimo, 140 h al mes. Clases de lunes a sábado.
- La ruta solo se graba con la jornada abierta. Los km se piden al iniciar y al terminar la jornada.
- Examen: recorrido en morado, no va a los alumnos. «No apto» borra la fecha, suma examen y pide lo más grave (va en la nota privada). Si no se hizo, no cuenta.

**Estacionamientos:** batería, línea, diagonal, parada (sin cronómetro) y jaula. Tipo → PARAR → BIEN o MAL; con MAL, los fallos (bordillo, ejecución, señalización, lugar inapropiado, con ayuda). «Con ayuda» es MAL. Más de 2:00 es mal. Objetivo de buenos: 50 % en circulación, 80 % en examen.

**Mapa**
- Sin pasar, niebla blanca media; pasado, niebla ligera. Desde la v12, la fase de examen ya no despeja. Franja de 150 m a cada lado, un único ajuste para todos («si se limpia mucho, rebajamos a 100»).
- Valores de la niebla (`DENSIDAD` y `QUITA_PASADO`): suave .50 y .75; **media .72 y .80**; densa .90 y .85.
- Borde de zona: naranja, sin pisar; azul, ya pisada en parte.
- Zoom, contando desde el máximo: los puntos desaparecen a los 5 clics; letreros de subzonas, a los 7; de zonas, a los 10.
- Se importa desde la página las veces que se quiera: manda la página. Los puntos puestos en la app se conservan. La primera vez se empezó limpio; las notas antiguas no se conservan.
- Las dictadas con «Toca y habla» se llaman «puntos de referencia». «CheckPoint» es el paso obligado (morado).

**Página de zonas**
- Zonas como óvalos; todo lo que queda dentro del límite de Exámenes cuenta como Exámenes, con sus subzonas enteras encima; el límite es una línea de puntos: se toca para añadir uno, se arrastra para mover ese trozo, y el marcado se puede quitar. **Área AUTO:** otra línea igual, sin número ni terreno. **Zonas y Área fijadas:** con la casilla marcada no se mueven ni cambian; vienen marcadas, y las nuevas salen sin marcar. Con Exámenes fijada no salen «+ Subzona» ni «+ Crítica». **Informe de puntos** (en Zonas): puntos, CheckPoints, WPC y km² de cada zona y subzona, avisa de las que no tienen CheckPoint, y «Copiar informe» lo saca en texto con cada punto. **Subzonas:** una zona hecha con «+ Otra zona» que cae un 75 % o más dentro de otra mayor pasa a ser subzona suya (vale para cualquier zona). Las subzonas no coinciden con el límite, salvo donde sea también el de otra zona. Sin solapes.
- **Nombres de los puntos:** «Zona número» (manda la subzona), correlativo en cada zona o subzona y para todos los puntos; el nombre anterior detrás («Madalena 1 · Trenes»), salvo «Punto nuevo», «CheckPoint», «WPC» o el de la zona. Se puede editar. Los nuevos toman el siguiente; un número borrado no vuelve; al cambiar de zona, número nuevo. Se activa 1 vez con un botón, que antes descarga una copia y enseña las cifras.
- **Sin numeración general:** el botón de numerar, quitado (27/12). Las zonas van por su nombre; para los niveles, 1 Ermua-Eibar, 2 Glorietas de Durango, 3 Eibar-Azkarate.
- Señales: stop (doble, dos señales), ceda, giro a izquierda o derecha y jaula (orientadas con el sentido de marcha), doble sentido (P-25), glorieta (R-402), motor (M, no es paso obligado), estrechamiento (P-17), S-50c, S-50d, S-52a, cruces (P-1, P-1a a P-1d y P-2), rampa (P-16b), bajada (P-16a), paso de peatones (S-13) y su aviso (P-20a), según BOE-A-2025-12199. Semáforo y carriles de aceleración y deceleración, con dibujo de Tony. Los puntos antiguos «cruce» siguen redondos hasta elegir su señal. Se eligen en un desplegable con los dibujos. Un punto con 2 sentidos se valida por separado. **CheckPoint:** heptágono morado con un check; si lleva señal, se ve la señal con halo morado. **WPC:** marca aparte sobre cualquier punto; heptágono amarillo con W negra que tapa la señal o el CheckPoint hasta cumplir el nivel 3.

**Preguntas de examen (v17):** 53, con importancia (habitual 5, normal 2, no cae 1; +1 por cada vez que cae). Sorteo por alumno; 2 al empezar (desde la 3.ª clase o la de pronóstico), 3 tras batería, línea o diagonal, 1 al arrancar el simulacro. «Explicada» la primera vez, luego BIEN o MAL; «Ahora no». Sin «Repaso» ni su aviso. Gestión en INFORMES. Reglas en `diseno/preguntas-v16.md`.

**En la clase (v17):** «Estacionamiento» y un desplegable «Preguntas, simulacro y ejercicios». Al pasar por un punto no sale nada. Al terminar (circulación y examen), 4 ejercicios sorteados entre los pasados; solo la glorieta pide motivo. Reglas en `diseno/evaluacion-v16.md`. En fase examen, aviso al empezar con los 3 que peor lleva. «Clase de valoración»; pronóstico de horas, se guarda 1 vez. «Agenda», en construcción.

## v13, construida (detalle de las reglas, más abajo y en `diseno/encargo-v13.md`)
**De Tony, en la página:** flecha de sentido en los puntos 1 a 4 de Puerto Viejo; subzona Elgoibar dentro de Eibar-Azkarate, si no está; puntos de observación y distancias (tipos nuevos).
- 28/12: en la página, además, batería, línea, diagonal y parada en doble fila (no son CheckPoint). En la app v13 se ven como punto redondo; el dibujo entra con la v14.

## v14, construida (29/12; probada solo en ordenador, sin instalar)
- **Informes** (botón «INFORMES»): horas para la oficina (`diseno/informe-horas.md`; primer informe, a partir del 4/01/2027) y previsión de horas para examen (salen las previstas hasta el examen más 1 h; lo enviado no vuelve a salir).
- **Ficha DGT:** modelo calcado, A4, 11 filas y casillas fijas; «Ejercicio» sale solo (`diseno/ficha-dgt.md`, `diseno/clases.md`). Sin logos, DNI, firmas ni sello.
- **Plan de clases y recorridos** (`diseno/clases.md`, `diseno/entradas.md`): al empezar se elige la clase; desde la 4, 2 recorridos al azar (fijos 22, 42 y 37; 61 antes del examen).
- **Validación:** al pasar a 10 m de un punto, BIEN, MAL (sin motivo) o SIN VALIDAR. La jaula, con cronómetro. Sustituye a los botones por subzona de la v13.
- **Entradas de recorridos** en el mapa de la app; chinchetas como los puntos.
- **Para la v15:** listas de motivos del «MAL», lista filtrada del repaso. Todo lo nuevo que salga va a la v15.
- Informes aún sin construir: medias de alumnos, medias de Tony, propuestos a examen.

## v15, construida (30/12; instalada, probada solo en ordenador)
Encargo y 18 respuestas en `diseno/encargo-v15.md` (las respuestas mandan).
- **Simulacro** (en la clase, «Estacionamientos y prácticas»): 8 grupos, faltas de `diseno/faltas-v15.md`, cronómetro, varios por clase, horas que faltan. Cada falta cuenta como MAL y quita «Dominado».
- **Clase no reglada:** opción junto a las clases; no gasta turno. El botón «Clases específicas» de Alumnos, quitado.
- **Informes:** propuestos a examen (arrastrando, «Confirmado», PDF), medias, 6 alumnos patrón (sustituyen a «Alumno patrón»), horas/bolsa/taller, pasadas por los puntos (con mapa), mantenimiento, datos de los alumnos (un solo uso).
- **Excel:** se elige en el móvil (Medias, Patrones o Datos) y queda dentro de la app y de sus copias. Nunca en GitHub.
- **Alumnos de prueba:** no suman a km del coche, horas, informes ni pasadas; tampoco los trayectos ni los km de una jornada en la que solo hay clases de prueba.
- Convocatorias, plazos y «No presentado sin justificar».

## v17, construida (1/01/2027; fabricada v17-17, instalada el 1/01; probada solo en ordenador)
https://github.com/TonyAlin/auto-app/releases/download/v17-17/AUTO-v17.apk (misma firma que la v16).
- Ejercicios: 24. Nuevos «Rebasar obstáculos» y «Dirección prohibida»; «Posición correcta de carril en giro» sustituye a «Doble sentido». Cada pasada cuenta como enseñado o repetido.
- Datos que faltan, uno por pantalla al empezar la clase. Fecha de nacimiento, DNI (impreso en la ficha DGT), población de recogida. Contraseña de copias obligatoria antes de guardar un DNI.
- 7 alumnos Z en la lista y el buscador, con mapa «a las x horas». Ni ellos ni los de prueba cuentan como alumnos.
- Mapas: ejercicios y estacionamientos marcados; el de Hoy, un color por clase e «Información del día».
- Km: al terminar la jornada sale la cifra de la app y la diferencia se reparte.
- Coche: historial cargado, lo que toca, avisos (lunes a miércoles) y pinchazos. Reglas en `diseno/mantenimiento-v16.md`.
- Copia al acabar cada clase; en el móvil, 3.
- La web de preguntas, eliminada de `gh-pages` el 1/01.

## v18, construida (1/01/2027; fabricada v18-18, instalada el 1/01; probada solo en ordenador)
https://github.com/TonyAlin/auto-app/releases/download/v18-18/AUTO-v18.apk (misma firma que la v17, comprobada sobre el archivo publicado).
Encargo y respuestas en `diseno/encargo-v18.md`.
- «Hoy»: Ajustes, GPS (verde ≤10 m, amarillo ≤100, rojo; la ruta se sigue descartando a más de 50 m), botón grande (Iniciar jornada / Iniciar clase / Volver a la clase / Final de examen), horas y km en clase de hoy y del mes (botón «Más»: día, semana, meses, año), clases de hoy, Informes, Agenda y «Terminar jornada» (2 toques).
- Claro u oscuro según el sol, o fijo (Ajustes). «Volver», siempre verde azulado. Sin desplegables: cada botón abre su pantalla.
- A Ajustes: pantalla encendida, permisos, deshacer la última marca. A Mapa: «Mi ruta de hoy», «Toca y habla» (con escribir y puntos de referencia). A Informes: Km del coche (aviso si pasa de 15 km o 25 %).
- Estacionamientos: PARAR, BIEN, MAL; motivos solo con MAL. «Dominado»: 1 de los 4 del final de clase. Km del examen, repartidos entre los alumnos. Rutas en verde en el mapa del alumno. Agenda con festivos 2027.
- Copias: 6 en el móvil, comprobadas, con hora en el nombre; sin copia si está vacía; aviso al cambiar contraseña. Registro con navegador interno y fecha del primer arranque (no la de instalación).
- Mapas: OpenStreetMap por defecto.

## Puesto por Claude en la v17, sin revisar por Tony
- Sorteo de ejercicios: los «Dominado» no entran; en examen, uno fallado por la mayoría de alumnos suma 2.
- Avisos del coche: cada cosa tiene su día (lunes, martes o miércoles); ITV y escobillas vuelven al año.
- Datos al empezar: además de «Seguir más tarde», «Todos más tarde».
- Excel: nombres con una sola letra de diferencia cuentan como el mismo alumno.
- Mapa Z: cuenta CheckPoints; en el mapa de un alumno, verde bien, rojo mal y azul enseñanza.
- Km: avisa antes de guardar si tu cifra se aparta mucho de la de la app.

## Reglas de la v13
**Despeje del mapa (27/12, para la v13; «por ahora no construyas nada»)**
- **Desaparecen los niveles.** Se mantiene: cumplir la zona 3 (Eibar-Azkarate) da la 2 y la 1; cumplir la 2 (Glorietas) da la 1 (Ermua-Eibar).
- **Zona cumplida** (todas menos Exámenes): pasar por todos sus CheckPoints (**a 10 m, antes 30**; se mide hasta la línea de la ruta, que ya es así; Tony lo comprobará en los recorridos); Tony no valida. La 3, además, **todos los WPC de la zona de Exámenes, sean los que sean** (hoy puede que 9). A medias cuenta como sin hacer.
- **Sentido:** no cuenta, salvo en Puerto Viejo: puntos 1 y 3 sentido Azkoitia, 2 y 4 sentido Elgoibar. 1 sentido hecho, nubes blancas; los 2, despejada.
- **Nubes:** fuera del Área AUTO, siempre despejado. Zona sin hacer, nube muy densa y un rayo encima. Corona (del límite de las zonas al del Área): muy densa al empezar; media con las zonas 1, 2 y 3; **ligera** (nubes blancas) cuando además hay Puerto Viejo sentido Azkoitia, 10 subzonas habilitadas cualesquiera (la condición de cada una, por definir) y dadas las clases de estacionamiento en batería, línea y diagonal (batería y jaula son la misma clase); despejada con el alumno apto.
- **Aptos (confirmado):** quien ya es apto hoy, sin ninguna nube. Quien apruebe a partir de ahora pierde la corona, pero las zonas sin hacer le siguen con nube y rayo.
- **Alumnos en curso:** Tony habilita a mano las zonas, las subzonas de Exámenes, Puerto Viejo sentido Azkoitia y las clases de batería, línea y diagonal ya dadas («no son muchos y la mitad aun no estan en examen»).
- **Subzona Elgoibar**, dentro de Eibar-Azkarate: suma tiempo, pero no cuenta entre las 10 subzonas de la corona (que son las de Exámenes). Sin confirmar que exista en el mapa.
- **Carretera recorrida: limpia** (no en niebla ligera), unos 150 m a cada lado, aunque la zona no esté cumplida. La opción de 100 o 50 m sigue (sin probar).
- **Clic de nubes:** por alumno, siempre disponible; muestra u oculta las nubes sin cambiar lo hecho.
- **Nubes blancas (Tony):** restos de una tormenta que ya ha pasado, blancos y grisáceos, que no cubren todo; medio tapan y dejan ver el mapa en algunos sitios, y se ve su forma.
- **Nubes elegidas (27/12, «Me gusta esa»):** muy densa **A**, media **B**, blancas **C** de `nubes.html` (ahí están los colores y opacidades).
- **Exámenes:** ver «Habilidades». La subzona habilitada se despeja entera; un rayo pequeño sobre cada subzona sin habilitar; por donde se pasa en práctica se abre.
- **Rayos, aprobados en la muestra** («así me gusta el rayo»): pequeños, a la medida de la zona que cubren.

**Habilidades (AUT0008-C, 27/12; para la v13; sin construir)**
- **Subzona de Exámenes, se despeja con:** 70 % de sus CheckPoints, hacia arriba (con 3 o menos, todos); cada ejercicio de la subzona enseñado y repetido otro día, donde sea (las preguntas no cuentan); ninguno en «mal» (salvo lo de MAL). Sin las 2 primeras, nube muy densa con rayo.
- **Resto de Exámenes** (% sobre toda la zona: todos sus CheckPoints y ejercicios): antes, nube muy densa. Media con 40 % de ejercicios enseñados y 40 % de CheckPoints. Blanca con 80 % de ejercicios (cada uno ≥50 % de bien) y 60 % de CheckPoints, o si quedan 6 días hábiles o menos (lunes a viernes; sin festivos) para el examen. Despejada con 90 % de ejercicios (cada uno ≥70 %), 80 % de CheckPoints y todas las preguntas enseñadas (sin repaso).
- **MAL** (el último intento): nubla solo 3 subzonas con ese ejercicio, la del fallo y 2 al azar entre las ya despejadas (si hay 1, solo esa; si no hay, ninguna más; si fue fuera de subzonas, 3 al azar). Ninguna subzona con ese ejercicio se despeja mientras su último intento siga en mal. Nube blanca si el ejercicio tiene ≥50 % de bien; si no, media. Señal roja sobre los puntos de ese ejercicio en las 3, y «repetir» en pendientes. Se recupera con un «bien». La corona puede volver atrás si se baja de 10 subzonas.
- **Ejercicios:** primero enseñanza (no cuenta en el %), luego bien o mal. Con menos de 3 repeticiones (en todo el curso) no cuenta como cumplido para nube blanca ni despejada; sí para subzonas y nube media. «Dominado» (confirmación sí/no) lo quita de pendientes y cuenta como 100 % en cualquier fase; un «mal» lo quita, también en simulacro (cuando se construya).
- **Estacionamientos:** el primer intento es enseñanza. Siguen el 50 % en circulación y el 80 % en examen con «necesita practicar». Las nubes van aparte (50 % blanca, 70 % despejada).
- **Cambio de fase:** solo se pone a cero el % de bien o mal. CheckPoints, enseñado, repetido, repeticiones y Dominado se quedan. Las nubes, como estaban. En cualquier cambio de fase, un ejercicio aún sin intentos en la fase nueva usa el % de la anterior hasta que haya uno.
- **Anotar en clase:** al entrar en una subzona salen sus ejercicios con BIEN y MAL, y siguen hasta entrar en otra. Sin tocar, no se anota. Si no lo tenía, queda enseñado; otro día, repetición. Botón **«Otro»** junto a ellos: abre la lista completa para marcar uno sin botón allí.
- **Preguntas:** el aviso, 6 días hábiles antes (hoy son 5 naturales).
- **Aptos:** los de hoy, sin ninguna nube. Quien apruebe desde ahora pierde la corona; zonas y subzonas no cumplidas, también de Exámenes, siguen nubladas; el botón las oculta.
- **Alumnos en curso:** sigue lo de habilitar a mano. Qué hacer con sus ejercicios, más adelante.
- **Pendiente:** la lista única de ejercicios y sus puntos.

**Reglas antiguas, anuladas (27/12):** práctica superada con 50 % y «bien», niebla ligera de la zona a medias, clases extra que destapan y zonas críticas como paso obligado. «Se verá con las habilidades».
- Siguen: cada zona y subzona, mínimo 1 CheckPoint; estacionamientos en cualquier sitio, marcados en el mapa de cada alumno con la suma de sus clases.

**Alumno patrón (27/12; para la v13)**
- Se calcula solo, sin botones, con las clases de todos los alumnos. Por cada zona o subzona, promedio de lo que necesita un alumno hasta tenerla habilitada, quitando la mejor y la peor. En horas completas. Referencia de horas, zonas recorridas, ejercicios, estacionamientos y kilómetros.
- **Tiempos:** la clase cuenta entera, de principio a fin, ida y vuelta. Se reparte entre las zonas y subzonas por donde pasa el coche, sin contar dos veces: en una subzona cuenta solo en la subzona. Lo habilitado a mano y las clases de examen no entran en el promedio. Se guardan 2 datos: horas acumuladas hasta habilitar cada una (no se suman entre sí) y tiempo dentro de cada una, sumando entradas y salidas.
- Con menos de 3 alumnos, el promedio sale tal cual, sin aviso.
- Se ve en la pantalla de Alumnos, con el resto de los alumnos.
- Los alumnos de prueba no cuentan para nada: ni tiempos, ni recorridos, ni habilidades.
- De los alumnos en curso cuentan solo los recorridos y clases nuevos, a partir del 27/12; nada anterior. Cuenta todo lo nuevo (tiempo dentro, kilómetros, estacionamientos) **menos las «horas hasta habilitar»**, que salen solo de los alumnos que empiecen desde cero.

**Contadores y validación de zonas (idea, 24/12):** pasadas por CheckPoint y sentido, por clase, por alumno y por día. Zona sin ejercicios: basta el CheckPoint. Con ejercicios: CheckPoint, pasar 1 vez, y si lo requiere 2 con «bien» en la segunda. Misma pantalla para todos los stop, eligiendo cuál.

**Ficha DGT (Mod. 12), aplazada**
- Exactamente igual que el modelo oficial: mismas columnas y líneas (cree que 11), el texto se adapta a la casilla. Falta el PDF en blanco o una foto de frente.
- Más adelante: DNI, firmas (alumno al empezar; la de Tony se guarda 1 vez), sello (se carga en el móvil) y copia cifrada con contraseña aparte, antes de guardar DNI o firmas. Consulta a Tráfico sobre la firma en pantalla cuando la app esté operativa.
- «Ejercicio», que se rellene solo con lo hecho en la clase. La lista de datos a recoger está en `HISTORIAL.md`.

## Sin decidir
- «Toca y habla» en «Editar el mapa», para poner CheckPoints (idea de Tony; sin «adelante»). Editar el mapa en la app está hecho (v12).
- Numeración A1, A2… de los puntos puestos en la app (así está en la v11).
- Qué puntos son «ejercicio», texto de los botones de glorietas, el resto de ejercicios, si el porcentaje sube al destapar y si debe medirse solo sobre las calles.
- Tiempo: fuera de momento. Era MET Norway, con condiciones sin aceptar (https://api.met.no/doc/TermsOfService), citando la fuente.
- Agenda con WhatsApp, cancelaciones, ejercicios clave por alumno.
- Repositorio público o privado. **Riesgo sin resolver:** la clave de firma está en el repositorio público. El 30/12 Tony dice que no a pasarlo a privado antes de la v16. No insistir salvo que haya algo nuevo.

## Ideas apuntadas, sin fecha
- Mapa: colores por tipo, espejos y entrada/salida de glorieta, mapa sin internet.
- Clase: aviso de cercanía para validar, ejercicios acumulados, comprobaciones con coche parado, pantalla sin bajar, clases específicas, plantillas de curso, borrar alumno sin clases.
- Jornada y examen: repartir la diferencia de km (a la v16, 30/12), aviso de jornada abierta, alarma de GPS perdido, «No molestar» en examen, total de estacionamientos del día.
- Informes: semanal de oficina, propuestos a examen en el orden de Tony, horas por mes y año, bolsa de horas, medias y nota de examen.
- Copias: autoguardado, notificación, envío automático a correo y WhatsApp, copia solo de novedades.
- Por comprobar: AUTO no sale en «Aplicaciones sin autoinactivación» de Samsung; uso comercial y geolocalización de trabajadores.

## Puesto por Claude, sin revisar por Tony
- v15, pasadas: 2 sentidos por punto según el rumbo (±90°), nombrados «desde X hacia Y».
- v15, bolsa: lo cobrado sale propuesto como 140 o las hechas (lo que sea más); en agosto, 140 más lo trabajado. 2025 y 2026, a mano.
- v15, patrones: el tipo se toma de la primera clase; género propuesto por el nombre; «No llega» y asterisco con margen de 2 días hábiles o menos.
- v15, «No presentado justificado» es el botón de antes («no se hizo»).
- v14, informe: «Incluir las previstas» sale marcado; «Probar con los alumnos de prueba»; en el PDF, E = examen y NV = no vino; NV es una casilla en la clase; las horas debidas se descuentan solas de la clase siguiente.
- v14, clases: Elgueta, Deba y Markina sin recorrido; «Cambios de sentido» solo como texto; la clase de Glorietas valida también las glorietas; «hechas las fuertes» se cuenta sobre las de los 2 pueblos juntas; alumnos con clases o horas anteriores siguen el plan completo salvo lo que Tony marque en «Habilitar a mano».
- v13: sin enseñar, un solo botón «Enseñado» (después, BIEN y MAL). «Dominado» cuenta como enseñado y repetido; «Enseñado» a mano solo como enseñado.
- v13: lo que se gana (subzona despejada, nivel del resto de Exámenes) no se pierde salvo por un «mal»; lo de los 6 días hábiles no se guarda. Una subzona sin CheckPoints ni ejercicios no se despeja sola.
- v13: en Puerto Viejo, sin flechas, pasar por 1 y 3 cuenta como Azkoitia en cualquier dirección; con flechas se mira el sentido (±75°).
- v13: los 10 m valen para todos los puntos; la clase abierta cuenta al momento; sigue la lista «Zonas: lo que falta primero»; en el alumno patrón solo entran alumnos con clases desde el 27/12.
- No se cierra la jornada con una clase abierta; el cronómetro arranca al tocar el tipo; «No se hizo» quita la hora de examen; los km de cada clase se calculan solos.
- Jornada empezada sin km no propone km al terminar; mala señal es peor de ±50 m y no se guarda; punto extra en un giro si la línea se apartaría más de 4 m; flechas desde el zoom 14.
- La ficha saca solo clases terminadas; «Datos de la autoescuela» está en Copias; «Vaciar todo» los borra.
- v12: el botón «Importar el mapa» pasa a ser «Editar el mapa»; la primera vez pide el archivo de la web; el mapa se guarda al salir del editor; los puntos puestos en la app entran en el mapa y toman nombre; en las zonas solo sale «sin pasar» y «pasado».
- v11: zonas y puntos de la página se ven en la app pero se cambian en la página; tras importar desaparecen «+ Zona» y el archivo antiguo; los puntos quedan por encima de los letreros; franja ajustable de 50 a 200 m; «Glorieta» e «Intersección» a la vista y el resto en «Estacionamientos y prácticas»; tras un examen hecho, el repaso queda abierto; a los estacionamientos antiguos, el punto del recorrido más cercano en la hora; lo dictado sobre un punto de la página se conserva al reimportar.
- Página: botones de zona ya preparados, «Deshacer», asa para girar, huecos pequeños rellenos, un punto soltado en la niebla estira su zona; disco verde del motor; en un punto nuevo el desplegable de señales sale ya abierto; la «rampa» de antes es la subida (P-16b) y el «paso de peatones», el azul (S-13); un CheckPoint arrastrado de una subzona al terreno de Exámenes deja de serlo, con aviso, como al pasar a otra zona.

## Pruebas pendientes en el móvil
**Hecho:** v11 instalada con los datos intactos; «Exportar para AUTO» e importar; señales, CheckPoints, sentidos y aviso al tocar un punto. Copia v11 hecha y recibida en el correo (25/12).

**v15**
- [ ] Instalar encima, datos intactos; traer el mapa de la web con las entradas
- [ ] Jornada y clase con alumno de prueba en su coche: recorrido y km de la clase, sin sumar en nada
- [ ] Elegir el Excel; medias (74 aprobados, 72 de 161 aptos) y patrones
- [ ] Simulacro; arrastrar en Propuestos; horas y bolsa; pasadas; mantenimiento

**v14 (dentro de la v15)**
- [ ] Instalar encima y datos intactos; traer el mapa de la web, con las 13 entradas
- [ ] Informe de horas (antes del 4/01/2027) y previsión para examen, con alumnos de prueba
- [ ] Ficha DGT calcada, en PDF
- [ ] Elegir clase al empezar, 2 recorridos al azar y fijos
- [ ] BIEN, MAL y SIN VALIDAR al pasar por un punto; jaula con cronómetro
- [ ] Entradas y chinchetas en el mapa con el zoom

**v13 (dentro de la v14)**
- [ ] Mapa del alumno: nubes, rayos, corona, «Ocultar las nubes» y que no vaya lento
- [ ] En clase: ejercicios al entrar en una subzona, «Otro», Glorieta e Intersección con BIEN y MAL
- [ ] Habilitar a mano, Ejercicios, «Dominado» y alumno patrón
- [ ] CheckPoints a 10 m en recorridos de verdad

**v12 (dentro de la v14)**
- [ ] Traer de la web y ver el mapa; cambiar algo y salir con «‹ AUTO»
- [ ] Mapa del alumno: señales, CheckPoints, WPC, desplegables y zoom por nombre
- [ ] «Llevar a la web»

**v11**
- [ ] Niebla y números en el mapa del alumno
- [ ] «Toca y habla» a la mitad
- [ ] Glorieta e Intersección; estacionamientos en el desplegable
- [ ] Preguntas de examen: contadores, deshacer, aviso, Foto
- [ ] Clase de valoración, pronóstico, simulacro y agenda

**v10 y v9**
- [ ] Jornada, clase y fin de clase; GPS y «grabando» solo con jornada; km propuestos; ruta con pantalla apagada; puntos descartados
- [ ] Glorietas: la línea no corta por el centro, con flechas
- [ ] Observaciones antiguas en «Nota privada»; ficha del alumno (nota, horario, apellidos, dirección)
- [ ] Datos de la autoescuela y ficha DGT en PDF (abrir, compartir, imprimir, texto de protección de datos)
- [ ] Clase (puntos del GPS, mapa, «Volver a la clase»), estacionamientos, selector de alumnos, «No apto»

**Página de zonas**
- [x] Informe de puntos (visto en el móvil, 27/12)
- [x] Nombres de los puntos puestos, cifras iguales (218, 200, 9; en el móvil, 27/12)
- [x] Guardar archivo con los nombres; las 2 copias, en el correo (27/12)
- [ ] «+ Otra zona» hace subzonas; «Copiar informe» (probado solo en ordenador)
- [ ] Zona fijada y Área fijada (probado solo en ordenador)
- [ ] CheckPoint en heptágono y marcar WPC (probado solo en ordenador)
- [ ] Señales nuevas y desplegable con dibujos (probado solo en ordenador)
- [x] Exámenes: ajustar la línea por puntos; Área AUTO creada (hecho en el móvil, 25/12)
- [x] Quitar puntos de la línea (quitó el pico, 27/12)
- [ ] Punto entre subzonas (sin confirmar)
- [x] Guardar archivo y que llegue al correo (25/12)
- [ ] En el PC; borrar y girar zonas; guardar en un aparato y abrir en otro; bordes a su gusto
