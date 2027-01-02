# AUTO: historial

Copia íntegra de CLAUDE.md a 25/12/2026, 10:33, cuando Tony decidió separar lo vigente («Me vale lo de dejar solo lo vigente y la historia aparte»). No se lee al empezar: se consulta para buscar una fecha o una frase. Lo nuevo se añade al final.

Si algo de aquí choca con CLAUDE.md, manda CLAUDE.md.

---

# AUTO: reglas y decisiones

App de Android para dar clases de conducir: graba la ruta y anota zonas, puntos y ejercicios por alumno.
Este archivo se lee al empezar cada sesión. Sale del traspaso del 21/12/2026.

## Cómo trabajamos
- Español de España, de tú, frases cortas y sin jerga.
- Nada se ejecuta sin el «adelante» de Tony. Con el «adelante» dado, se sube a GitHub sin volver a preguntar.
- Cada entrega lleva: qué cambia y qué no se toca, qué queda fuera, y el estado de cada cosa (probado en el móvil real / solo en ordenador / sin probar).
- Lo que propone Claude y Tony no ha aprobado se dice como tal.
- Juntar los cambios en una sola versión: cada subida a `main` que toque la app fabrica una nueva.
- Nombres de alumnos y copias de datos, nunca en GitHub. Pruebas con alumnos ficticios.
- La clave de firma no se cambia: obligaría a desinstalar y se perderían los datos.
- «si la diseña un tuercebotas como yo, no puede ser compleja»

- **Apuntar en el momento (regla de Tony, 22/12/2026, 04:10):** cada vez que se decida, se haga, se pruebe o quede algo pendiente, se apunta en este archivo en el momento, sin esperar a que Tony lo pida ni al final, «por si cambio de sesión o se compacta». Sus frases, literales cuando importen, con fecha y hora. Sin nombres ni datos de alumnos. Y se sube a GitHub: subir solo este archivo no fabrica una versión nueva.

## Dónde está cada cosa
- `www/index.html`: la app entera.
- `.github/workflows/fabricar.yml`: fabrica y publica el archivo de instalación.
- `LEEME.txt`: guía de instalación.
- Rama `gh-pages`: la página de zonas (`index.html`), aparte de AUTO. Subir ahí no fabrica versión. Dirección: https://tonyalin.github.io/auto-app/

## Dónde estamos (al cerrar AUT0007-CODE, 25/12/2026, 10:30)
- En el móvil: AUTO v11 (v11-11), instalada encima, datos intactos y mapa de la página importado. La página de zonas, a medias de configurar y sin numerar.
- Aprobado para la próxima versión, sin «adelante»: (1) al tocar el nombre de una zona, zoom a esa zona; (2) en el mapa del alumno, lo pendiente en desplegables: cada zona se abre y dentro «Puntos pendientes»; Exámenes con sus subzonas dentro; grupo «Fuera de las zonas»; «Puntos ya pasados» cerrado al final.
- Sin decidir: numeración A1, A2 de los puntos puestos en la app; lo «Puesto por Claude en la v11»; el tiempo (condiciones de MET Norway sin aceptar); más preguntas de examen por dictar.
- Visto en capturas, sin revisar: al acercar mucho, los bordes de las subzonas se cruzan y ensucian el mapa.
- Faltan pruebas en el móvil: ver «Para probar».

## Decisiones
**Datos y alumnos**
- Los datos viven en el móvil. El Excel, la agenda y la ficha DGT siguen en paralelo hasta probar la app.
- Situaciones: no empezado, 3 fases, pendiente de resultado, apto, baja. («Parado» se quita del todo en la v9: Tony, 22/12/2026, 06:54. En la v8 sigue.)
- Clases de lunes a sábado.

**Horas**
- Solo cuenta la hora facturada, en medias horas. Clase normal, 2 h; si se alarga, la ajusta Tony.
- Examen: 1 h por alumno. Mínimo, 140 h al mes.

**Jornada y km**
- Botones: iniciar jornada, inicio de clase, fin de clase, fin de jornada.
- La ruta solo se graba con la jornada abierta. «Fin de jornada deja de grabar la ruta.»
- «Los km aparecen de la última anotacion que se tenga y se pueden corregir.» Se piden al iniciar y al terminar la jornada.

**Fases y exámenes**
- Manejo, circulación (al superar 13 h) y examen (al poner fecha o si ya hizo uno). Siempre se pueden fijar a mano.
- «Comienza examen» y «Final de examen»: recorrido en morado, no va a los alumnos.
- No apto: borra la fecha y suma un examen. Si no se hizo, no cuenta.

**Estacionamientos**
- Botón en la pantalla del alumno; se elige el tipo y de ahí salta al cronómetro.
- Batería, línea, diagonal, parada y jaula. Parada, sin cronómetro.
- (Tony, 22/12/2026, 21:53: en la v9 se quitan los objetivos por tipo; manda lo que él califica y más de 2:00 es mal. Lo que sigue es lo de la v8.) Objetivos en examen: línea 1:30, batería 1:10, jaula 1:00, diagonal 0:50. En circulación, un tercio más. En manejo no hay objetivo de tiempo, pero sí «bien» o «mal» según pulse Tony, y más de 2:00 es mal, como en todas (cambiado el 22/12/2026, 21:15; antes, «Manejo no se evalúa»). En las otras fases, mal desde 2:00.
- Guía interna por tipo: 50 % buenos en circulación, 80 % en examen.

**Mapa**
- Desde la v9: sin pasar, niebla blanca densidad media; pasado, niebla ligera; fase examen, despejado. Antes: sin pasar, oscuro pero menos que en la v8 (cambiado por Tony el 22/12/2026, 05:17; antes, «muy oscuro»); pasado, en gris; fase examen, despejado. Colores de fase: rojo, naranja, verde.
- Zonas y puntos editables; radio de 20 a 50 m.
- Puntos: stop simple y doble (izquierda o derecha), ceda, ceda difícil, glorieta, paso de peatones, semáforo, estrechamiento, cruce, otro. Tramos: carril de aceleración y de deceleración, con inicio y fin.
- Mapa del IGN por internet, de momento.

## Puesto por Claude, sin revisar por Tony
- El fin de jornada no para el servicio de ubicación ni quita el aviso «grabando».
- No se cierra la jornada con una clase abierta.
- El cronómetro arranca al tocar el tipo.
- «No se hizo» quita la hora de examen.
- Los km de cada clase se calculan solos.
- v8: tamaños de nombres y puntos en cada zoom.

## Descartado
- «Paseo a pie»: la app es para el coche, y parado marcaba muchos puntos.
- «Últimos 7 días»: se quieren ver las clases acumuladas de cada alumno.
- Botón «Descanso»: entre clases suman km y no tiempo.
- Entregar una versión por partes.
- Sonido o vibración al acercarse a un punto: de momento.
- Un solo tiempo de 1:15 y «3 seguidos en 2 días»: el dominio va por tipo.
- Google Drive: poco espacio.

## Pendiente
- **Mapa:** señal de stop con sentido; colores por tipo; zona que cambia de gris con su ejercicio pendiente; espejos y entrada/salida de glorieta; limpiar glorietas; mapa sin internet.
- **Clase y alumno:** aviso de cercanía para validar; ejercicios acumulados (1 vez al día); comprobaciones con coche parado; pantalla sin bajar; clases específicas; plantillas de curso; estimación de horas; borrar alumno sin clases.
- **Jornada y examen:** repartir la diferencia de km; aviso de jornada abierta; quitar «grabando»; alarma de GPS perdido; «No molestar» en examen; total de estacionamientos del día.
- **Informes:** semanal de oficina; ficha DGT con km (3 o 6 cifras); propuestos a examen en el orden de Tony; horas por mes y año; bolsa de horas; medias y nota de examen.
- **Copias:** autoguardado, notificación, envío automático a correo y WhatsApp.
- Revisar y simplificar botones y pantallas.
- **Sin decidir:** agenda con WhatsApp, cancelaciones, ejercicios clave por alumno.
- **Por comprobar:** AUTO no sale en «Aplicaciones sin autoinactivación» de Samsung. Uso comercial y geolocalización de trabajadores.
- **Riesgo sin resolver:** la clave de firma está dentro del repositorio público.
- **Por decidir:** repositorio público o privado; tamaños de nombres y puntos del mapa, tras verlos en el móvil.
- **Después de probar la ruta en el móvil:** parar el servicio de ubicación y quitar «grabando» al terminar la jornada.
- **Por hablar:** el porcentaje de cada zona se mide sobre toda su superficie, no solo sobre las calles; en zonas grandes apenas sube.

## Para la v9
Se anota en AUT0005-CODE. Nada se hace sin el «adelante» de Tony.

**Criterio de Tony para todo (22/12/2026, 17:26):** simplificar. «Cuantos menos botones tenga que dar o cuanto menos tenga que escribir, más claro y más fácil de manejar». Lo aprobado puede cambiar mientras prueba: «tengo que ir jugando con el app antes de tenerlo claro del todo».

**Pedido por Tony (22/12/2026, 05:04):**
- Barra del reloj: que se vean la hora y los iconos. «como la pantalla es oscura, apenas se aprecia la hora».
- Checkpoints: «después de finalizar una jornada y guardar la copia, ya no deberían aparecer los checkpoint en Hoy. Lo que haya que modificar se puede hacer pinchando en los puntos del mapa».
- Gris: «El gris del mapa es demasiado oscuro».
- Tamaños: «A mi me parece que los puntos y nombres de zonas siguen igual».

**Aclarado por Tony (22/12/2026, 05:17):**
- Puntos: que no se amontonen de lejos y vayan apareciendo al acercar el mapa. «Me molesta que de lejos se amontona. Se suponia que los puntos iban siendo visuales a medida que hago zoom».
- Fondo sin pasar: aclararlo. «El fondo es muy oscuro. Ahora por donde paso se ve como una linea sobre un lienzo negro».
- Checkpoints: se conservan y solo se quitan de la lista de Hoy. En el mapa se podrán modificar, eliminar y mover, para ajustar la posición si se dictó tarde.

**Propuesto por Claude y aprobado por Tony (22/12/2026, 05:21), sin ejecutar todavía:**
- De lejos, solo los nombres de zona que quepan sin pisarse; los puntos aparecen al acercarse a un pueblo.
- Fondo sin pasar: Claude prepara una imagen con 3 tonos y Tony elige. Tampoco se hace aún.
- Checkpoints sin posición GPS: siguen en la lista de debajo del mapa, con corregir, borrar y colocar.
- Errata del mapa del alumno: «1 clase de práctica», no «1 clases».
- Al escribir en la ficha de un punto, el mapa no se queda fijo arriba, para que no tape la casilla. Tony lo confirma en el móvil: «no puedo escribir porque me lo tapa el mapa».

**Pantalla Alumnos, pedido por Tony (22/12/2026, 06:06):**
- Ver el total de alumnos y, además, cuántos hay en la selección. En la v8 solo sale el total (con aptos y bajas incluidos).
- En la selección, separar los de fase examen: con fecha y sin fecha.
- «Hazlo de forma que se vea todas las opciones en una pantalla». Se puede: el desplegable del móvil ya ocupa toda la pantalla con 11 opciones, así que hay que cambiarlo por uno propio, más compacto.
- Propuesto por Claude y aprobado por Tony (22/12/2026, 06:07), sin ejecutar: opciones en 2 columnas, cada una con su número.
- Tony (06:54): quitar «Parados» del selector y poner en su hueco «Solo de prueba», siempre a la vista. «Parados ahora no tiene sentido. Lo tenía cuando yo lo necesitaba en mis excell».
- Decidido (06:54): «parado» se quita del todo, también de la ficha. Los que ahora estén parados vuelven a la fase en la que estaban; si no consta, a la que les toque por horas y exámenes. Su historial no se toca. Sin ejecutar.
- Fase examen, 3 opciones: todos, con fecha y sin fecha. Tony: «También examen todos juntos».

**Orden de los listados, pedido por Tony (22/12/2026, 06:56):**
- Todos los listados de alumnos, por orden alfabético del nombre, no del apellido. «Yo, en mi dia a dia, les reconozco por el nombre».
- Decidido (06:56): «Sí, el nombre delante en toda la app». Se escribe «Nombre Apellidos»; a igual nombre, por apellido; el buscador sigue encontrando por los dos. Sin ejecutar.

**Pantalla del alumno durante la clase, pedido por Tony (22/12/2026, 08:09, en clase):**
- «el mapa deberia de estar dentro de un desplegable».
- Volver a la clase no se ve claro: «no me atrevo a salir de esa pantalla para hacer consultas porque no se si puedo volver». En la v8 se vuelve por Hoy → «Clases de hoy» → la clase «en curso», pero está abajo y no se nota.
- Propuesto por Claude y aprobado por Tony (08:17), sin ejecutar: con una clase abierta, un botón «Volver a la clase» siempre visible en todas las pantallas. «Me vale ese botón».
- Tony (08:17): ver estadísticas de la clase en esa pantalla. Para empezar, el número de puntos de ruta que va cogiendo, «que es la forma de saber si el GPS está funcionando».
- Propuesto por Claude y aprobado por Tony (20:35), sin ejecutar: junto al número, hace cuánto se cogió el último punto y la precisión del GPS.

**Nota del examen (22/12/2026, 17:08):**
- Tony pregunta si la nota del examen va en la casilla «Nota» de la clase de examen. En la v8 no hay casilla propia: esa es de texto libre, sirve para apuntarla, pero la app no hace nada con ella.
- Decidido por Tony (17:13), sin ejecutar: «Nota» de las clases pasa a llamarse «Observaciones».
- Decidido por Tony (17:13), sin ejecutar: al marcar «No apto» sale una pantalla para escribir lo que él ha observado. «De momento por escrito. 3 o 4 palabras por examen que recoja lo mas grave como orientación». Ejemplos suyos: distancias laterales, acumulación de leves. Sirve para saber qué practicar más.
- Propuesto por Claude y aprobado por Tony (20:48), sin ejecutar: que lo escrito se vea, con la fecha de cada examen, en la ficha del alumno y en su pantalla durante la clase.

**Alumno propuesto que no se presenta (22/12/2026, 17:22, visto por Tony en un examen real):**
- Qué pasa en la v8: al comenzar el examen salen marcados los que tienen fecha de hoy. Tony desmarcó a uno que no podía presentarse; no se le contó examen, pero en su ficha sigue la fecha del día. «hay que darle una vuelta porque ahí hay algo que no hemos hecho bien».
- Arreglo en la v8, a mano: ficha del alumno → «El examen no se hizo» (debajo de sus horas). Quita la fecha, sigue en fase examen y no suma examen ni hora.
- Aviso de Tony (17:25): la pregunta «¿No se presenta?» con sí o no «da lugar a error de interpretación». Se descarta.
- Propuesto por Claude y aprobado por Tony «de momento» (17:26), sin ejecutar: al comenzar el examen, si hay desmarcado alguien con fecha de hoy, sale su nombre con 2 botones que dicen lo que hacen: «Hoy no se examina: quitar la fecha» y «Se examina hoy más tarde: dejar la fecha».
- Propuesto por Claude y aprobado por Tony «de momento» (17:26), sin ejecutar: lo mismo en toda la app: sin preguntas en negativo y con botones que digan lo que hacen, no «sí» y «no».
- Fecha de los exámenes hechos: ya queda guardada en la v8, en la ficha del alumno → «Clases», como «examen». Tony iba a mirarlo; no hace falta añadir nada.

**Aspecto de la ficha del alumno (22/12/2026, 20:37):**
- Aprobado por Tony, sin ejecutar: el icono del calendario, en claro. Ahora sale negro sobre oscuro y apenas se ve.
- Casilla «Móvil» (sale blanca y pequeña): se deja como está. «de momento lo dejamos asi hasta que veamos si lo conecto con el wassp o no».

**Pruebas acabadas (Tony, 22/12/2026, 20:42): «He acabado las pruebas».** Falta su «adelante» para hacer la v9. Antes quedan por decidir:
- Tono del fondo del mapa: Claude prepara la imagen con 3 tonos y Tony elige.
- Tony tiene «un buen monton de propuestas» trabajadas en chat: se revisan antes de hacer la v9 (20:48).

**Aprobado por Tony (20:48), sin ejecutar:** al terminar la jornada, parar el servicio de ubicación y quitar el aviso «grabando». «Lo metes en la v9».

**Cuándo (dicho a las 05:21):** «no ejecutes nada de momento. Voy a seguir probando y hacemos todos los cambios a la vez».

## Hablado en el chat del proyecto (22/12/2026), traído por Tony a las 20:57
«no ejecutes nada. Primero valoramos lo que tiene cabida en la v9 y el resto lo dejamos para la v10».

**Decidido por Tony:**
1. Mapa: que se vea solo la cuadrícula marcada, no toda Euskadi.
2. Mapa del alumno: niebla densa (no negra) en lo no hecho. Ver de un vistazo su nivel y las zonas que faltan. Con zoom, ver los stops pasados (puede ir por fases).
3. Pantalla del alumno: que se vea fácil lo que NO se ha hecho.
4. Las clases con nivel se llaman «clases prácticas» y se dan en fase 1 y 2. Cada ejercicio, con su pantalla, y la ruta sigue grabando.
5. Al terminar una clase práctica se destapa toda su zona, aunque quede a medias, y se sigue viendo el recorrido.
6. Nivel superado: pasar a menos de 50 m del 50 % de los puntos del recorrido y que Tony marque «bien». Con «mal», no se supera y se repite.
7. Quien está en un nivel superior da por sabidos los anteriores; se destapan sin recorrido pintado.
8. Orden: 1, primera clase; 2, glorietas (recorrido tipo: el del 21/12); 3, valoración en Azkoitia y Azpeitia, con pantalla para apuntar las horas previstas; 4 a 6, estacionamientos (incluido diagonal), que no destapan mapa.
9. «Clases extra» (puerto y autovía por Elgeta; Eibar-Arrate-Markina): destapan niebla, no suben nivel, no las hacen todos.
10. Zonas críticas: paso obligado y cuentan como nivel.
11. Glorietas: avisar «mejorar entradas en glorietas» con motivo: entra rápido sin observar, o frena desde demasiado lejos.

**Sin decidir (no darlo por cerrado):**
- Cómo casar la niebla con el nivel superado.
- Niebla en la clase de valoración (sin destapar toda Azkoitia y Azpeitia).
- Repetir un ejercicio en otra zona: qué cuenta.
- En qué nivel van las zonas críticas y listado completo de niveles (unos 12 a 15).
- Si la pista suma nivel.
- Texto de los botones de glorietas.
- Definición del resto de ejercicios.
- Previsión del tiempo de Durango y Azpeitia en la app (sin prisa).

**Choques avisados por Claude, respuesta de Tony (22/12/2026, 21:15):**
- ⭕ Se devuelven a AUT0005-A «para analizarlo mejor»: (a) destapar toda la zona (puntos 5 y 7), porque consta que lo pasado va en gris y solo se despeja en fase examen; (b) destaparla aunque quede a medias o «mal» (puntos 5 y 6), porque deja de verse lo que falta (punto 3); (c) 50 m para todos (punto 6), porque consta un radio de 20 a 50 m propio de cada punto.
- ✅ Resueltos los 3 por Tony (21:19), sin ejecutar:
  1. La zona que se destapa (por práctica o por nivel superior) pasa a niebla ligera, no a despejada. Despejar sigue siendo solo de fase examen.
  2. A medias o con «mal» se destapa igual a niebla ligera, pero el nivel queda pendiente y aparece en la lista de lo que falta por hacer en la pantalla del alumno.
  3. Para medir el 50 % se usa el radio propio de cada punto (20 a 50 m); 50 m solo si un punto no tiene radio.
- 🔆 Queda abierto, avisado por Claude: si el porcentaje de cada zona sigue saliendo solo de la ruta hecha o sube también al destaparla.
- ✅ «Práctica» se queda como está; no hace falta diferenciar. Solo se distinguen las «clases extra»: destapan niebla y no suben nivel. Las demás prácticas cuentan para nivel cuando Tony las dé por superadas. La pista sigue sin decidir.
- ✅ Mapa en un desplegable: se mantiene. «Escondido es porque no necesito verlo todo el rato, pero cuando lo despliego entonces se ve facil». No hace falta una lista aparte de zonas y puntos pendientes. (A las 21:19 Tony sí pide una lista de niveles pendientes: ver el choque 2.)
- ✅ Estacionamientos, fase 1: se marca «bien» o «mal» (cambia «Manejo no se evalúa»). «tiene mas valor lo que yo pulso que el tiempo en sí». El tiempo corre más allá de los 2 minutos hasta que Tony lo pare. En la v8 se corta a los 2:00, pone «mal» solo y no deja pulsar «bien», en todas las fases.
- ✅ Estacionamientos, estadísticas: el contador suma todos los del curso; el porcentaje es solo el de la fase actual, y al cambiar de fase empieza de cero. La v8 ya lo hace así.
- 🔆 Estacionamientos en circulación y examen: Tony pide la tabla de cómo se valora ahora, «porque en las pruebas de hoy me he pasado de estricto» (21:19). En la v8, para ser bueno hace falta «bien» y menos del objetivo:

  | Tipo | Circulación | Examen |
  |---|---|---|
  | Línea | 2:00 | 1:30 |
  | Batería | 1:33 | 1:10 |
  | Jaula | 1:20 | 1:00 |
  | Diagonal | 1:07 | 0:50 |
  | Parada | sin tiempo | sin tiempo |

  A los 2:00 se corta y pone «mal» solo. Porcentaje de buenos que se pide: 50 % en circulación, 80 % en examen.
- ✅ Decidido por Tony (21:53), sin ejecutar. Sustituye a los objetivos de la tabla: «el tiempo es quizas lo de menos».
  - Más de 2:00 es mal en todos los tipos. El tiempo sigue corriendo, pero a los 2:00 el botón se pone rojo. Vale para todas las fases: «2 minutos es para todos» (21:56). Cambia lo dicho antes para fase 1: el tiempo sigue corriendo, pero pasados los 2:00 es mal.
  - Antes de los 2:00 lo decide Tony, por la ejecución: torcido, fuera de las líneas o si tiene que dar indicaciones.
  - Botones para apuntar qué falla, según la normativa: bordillo (subirse a la acera), ejecución (mal colocado), señalización (falta el intermitente) y lugar inapropiado. Sin tabla de puntos: «Es mejor que yo pulse el boton correspondiente y luego califique el ejercicio como bien o mal. De esta forma queda anotado lo que falla y donde reforzar».
  - Quinto botón: «Con ayuda», para cuando tiene que dar indicaciones (21:56).
- Propuesto por Claude y aprobado por Tony «de momento» (21:56), sin ejecutar: tipo → PARAR → fallos (si los hay) → BIEN o MAL, que ya guarda, sin «Finalizar ejercicio»; y en el resumen del alumno, cuántas veces sale cada fallo en la fase actual.
- Dato: los «bien» ya guardados que no contaban por pasarse del objetivo pasarán a contar. Los que la v8 cortó a los 2:00 seguirán como «mal».

**Para revisar, comprobado por Claude con el Excel de la ruta (20:57):**
- «Los km salen unos 20 por debajo del cuentakilómetros»: la diferencia fue de 14. Causa, vista por Tony y comprobada en el Excel (21:15): es el trayecto del final de la última clase al fin de jornada del 21/12 (19:16 a 19:39, 13,8 km). Ese día el fin de jornada no llevaba km apuntados, y la app propuso los del final de la última clase (206.279); el coche marcaba 206.293. El 22/12 el fin de jornada sí los lleva (206.472): al iniciar la siguiente jornada debe proponer esa cifra. Vigilar.
- Durante la jornada del 22/12: 179 km del coche y 178 de la app.
- «270 puntos antes de la primera clase»: correcto, son 271 en el archivo.
- Ruta del 22/12: ningún hueco con el coche en marcha, tampoco en el examen en modo avión. Los 29 parones de más de 1 minuto son con el coche quieto.
- Un punto falso a las 10:12, con precisión de ±100 m, a unos 450 m de los de al lado. Propuesta de Claude: no guardar puntos con tan mala señal. Tony: «que no se guarden: vigilaremos si se repiten o son anecdoticos».

**Reparto aprobado por Tony (22/12/2026, 22:00): «me vale. hoy hacemos la v9».**
- v9: todo lo aprobado durante las pruebas; estacionamientos nuevos; mapa solo con la cuadrícula, con niebla y stops al acercarse; puntos falsos fuera (contando cuántos se descartan); GPS parado al terminar la jornada.
- v10: niveles con su lista de pendientes y las zonas que se destapan; clases extra, zonas críticas, valoración con horas previstas y aviso de glorietas; lo que sigue sin decidir.
- Orden: Claude hace la v9 y la prueba en ordenador sin subirla; Tony elige el tono de la niebla entre 3; después se publica.

**Niebla (22/12/2026, 22:16):** Tony manda una foto de niebla real y pide «imitar algo asi para la pantalla todo niebla». Pasa a ser blanca, con textura de nube y bordes difuminados. Claude le envía 3 muestras (suave, media y densa); elige la **media** (22:31): «Empecemos por la media y dejamos anotadas las otras dos para poder modificarla si fuera necesario».
- Valores en `www/index.html` (`DENSIDAD` y `QUITA_PASADO`): suave, .50 y .75; **media, .72 y .80**; densa, .90 y .85.

**Estado de la v9 (22:31):** publicada. Probada en ordenador: 73 comprobaciones con alumnos ficticios y 22 con un móvil simulado, todas bien. Falta el móvil real.

**Planes de Tony (22:00):** el 23/12 prueba la v9 y se valora en otro chat o sesión. De vacaciones hasta el 4 (enero): las pantallas que faltan (informes, agendas «y lo que surja»). Las pruebas de circulación, con su coche, «sin computar km», porque el de la autoescuela va al taller.

## Estado de las pruebas de la v8
Actualizado: 22/12/2026, 22:55.

**Probado en el móvil real (v8):**
- [x] 22/12: v8 instalada. A las 04:39, ruta parada y 0 puntos porque no había jornada abierta (es lo previsto: solo graba con la jornada abierta).
- [x] 22/12: instalada encima de la v7, sin desinstalar, y los datos siguen (confirmado por Tony).
- [x] 22/12: el título se ve entero bajo la barra del reloj. Pero la hora y los iconos salen oscuros sobre fondo oscuro y apenas se ven.
- [x] 22/12: el fondo del mapa (IGN) carga.
- 22/12: tamaño de nombres y puntos, visto con el mapa alejado: a Tony le parece que siguen igual que en la v7. Sin dar por bueno.
- [x] 22/12: clase empezada a las 08:00 en uso real; sale la pantalla del alumno con sus horas, la fase y la hora prevista de fin (captura de las 08:05).
- [x] 22/12: examen real. Los aptos quedan como aptos y a los no aptos se les borra la fecha (lo dice Tony). Falla: al que no se presenta le sigue la fecha.
- [x] 22/12: jornada completa con km, terminada a las 14:57. 2344 puntos y 178,1 km según la app; 179 km según el coche (1 km de diferencia). Reparto: clase 55,0; examen 30,2; resto 92,9.
- [x] 22/12: la copia de las 14:57 consta como hecha en la app. Sin confirmar que haya llegado fuera del móvil.
- [x] 22/12: ruta con la pantalla apagada casi todo el tiempo, y en modo avión durante el examen (lo dice Tony, 20:48). Los km cuadran; comprobado en el Excel: sin huecos con el coche en marcha.
- [x] 22/12: copia hecha y enviada por la noche (lo dice Tony, 20:48).
- [x] 22/12: exportar la ruta y los checkpoints a Excel. El archivo llega y se lee bien.

**Probado en ordenador, con alumnos ficticios (39 comprobaciones, todas bien):** jornada y km, inicio y fin de clase, deshacer, examen y recorrido en morado, resultado «no apto», fases, cronómetro, zonas y puntos, porcentaje de zona, copia e importación, descuento de 1 examen a los 6 propuestos (una sola vez), datos intactos al reabrir. La barra del reloj, simulada aparte.

**Comprobado en el archivo publicado:** misma firma que la v7 y número de versión mayor (8 frente a 1).

**Sin probar en el móvil real:**
- [ ] Dictado
- [ ] Compartir la copia al terminar la jornada, y que llegue
- [ ] Tamaño de nombres y puntos con el mapa cerca (visto en captura; sin opinión de Tony)
- [ ] Carga del archivo de zonas y puntos
- [ ] Uso real de jornada y km, clase, examen y recorrido en morado, y cronómetro
- [ ] Fases, resultado de examen y pantalla del alumno
- [ ] Descuento de 1 examen a los 6 propuestos
- [ ] Tipos de punto, carriles, grises, «Zona delicada» (desplegable de Copias) y botones «en construcción»
- [ ] Porcentaje de zona aclarada por alumno

**Sin probar en ningún sitio:** «el examen no se hizo», cargar lista de alumnos, unir y dividir zonas.

**Heredado de la v7 (según el traspaso del 21/12):** fabricada e instalada desinstalando antes, abre, muestra la pantalla de importar copia y batería «No restringido». Última copia que consta: 21/12, 19:39.

## Diario
Las horas con «aprox.» salen de las capturas o de la subida a GitHub.

**21/12/2026, 23:34 a 23:50 aprox.**
- Decidido: seguir AUTO en Claude Code, conectado a GitHub. Tony ya no sube archivos a mano.
- Decidido: Claude tiene permiso en todos los repositorios. «No voy a hacer nada sin ti».
- Hecho: GitHub conectado y permiso de subida comprobado.

**22/12/2026, hacia las 00:00 aprox.**
- Repositorio privado: propuesto por Claude. Tony: «De momento, no pasa nada». Sigue público, sin decidir.
- Tony pide una versión para instalar y probar «sin necesidad de probar la v7». Se hace la v8 con todo lo de la v7.
- Tony da el «Adelante» a la v8 y a este archivo.
- 00:06: v8 subida; publicada unos minutos después (v8-8).

**22/12/2026, 04:10**
- Decidido: la regla de apuntar en el momento (ver «Cómo trabajamos»).

**22/12/2026, 04:28 a 04:50**
- 04:28: datos entregados para el acta AUT0004, sin cambiar nada.
- Probado en el móvil: v8 instalada; a las 04:39, ruta parada con 0 puntos por no haber jornada abierta.
- Decidido: cerrar AUT0004-Code y seguir en AUT0005-CODE. En ella, probar la v8 y anotar mejoras para la v9, sin versión nueva ni tocar el programa.

**22/12/2026, 04:53 (AUT0005-CODE)**
- Empieza la sesión: Tony prueba la v8 y aquí se anotan las mejoras y cambios para la v9. Sin versión nueva ni tocar el programa.
- Preguntado a Tony, a la espera de respuesta: si la v8 se instaló encima de la v7 y si los datos siguen.
- 22/12/2026, 04:55: Tony confirma: «La instalé encima de la v7 y los datos siguen».
- 22/12/2026, 05:04: primeras observaciones de Tony sobre la v8, con 4 capturas (ver «Para la v9»).
- 22/12/2026, 05:17: Tony aclara puntos, fondo del mapa y checkpoints (ver «Para la v9»).
- 22/12/2026, 05:21: Tony aprueba las propuestas para la v9 y pide no ejecutar nada hasta terminar las pruebas.
- 22/12/2026, 06:06: Tony pide cambios en la pantalla Alumnos: total, número de la selección y fase examen con y sin fecha.
- 22/12/2026, 06:07: Tony aprueba el selector de alumnos en 2 columnas y añade «examen, todos».
- 22/12/2026, 06:54: Tony quita «Parados» del selector de alumnos; en su hueco, «Solo de prueba».
- 22/12/2026, 06:54: Tony decide quitar «parado» del todo: «Sí, quítalo del todo, también de la ficha».
- 22/12/2026, 06:56: Tony pide ordenar los listados por el nombre.
- 22/12/2026, 06:56: Tony decide el nombre delante del apellido en toda la app.
- 22/12/2026, 08:09: primera clase real con la v8 en marcha. Tony pide el mapa en un desplegable y poder volver a la clase con seguridad.
- 22/12/2026, 08:17: Tony aprueba el botón «Volver a la clase» y pide ver en la clase los puntos que va cogiendo el GPS.
- 22/12/2026, 17:08: Tony pregunta dónde va la nota del examen (ver «Para la v9»).
- 22/12/2026, 17:13: Tony aprueba «Observaciones» y pide una pantalla al dar «No apto» para escribir lo más grave.
- 22/12/2026, 17:22: Tony prueba un examen real: aptos y no aptos, bien; el que no se presentó conserva la fecha (ver «Para la v9»).
- 22/12/2026, 17:25: Tony descarta la pregunta «¿No se presenta?» porque se puede entender al revés.
- 22/12/2026, 17:26: Tony aprueba de momento los botones sin negaciones y fija el criterio de simplificar.
- 22/12/2026, 20:35: Tony aprueba ver en la clase la señal del GPS y hace cuánto se cogió el último punto.
- 22/12/2026, 20:37: Tony aprueba aclarar el icono del calendario y deja la casilla «Móvil» como está, hasta decidir lo de WhatsApp.
- 22/12/2026, 20:42: Tony termina las pruebas de la v8. Ruta del día: 178,1 km en la app y 179 en el coche.
- 22/12/2026, 20:48: Tony confirma la ruta con pantalla apagada y modo avión, y aprueba parar el GPS sin jornada. Antes de la v9 se revisan sus propuestas del chat.
- 22/12/2026, 20:57: Tony trae lo hablado en el chat del proyecto (11 decisiones y 8 asuntos sin decidir) y el Excel de la ruta. Anotado, con choques y reparto propuesto entre v9 y v10.
- 22/12/2026, 21:15: Tony repasa los choques: 3 vuelven a AUT0005-A y el resto queda resuelto. Aclarados los 14 km.
- 22/12/2026, 21:19: Tony resuelve los 3 choques del mapa y pide la tabla de estacionamientos para hacerla menos estricta.
- 22/12/2026, 21:53: Tony cambia cómo se califican los estacionamientos: manda la ejecución, tope de 2:00 y botones de fallo.
- 22/12/2026, 21:56: Tony cierra los estacionamientos: 2 minutos para todos, botón «Con ayuda» y pantalla aprobada de momento.
- 22/12/2026, 22:00: Tony aprueba el reparto y da paso a hacer la v9 hoy.
- 22/12/2026, 22:16: v9 hecha y probada en ordenador, sin subir. Enviadas las 3 muestras de niebla.
- 22/12/2026, 22:31: Tony elige la niebla media. Se publica la v9.

- 22/12/2026, 22:55: v9 publicada (v9-9), con la misma firma que la v8 y número de versión 9. Enviada a Tony la guía de instalación; sin confirmar que la haya instalado.
- 22/12/2026, 22:55: Tony pide el resumen para AUT0005-A y la introducción de AUT0006-CODE. Reparto: en AUT0006-CODE, «todas las pruebas de v9 y preparar la v10»; en el chat, «pensar y valorar».

**22/12/2026, 23:01 (AUT0006-CODE)**
- Empieza la sesión: Tony prueba la v9 en el móvil y aquí se anota y se prepara la v10. Lo de pensar y valorar va en el chat del proyecto. Sin versión nueva ni tocar el programa hasta su «adelante».
- Tony confirma: v9 instalada encima de la v8 y los datos siguen.
- 22/12/2026, 23:03: Tony, tras mirar la v9: «Se lee hora y todo, nombres bien, y niebla correcta hasta que decida como hacer esa parte». La niebla vale de momento; cómo quedará, sin decidir.

- 22/12/2026, 23:18: Tony aclara que «nombres bien» era la pantalla Alumnos.
- 22/12/2026, 23:18: Tony ve que en las glorietas la línea de la ruta corta por el centro y pregunta (solo contestar, sin tocar código ni versión). Mirado en el programa: se guarda un punto cada 7 s como poco y con 5 m de avance; a 25 km/h son unos 50 m, de ahí el corte (deducido, sin comprobar con su ruta). El GPS ya lee cada segundo. Claude propone guardar más puntos solo en los giros y flechas de sentido; sin decidir.

**Datos que deberíamos recoger (lista de Tony, 23/12/2026, 04:05).** (F) = está en sus fichas y la app aún no lo tiene. Sin decidir en qué versión; sin ejecutar.
- Alumno: nombre; primer apellido; segundo apellido (la app junta los dos); DNI o NIE (F); móvil; dirección (F); código postal (F); población (F); horario disponible (F); permiso que solicita (F); situación o fase; horas anteriores a la app; exámenes anteriores; fecha de examen; resultado y motivo del «no apto»; nota; observaciones finales y conductas de riesgo (F).
- Clase: fecha; hora de inicio y fin; duración prevista y facturada; tipo (clase o examen); fase ese día; destreza o circulación (F); ejercicio o zona (F); km inicial y final; estacionamientos; nota u observaciones; firmas de alumno y profesor (F).
- Autoescuela y profesor: número, sección y dígito de control (F); denominación (F); dirección, código postal y población (F); nombre y DNI de Tony (F).
- Ruta y mapa: puntos (hora, posición, precisión, velocidad, código); botones pulsados (cuál, hora, sitio); checkpoints (hora, sitio, velocidad, texto); km de la jornada; zonas (nombre, contorno); puntos de interés (nombre, tipo, nota, sitio, radio).
- Visto por Claude en el programa: horas anteriores, exámenes anteriores y la nota del alumno se guardan, pero solo entran al cargar una lista; en la ficha no se pueden escribir (la nota ni se ve). La copia va comprimida, sin contraseña.

**Decisiones de Tony traídas de AUT0006-A (apuntado el 23/12/2026, 04:55).** Sin ejecutar: ni código ni versión hasta que él lo diga.
- Para la v10: en las glorietas, grabar más puntos en los giros y dibujar flechas de sentido. Se suma a lo que ya había para la v10.
- Decidido, versión sin fijar:
  - Añadir los datos de la ficha DGT que faltan, y el horario disponible.
  - Primer y segundo apellido, en 2 casillas.
  - La nota del alumno y las observaciones finales van separadas. La nota se escribe y se lee en la app; no sale en la ficha DGT impresa.
  - Firma con el dedo, guardando solo el dibujo. Se firma al principio de la clase. Dejarlo preparado; no se firmará hasta que la app esté terminada.
  - La firma del director va solo en el papel impreso.
  - La ficha se tiene que poder imprimir; vale en PDF. Ficha: DGT, Mod. 12.
  - El sello se incluye en la ficha: Tony pasará la imagen. **No subirla al repositorio ni poner en él su DNI**: se cargan en la app, en el móvil.
  - Copia cifrada, con la contraseña aparte: se pone una vez en la app y solo se pide al recuperar. Antes de guardar DNI o firmas.
- Para más adelante:
  - De momento todo se queda en el móvil. Con todas las pantallas hechas, valorar qué es imprescindible para estadísticas y qué se pasa al PC, siempre localizado en copias y recuperable.
  - Copia de novedades (completa de vez en cuando y entre medias solo lo nuevo): cuando la copia pese.
  - Consulta escrita a Tráfico sobre la firma en pantalla: cuando la app esté operativa. Tony tiene autorización del director.
- Guardar la firma de Tony una sola vez: decidido después (ver abajo).
- 23/12/2026, 04:57: Claude no ha podido descargar la ficha en blanco (con permiso de Tony se abrió la web de la DGT en el entorno, pero la conexión se corta). Falta que Tony adjunte el PDF; después, las aclaraciones pendientes.

**Ficha DGT: respuestas de Tony (23/12/2026, 05:27).** Sin ejecutar.
- Al empezar la clase firma solo el alumno. La firma de Tony se guarda 1 vez y se pone sola.
- Apellidos ya cargados: separarlos solos, sin marcar dudosos. En las altas nuevas los separa él.
- Siempre circulación. Literal: «es siempre circulación y ejercicio».
- Observaciones finales y conductas de riesgo: «nunca las escribo. Siempre en blanco».
- Horario disponible: marcar días y mañana o tarde, y además poder escribir.
- Permiso: siempre B.
- Los alumnos a medias siguen en papel.
- Km con 6 cifras.
- Claude ha visto la foto de una ficha rellena (Mod. 12/2018-03-ES). No se guarda en el repositorio: lleva datos personales. Apartados: casillas destreza o circulación; escuela (número, sección, dígito de control, denominación, dirección, código postal, población, profesor y DNI); alumno (DNI, permiso, nombre, 2 apellidos, dirección, código postal, población); tabla de clases (fecha, hora, ejercicio, km inicial, km final, observaciones, firma del alumno, firma del profesor), unas 11 filas; observaciones; certificado del director (lugar, fecha, firma del director y del profesor); texto de protección de datos. En «Hora», Tony escribe las horas de la clase (2), no la hora de reloj.

**Ficha DGT, más respuestas (23/12/2026, 05:33).** Sin ejecutar. Tony avisa de que sigue.
- Ejercicio: «De momento lo relleno yo. La idea es que se autocomplete con los ejercicios que hago durante la clase. Por ejemplo si hago estacionamientos, señalarlo. Pero necesito completar las pantallas de ejercicios para poder incluir en esos campos.»
- Hora: las horas que dura la clase.
- Observaciones de cada clase: sale lo que él escriba.
- Las clases de examen sí se apuntan.
- Al pie: la firma guardada de Tony, con lugar y fecha rellenos.
- Si no caben las clases: segunda hoja con la misma cabecera.
- 23/12/2026, 05:37: los números de «Ejercicio» son las zonas actuales de Tony. «Las cambiaremos cuando lleguemos a esa parte».
- 23/12/2026, 05:37: en cada clase, 2 casillas: «Observaciones (salen en la ficha)» y «Nota privada (no sale en la ficha)».
- 23/12/2026, 05:38: el motivo del «no apto» va en la nota privada (no sale en la ficha). Hoy la app lo guarda en las observaciones de la clase de examen: hay que moverlo al hacer las 2 casillas. También se pasan a la nota privada los motivos ya escritos (propuesto por Claude y aprobado por Tony, 23/12/2026, 05:39).

**v10 para hoy (23/12/2026, 05:45).** Tony: «Quiero cargar hoy la v10 y probarla en clase. Aún no construyas». El sello queda para otra versión. Prioridad: que no se pierdan datos y que las clases se puedan registrar.
- Propuesto por Claude, sin aprobar: entran glorietas (más puntos en giros y flechas), las 2 casillas de observaciones con el motivo del «no apto» a la nota privada, y la nota del alumno en la app. El resto, fuera.

- 23/12/2026, 05:51: Tony aprueba v10 con esos 3 puntos («el resto para la v11») y añade la ficha DGT: sin DNI y sin firmas (casillas vacías, no se guarda ninguno), el resto lo rellena la app, sin sello, salida en PDF. La copia cifrada, cuando se guarden DNI o firmas. «La imagen de la ficha es el modelo. Mis datos y los de alumnos no van al repositorio.» Da el «Adelante», pero antes de construir pide saber qué falta de él. Claude todavía no ha construido nada.

- 23/12/2026, 05:54: Tony responde y da el «Adelante». Ficha sin logos (la web de la DGT no deja bajarla). Pie: Eibar y la fecha del día en que se saca. Todas las observaciones ya escritas en clases pasan a «Nota privada». El horario disponible entra en la v10. Conforme con: datos de la autoescuela y su nombre se escriben 1 vez en la app; en las clases de examen, «Ejercicio» pone «Examen»; observaciones del pie y firmas en blanco; apellidos separados solos sin perder lo que había. Claude empieza a construir la v10.

- 23/12/2026, 06:04: v10 publicada (v10-10), con la misma firma que la v9 y número de versión 10. En ordenador: paso de v9 a v10 sin perder nada (también restaurando una copia de la v9), glorieta simulada (la línea se aparta 2 m; con la v9, 11 m), clase, examen, «No apto», estacionamiento y ficha PDF. Sin probar en el móvil.

- 23/12/2026, 06:37: Tony tiene la v10 cargada: «ya está todo ahí listo para probar». Va a probarla durante el día. Se cierra AUT0006-CODE; las pruebas siguen en AUT0007-CODE y el chat pasa a AUT0007-A. Las listas de pruebas de la v10 y lo que quede de la v9 siguen abiertas.

**23/12/2026, 06:42 (AUT0007-CODE)**
- Empieza la sesión: Tony prueba la v10, que ya tiene cargada en el móvil, y aquí se marcan las pruebas. Sin versión nueva ni tocar el programa hasta su «adelante».
- No se vuelve a instalar la v9: obligaría a desinstalar y se perderían los datos. Cualquier arreglo sale como v11.
- Preguntado a Tony: si hizo y envió la copia antes de instalar, y si la v10 se instaló encima con los datos intactos.
- 23/12/2026, 06:43: Tony: «Si a las 2 preguntas».

- 23/12/2026, 18:33: Tony: «Ya he hecho las pruebas, ya he finalizado la jornada». Coche en el taller, de mantenimiento. Trae las conclusiones del chat con 2 encargos (abajo). Resultados de cada prueba, sin recibir: las casillas no se marcan.
- 23/12/2026, 18:33: Claude apunta los encargos y le manda las dudas. Nada construido.

**23/12/2026, 18:38: pruebas y ficha DGT (Tony). «Seguimos sin ejecutar nada.»**
- No lo ha probado todo. La ficha DGT, sin mirar bien: no quería meter aún los datos de la autoescuela. Propone poner datos ficticios para probar y cambiarlos después.
- Pedido: la ficha, exactamente igual que el modelo oficial. Mismas columnas y líneas (cree que son 11), tamaños trabados; el texto se adapta a la casilla y no al revés. Versión sin fijar.
- Km con 6 cifras: probado por él, «ha valido».
- Comprobado por Claude en el programa: los anchos de columna son fijos, pero la fila crece si el texto es largo, y salen 12 filas vacías. Para clavar las medidas hace falta el PDF oficial en blanco o una foto bien de frente.
- Las dudas de la página y la v11 las lleva Tony al chat.

## Encargo AUT0007 (23/12/2026, 21:30), sin ejecutar
Sustituye a los anteriores (quedan en el historial de GitHub) y contesta las 2 rondas de dudas. «Lo que falte o choque, pregúntamelo. Lo sin decidir no lo inventes.» Sin datos ni nombres de alumnos en el repositorio. Claude no empieza sin el «adelante».

**1. Página para dibujar zonas y poner checkpoints (primero)**
- Web pública en GitHub, aparte de AUTO, en otra rama que no genere versión. Claude le guía para activarla.
- PC y móvil. Mapa OpenStreetMap.
- Zonas como óvalos: crear, mover, alargar, estirar y borrar.
- Primero la «zona de exámenes» (óvalo grande) y encima las «subzonas». La de exámenes es la suma de sus subzonas: se estira y se encoge con ellas.
- Sin solapes (salvo subzonas dentro de la de exámenes): la página reparte cada trozo, también si una normal o extra pisa la de exámenes. Bordes como nubes.
- Fuera de las zonas, niebla densa.
- Zonas: exámenes (incluye Azkoitia, Azpeitia y Zestoa); clase normal: Ermua-Eibar, glorietas de Durango, Azkarate-Puerto Viejo-Elgoibar; trayecto de Eibar al alto de Azkarate; extra: Elgeta, Markina, Mendaro-Deba. Las críticas las dibuja él como subzonas.
- Cada zona: número, nombre y tipo, editables. Se numera cuando él diga que están todas (exámenes 3; subzonas 3.1, 3.2...).
- Zona borrada: su número no se reutiliza. Los documentos antiguos conservan el nombre.
- Checkpoints: los puntos del mapa de AUTO, las notas de «Toca y habla» y los nuevos. Mover, modificar, borrar y marcar como paso obligado. Si al mover uno hay que cambiar un borde, que se adapte.
- Guardar y abrir archivo. Exportar para importar en AUTO.
- Si hace falta la copia de AUTO, se lee en el navegador, sin subir nada.

**2. AUTO v11 (después)**
- «Toca y habla», a la mitad.
- Estacionamientos y demás prácticas, en desplegable.
- Al pulsar «Estacionamiento», guardar la ubicación. A los 11 ya registrados, ponérsela desde el recorrido según la hora.
- En la clase, botones «Glorieta» e «Intersección»: Muy despacio, Muy deprisa, Sin ceder el paso. Sin botón de «bien». Guardar hora y sitio.
- Importar zonas y checkpoints de la página. Las zonas actuales desaparecen. Antes, copia.
- Niebla: como en la v10, sobre las zonas nuevas.
- Alumnos ya aptos: sus datos, como están. No guardar sus zonas ni reconstruir nada.
- «Clase de valoración»: poder marcar como tal cualquier clase.
- Pronóstico: una cifra de horas totales, en la ficha del alumno; se ve allí y en la clase. Confirmación antes de guardar («¿Guardar 30 horas? Ya no se podrá cambiar»). No se modifica. Sin estadísticas ni cálculos.
- Botón «Simulacro de examen»: página en construcción.
- Botón «Agenda» en «Hoy»: página en construcción.
- Tiempo: una línea con la hora en que se hace de noche (crepúsculo civil), posibilidad de nieve y previsión de lluvia; en un desplegable, mínima y máxima de 8 a 20 h, amanecer y previsión para la fecha de examen. Zonas: Azkoitia-Azpeitia, Durango-Eibar y puertos de Azkarate y Areitio; sin la costa. No decide qué clases dar. Claude propone el servicio antes de montarlo.
- Antes de instalar: copia, e instalar encima, sin desinstalar.

**Para más adelante, no ahora:** niveles y apertura de niebla por zonas; conservar las zonas de quien sea apto cuando cambie zonas; simulacro completo (criterios DGT con faltas E, D y L; horas que faltan según cada simulacro, que sustituyen a las del anterior); la agenda.

**Ficha DGT:** «lo dejamos pendiente para una próxima actualización».

**23/12/2026, 21:31: servicio del tiempo, propuesto por Claude, sin aprobar.**
- MET Noruega (api.met.no): gratis también para uso comercial, sin clave, por coordenadas. Pide citar la fuente, identificar la app y que una persona acepte sus condiciones. Alternativa: AEMET (clave gratuita con un correo, por municipios). Open-Meteo descartado: el uso comercial es de pago.
- Visto solo con el buscador: la red del entorno no deja abrir las condiciones. Antes de montarlo, leerlas.
- Enviadas a Tony las últimas dudas. Sigue sin «adelante».

**23/12/2026, 21:46: respuestas de Tony a la última ronda.** Sin ejecutar.
1. Página, mover un punto de una subzona a otra: pasa a la nueva, sin preguntar. Si era de paso obligado, deja de serlo, entra como normal y la página avisa de que la de origen se ha quedado sin ese paso obligado y que tiene que crear otro.
2. v11, paso obligado: solo se marca y se ve distinto en el mapa.
3. «Simulacro de examen»: en la pantalla de la clase. «Ahí tienen que estar todos los ejercicios; cómo organizarlos (desplegable u otra forma) ya lo veremos. La ficha del alumno es para sus datos.»
4. Previsión de examen: la del próximo examen con fecha; si queda lejos, «aún no hay previsión».
5. Tiempo: MET Norway (api.met.no), citando la fuente. La hora en que se hace de noche la calcula el móvil. «Sus condiciones de uso las tengo que aceptar yo: enséñamelas antes.» Pendiente de enseñárselas y de que las acepte.

**23/12/2026, 21:55: página de zonas publicada.** Tony: «Adelante con la página; no toques AUTO».
- AUTO sin tocar: sigue la v10-10. GitHub Pages se activó solo al subir la rama.
- Probada en ordenador (pantalla de PC y de móvil simulado) con datos ficticios: 44 comprobaciones. Sin probar en el móvil real ni con sus datos, ni con el fondo de OpenStreetMap (la red del entorno lo bloquea).
- Exporta un archivo `.automapa` (zonas con su contorno, puntos, notas, paso obligado y borrados). La v10 no lo puede importar: es cosa de la v11.
- Puesto por Claude, sin revisar: botones de zona ya preparados con su nombre; la numeración sigue ese orden (exámenes, la 3); botón «Deshacer»; se guarda solo en el navegador; asa para girar los óvalos; las zonas críticas, como subzonas de la de exámenes; una zona pequeña metida en otra se queda entera; se rellenan huecos de unos 300 m o de menos de 0,5 km²; un punto soltado en la niebla estira su zona con un brazo estrecho.

- 23/12/2026, 22:17: Tony, probando en el móvil: «me has dejado el mapa con niebla y es más fácil verlo sin niebla». La página sale ya sin niebla; en «Archivo» hay un botón «Ver con niebla».

**23/12/2026, 22:38: 2 problemas de Tony, probando la página en el móvil** (con 2 capturas). Sin ejecutar.
1. Niebla en AUTO: la clase de Elgeta va de Elorrio a Durango por autopista y comparte terreno con glorietas de Durango. «Solo debería de despejarse la zona por donde paso con el coche», también fuera de las zonas; «unos 200 metros alrededor del trazado», sin despejar la zona entera. Claude pregunta si son 200 m a cada lado o en total.
2. Página: poder estirar o encoger el óvalo desde otro punto sin deformar el resto. Claude propone 8 puntos en el borde que solo tiran de su trozo. Sin aprobar.
- Visto: se dibujan y reparten zonas en el móvil con el fondo del mapa.

**23/12/2026, 22:41: niebla por el trazado, decidido por Tony.** Sin ejecutar (AUTO, v11).
- Franja que se aclara: 150 m a cada lado del recorrido (300 en total). Hoy son 20 m en total, ajustable de 10 a 50.
- Para cuando haya niveles: «se destapa la zona, pero no la zona invadida, sino solo el trazo invadido». La zona de la práctica se destapa entera; en las demás, solo por donde se pasa. No choca con lo del 22/12.
- Los 8 puntos en el borde del óvalo, sin «adelante» todavía.

- 23/12/2026, 22:42: Tony: «Adelante, pon los 8 puntos en la página». Publicado. Cada punto blanco tira solo de su trozo (hasta los 2 vecinos); se quitan las flechas ↔ ↕; quedan ✥, ⟳ y «Más grande/pequeña». Probado en ordenador (50 comprobaciones); falta el móvil. AUTO sin tocar.

- 23/12/2026, 23:00: Tony (con captura): «no puedo estirarla lo suficiente hasta más allá de Zestoa. El resto está bien». Causa (deducida de la captura): el tope de 6 veces por punto que puso Claude. Quitado, y el mapa acompaña al arrastrar hasta el borde. Publicado; falta que Tony lo pruebe.

- 23/12/2026, 23:31: Tony: «Voy a empezar con las subzonas de examen. Necesito poder mover el letrero porque cae justo encima de donde voy a dibujar». Los letreros se arrastran; la zona no se mueve. Publicado; falta que lo pruebe. En su captura, la zona de exámenes ya llega bastante más arriba de Azpeitia.

- 23/12/2026, 23:33: Tony: «Sí, pon el contorno fino de puntos». Con subzonas, se ve en puntos el óvalo de exámenes dibujado. De paso (puesto por Claude): las subzonas nacen más grandes. Publicado.

- 23/12/2026, 23:45: Tony (con captura): «En los puntos necesito que clasifiquemos uno como CheckPoint: punto de referencia o de paso obligado para completar la zona o subir el nivel. De color morado.» Publicado: tipo «CheckPoint» en la lista, morado, cuenta como paso obligado. Puesto por Claude, sin revisar: un punto de otro tipo (un stop, por ejemplo) se puede marcar además como CheckPoint con el botón, sin perder su tipo; también sale morado.
- Ojo para la v11: en AUTO se llama «checkpoint» a las notas de «Toca y habla». Hay que dar otro nombre a las notas o a esto. Sin decidir.

- 23/12/2026, 23:50: Tony: «A las notas de toca y habla le denominaremos puntos de referencias». Las notas dictadas pasan a llamarse «puntos de referencia»; «CheckPoint» queda para el paso obligado. Sin cambiar aún en la página ni en AUTO.

- 23/12/2026, 23:51: Tony: «Sí, cambia «nota» por «punto de referencia» en la página». Publicado. En AUTO, con la v11.

- 24/12/2026, 00:02: Tony (con 2 capturas): «Con zoom máximo los puntos están bien de tamaño. Pero al alejarnos, el punto crece (o más bien permanece al mismo tamaño) y se van a ver amontonados. Lo mismo para los letreros.» Publicado: puntos y letreros encogen al alejar. Falta que lo pruebe.
- Visto en sus capturas: ya tiene subzonas de examen y CheckPoints puestos.

**24/12/2026, 07:12: tamaños y numeración (Tony, con 5 capturas).** «Mejor. Aún hay que hacerlos más pequeños al alejarnos, pero un poco. Con el zoom máximo están bien.» De muy lejos, sin nombres; a media distancia, tampoco puntos. «Los puntos también los vamos a numerar del 1 en adelante. El 1 será Bossa. A partir de ahí, correlativos. Y la zona 1 será Eibar-Ermua. Si después de numerar yo añado algo, continúa la numeración. Nunca se renumera.»
- Publicado: nombres desde el zoom 10, puntos desde el 11 (el que se esté tocando se ve siempre); un botón numera zonas y puntos. Los números no se han puesto: el botón lo pulsa Tony. AUTO sin tocar.
- Puesto por Claude, sin revisar: tras Bossa, los puntos siguen el orden en que se crearon; zonas: Ermua-Eibar 1, Durango 2, Exámenes 3 y el resto en el orden de los botones, luego las nuevas; los puntos de referencia (notas) no se numeran; el número se ve dentro del punto al acercarse.

**24/12/2026, 07:31: orden de numeración (Tony).** «Por orden de creación no.» 1, Bossa; 2, el más cercano al 1 sin numerar; 3, el más cercano al 2; hasta acabar la zona 1; luego la zona 2, siguiendo la cuenta, igual. Zonas: 1 Ermua-Eibar, 3 Eibar-alto de Azkarate (es el «trayecto»), 4 Puerto Viejo, 5 exámenes; el resto, como sea (2 queda Glorietas de Durango).
- Publicado. Si ya se había numerado con el orden anterior, la página quita los números para volver a ponerlos.
- Puesto por Claude, sin revisar: la zona de exámenes cuenta como un solo grupo con sus subzonas; los puntos fuera de toda zona, al final; 6 Elgeta, 7 Markina, 8 Mendaro-Deba y después las nuevas.

**24/12/2026, 07:35: los puntos, a mano (Tony).** «Estoy poniendo a mano todos. Me llevará un rato. Pero así eliminamos los antiguos y se sustituyen por los que estoy creando. Luego en las clases se irán añadiendo los puntos que considere que pueden faltar.»
- Para la v11: al importar, los puntos antiguos de AUTO desaparecen y quedan los de la página. Los que añada luego en AUTO siguen la numeración, sin renumerar.
- Preguntado a Tony: si las notas de «Toca y habla» ya guardadas (puntos de referencia) se conservan.
- 24/12/2026, 07:36: Tony: «No». Las notas antiguas no se conservan: en la v11 se borran con los puntos antiguos (antes, copia). «Toca y habla» sigue para las nuevas.

**24/12/2026, 07:54: señal de stop (Tony, con captura).** «Los Stop habíamos hablado de dibujar la señal de Stop y si era doble dos señales, una delante de la otra.» Publicado en la página. Puesto por Claude, sin revisar: una flecha pequeña debajo dice si es a izquierda o derecha; el stop que además es CheckPoint lleva un halo morado. En AUTO, sin hacer (v11).
- Visto en su captura: el stop que estaba tocando figura «En la niebla» (fuera de toda zona). Avisado.

**24/12/2026, 08:01: subzonas independientes (Tony, con captura de 3 subzonas en Azkoitia).** «Parecen 1. Pero entiendo que si doy por buena solo 1 de ellas, las otras permanecerán bajo la niebla.» Confirmado: cada subzona es una zona aparte. Dar por buena una subzona es de los niveles («para más adelante»). Hasta entonces, en la v11 la niebla solo se abre por el trazo.

**24/12/2026, 08:09: franja y tamaño de puntos (Tony, con captura).** A la regla en la página, «No»: «Si en las pruebas veo que se limpia mucho, rebajamos a 100 metros.» Y: «los puntos siguen siendo demasiado grandes en ese zoom» (intermedio). Publicado: más pequeños en los zooms intermedios; en el máximo, igual.

**24/12/2026, 08:53: puntos con 2 sentidos (Tony, con captura).** «Este es el primer punto que se me da que para validarlo en clase tiene 2 sentidos de marcha. Hay que validarlos por separado.» Importa la dirección y el ejercicio cambia en la contraria.
- Propuesto por Claude, sin aprobar: el punto puede llevar una flecha de sentido (se arrastra hasta apuntar); botón para crear el del sentido contrario; son 2 puntos, con su número y sus observaciones. Sin flecha, vale en cualquier sentido. La validación en clase va con los niveles.

- 24/12/2026, 08:56: Tony: «Sí, pon la flecha de sentido en la página». Publicado: «Marcar sentido», girar con ⟳, «Crear el contrario» (2 puntos con su número) y quitar la flecha. El sentido va en el archivo para AUTO (`sentido`, grados desde el norte). Probado en ordenador; falta el móvil. Comprobarlo en clase, con los niveles.

## Idea de Tony: contadores y validación de zonas (24/12/2026, 09:13, dictada). Pendiente, sin ejecutar
«Que nos sirva esto como una idea general para anotarlo para las próximas actualizaciones.»
**Contadores de pasadas por cada CheckPoint**, contando el sentido (cada sentido, aparte):
- Por clase.
- Por alumno, de todo el curso: ver por dónde menos ha pasado y en qué se insiste más.
- Por día de Tony (todos los alumnos de la jornada). Sin contador anual: «es una tontería».
**Validar zonas:**
- Zona sin ejercicios: basta pasar por el CheckPoint; se despeja.
- Zona con ejercicios (un doble stop, por ejemplo): haber pasado por el CheckPoint; haber pasado al menos 1 vez por el ejercicio (se lo explica); si el ejercicio lo requiere, al menos 2 veces, y validarlo «bien» en la segunda.
- Un botón bien / mal en el punto del ejercicio. Sin pulsar nada = no se ha valorado. «Mal»: se repite, en esa clase o en otra; suma la pasada pero no valida.
- **Sin decidir:** cuántos ejercicios hay que validar para que la zona se despeje.
- Dudas de Claude, para más adelante: (a) con varios CheckPoints en una zona, ¿basta 1 o hacen falta todos?; (b) si pasar por 1 CheckPoint despeja la zona, choca con «solo el trazo invadido» (caso Elgeta por autopista); (c) ¿qué puntos son «ejercicio»?

**24/12/2026, 11:14: ejercicios y señales (Tony).** «Hay que poner ejercicio rampa.» Los dobles stop, izquierda o derecha, son el mismo ejercicio; los simples sí se diferencian. «Quita ceda difícil porque los que señale serán todos difíciles.» Señales reglamentarias, como el stop; de momento stop y ceda, quizá otras.
- Publicado en la página: tipos «stop doble», «ceda» y «rampa»; fuera «ceda difícil» (lo ya puesto se convierte solo); señal de ceda el paso.
- Para AUTO (sin hacer): la misma pantalla para todos los stop, aunque sean ejercicios distintos; para dar bien o mal hay que tener elegido de qué stop se habla. La lista de tipos de AUTO tendrá que cambiar igual.

**24/12/2026, 11:29: giros (Tony).** «Necesito hacer un punto de ejercicio de giro a la izquierda o derecha, diferenciarlos con el mismo punto. Y que sea la señal de giro obligatorio.» Publicado en la página: tipos «giro izquierda» y «giro derecha», con señal azul y flecha. Entendido por Claude como 2 tipos con la misma señal y la flecha a cada lado; sin confirmar. En AUTO, sin hacer (v11).

**24/12/2026, 11:33: la señal de giro, según la marcha (Tony, con captura).** «La señal debería de coincidir en la dirección en la que yo voy.» Publicado: el disco de giro (y la flechita de los stop simples) gira con la flecha de sentido. Para AUTO (v11), igual.

- 24/12/2026, 11:37: Tony (con captura): «No está funcionando» (el giro sigue sin orientarse). El cambio está publicado (11:33). Posible causa, sin confirmar: el móvil aún mostraba la página anterior. Se le pide abrir con `?v=2`.

**24/12/2026, 12:03: jaula (Tony).** «Me falta punto jaula con señal de cambio de sentido obligatorio.» Publicado: tipo «jaula», señal azul de cambio de sentido, gira con la flecha de sentido. Para AUTO, con la v11.
- Avisado por Claude, sin decidir: la jaula ya es un tipo de estacionamiento, y consta que los estacionamientos no cuentan para niveles ni quitan niebla. ¿Este punto cuenta como ejercicio para validar su zona?

- 24/12/2026, 13:41: Tony: «Sí. Valdrá para validar zona. Los estacionamientos no. Esos aparte.» El punto «jaula» cuenta como ejercicio para validar su zona. Más adelante: «a ver cuántos ejercicios salen», y lo más fácil, una pantalla con todos los ejercicios. Sin ejecutar.

**24/12/2026, 15:39: doble sentido (Tony).** «Necesito un punto con P-25 (de advertencia de peligro de doble sentido).» Publicado: tipo «doble sentido», con la señal P-25. No gira con la flecha. Para AUTO, con la v11.

**24/12/2026, 16:22: glorieta (Tony).** «Señal R-402 de glorieta para punto.» Publicado: el tipo «glorieta» sale con la R-402. Para AUTO, con la v11.

**24/12/2026, 16:42: zoom (Tony).** Cuenta clics desde el máximo (0) hasta el mínimo (19): los puntos no deben verse a los 5; los letreros de subzonas desaparecen a los 7; los de zonas, a los 10 (así ya estaba, «está bien»). Publicado. El punto que se esté tocando se ve siempre.

## Preguntas de examen, para la v11 (Tony; cerrado el 25/12/2026, 09:30). Sin ejecutar
- Lista dentro de la app, por alumno, con clic en 2 casillas por pregunta: «Explicada» y «Repaso», cada una con su contador. Se pueden marcar las veces que se quiera; mínimo 1 y 1 en todas. «Deshacer» para un toque por error.
- Aviso en la pantalla del alumno 5 días antes del examen. El repaso es posterior al aviso: «Repaso» se activa entonces, y solo en las ya explicadas. «Si después de ese aviso hay preguntas que no se han explicado, hay que explicarlas primero». Antes del aviso, todo suma como explicación.
- Tras un «No apto», con la nueva fecha: «Que me salga un nuevo aviso y yo decido si repasar o no». Se pueden repasar preguntas sueltas.
- La lista la abre él cuando quiera. Las explica durante las clases, en sitios distintos.
- Ficha DGT: como ejercicio, solo «Preguntas de examen», sin detallar. Propuesto por Claude, sin respuesta expresa: se añade sola a la clase en la que marque alguna, sin borrar lo escrito.
- Al final de la lista, «Foto»: 1 vez o ninguna, no obligatoria. La foto no se guarda en la app.
- El repaso lo hace tras pasar por el punto del motor. Ese punto no es paso obligado. Tipo propio «motor», con una M. Tony ya lo puso como CheckPoint y pregunta si Claude puede cambiarlo: sus puntos están solo en su móvil; propuesto añadir el tipo a la página y que él lo elija. Falta su «adelante».
- Lista, en orden alfabético y con la ortografía corregida («P.» de «P.Chaleco» era «pregunta» y se quita): Ajuste cinturón, Bloqueo volante, Chaleco - V16, Claxon, Combustible, Cuadro A/C, Cuenta revoluciones, Distintivo ambiental, Documentación, ITV, Limpias, Luces, Motor – capó, Nube de distancia, P de freno de mano, Ruedas – presiones, SOS, Tapa combustible, Temperatura motor. Y «Foto».

**25/12/2026, 09:32: punto del motor y Chaleco (Tony).** «Sí, añade el tipo «motor» con la M a la página. Chaleco una vez. Y seguramente me falten más preguntas que ya te iré dictando.» Publicado: tipo «motor», M sobre disco verde (color puesto por Claude); al elegirlo en un CheckPoint deja de ser paso obligado y conserva número y sitio. Chaleco queda 1 sola vez, como «Chaleco - V16» (nombre elegido por Claude): 19 preguntas y «Foto». La lista queda abierta: faltan preguntas por dictar.

**25/12/2026, 09:38: hacia la v11 (Tony).** «Estoy hacia la mitad de configurar las zonas y subzonas y puntos. Pero quisiera hacer ya la v11.» Ha hecho una copia; seguirá modificando el mapa y quiere que lo veamos juntos. Pide repasar todo lo de la v11. Sin «adelante»: nada construido.
- Propuesto por Claude, sin aprobar: el mapa no va dentro de la app ni al repositorio; la v11 trae un botón para importarlo desde el móvil, las veces que quiera.

**25/12/2026, 09:42: v11 (Tony).** El tiempo entra en la v11. Los puntos que añada en la app se conservan al volver a importar. «Pero antes borramos todos los puntos que ahora tiene el app para empezar limpios.» Propuesto por Claude: lo hace la primera importación (copia, borrado de zonas, puntos y puntos de referencia antiguos, carga del mapa nuevo); alumnos, clases y rutas no se tocan. Pendiente: que Tony lea y acepte las condiciones de MET Norway (https://api.met.no/doc/TermsOfService); cómo numerar los puntos añadidos en la app para que no repitan número con los de la página. Sin «adelante».

**25/12/2026, 09:45: tiempo y números (Tony).** «Dejamos lo del tiempo de momento»: fuera de la v11. Pregunta qué pasa si numera con las zonas a medias. Claude propone esperar a tenerlas todas; la v11 puede importar el mapa sin números.

**25/12/2026, 09:47: importar varias veces (pregunta de Tony).** Propuesto por Claude para la v11: cada importación sustituye lo que vino de la página (lo movido, cambiado o borrado allí queda igual en la app); los puntos añadidos en la app se conservan; lo que se cambie en la app a un punto de la página se pierde al importar, así que esos cambios se hacen en la página.

**25/12/2026, 09:54: v11 (Tony).** «Adelante con la v11». Hecha y probada en ordenador con datos ficticios (30 comprobaciones, todas bien, incluido el paso de v10 a v11 sin perder nada). Se publica. Falta el móvil. El tiempo queda fuera.

**Puesto por Claude en la v11, sin revisar por Tony:** los puntos puestos en la app se numeran A1, A2… (propuesto, sin respuesta); zonas y puntos de la página se ven pero no se editan en la app; tras importar desaparecen «+ Zona» y el archivo antiguo de zonas y puntos; en el mapa de la app, puntos y letreros se ven con las mismas distancias que en la página (antes, puntos desde más lejos) y los puntos quedan por encima de los letreros; la franja se puede ajustar de 50 a 200 m por lado, de 25 en 25; «Glorieta» e «Intersección», a la vista en la clase, y en el desplegable «Estacionamientos y prácticas»: estacionamiento, preguntas de examen y simulacro; «Clase de valoración» es una casilla en la clase y en sus datos; para contar un repaso hay que haberla explicado, y tras un examen ya hecho el repaso está siempre abierto; a los estacionamientos antiguos se les pone el punto del recorrido más cercano en la hora (hasta 10 min); lo dictado encima de un punto de la página se conserva al reimportar; el aviso de paso obligado es un halo morado.

**Para probar en el móvil (v11):**
- [x] 25/12: v11 instalada y los datos siguen (2 capturas de Tony, 10:11: 100 alumnos, 18 clases, 10 puntos de referencia; última copia 10:05). Sin confirmar que la copia haya llegado fuera del móvil
- [x] 25/12: Página: «Exportar para AUTO»; en la app: Mapa → «Importar el mapa» (hecho por Tony)
- [ ] Zonas, señales, números y niebla en el mapa del alumno (150 m a cada lado)
- [ ] «Toca y habla» a la mitad
- [ ] Glorieta e Intersección en clase
- [ ] Estacionamientos en el desplegable
- [ ] Preguntas de examen: contadores, deshacer, aviso a 5 días, Foto
- [ ] Ficha DGT con «Preguntas de examen»
- [ ] Clase de valoración, pronóstico, simulacro y agenda

**25/12/2026, 10:12:** Tony manda 2 capturas de la v11 en el móvil (Copias y Mapa). Sale el botón «Importar el mapa de la página de zonas»; aún sin importar.

**25/12/2026, 10:19: mapa importado (Tony).** «Ya he importado el mapa, te mando captura de un alumno.» En la captura se ven las zonas sobre la niebla, sin números. Sin ver todavía: señales, puntos ni subzonas.

**25/12/2026, 10:19: para la próxima versión (Tony), sin ejecutar.** «Anota que cuando toque el nombre de una zona haga directamente zoom a esa zona.»

**25/12/2026, 10:23:** 4 capturas de Tony del mapa de un alumno: se ven en el móvil las señales (stop doble y simple, doble sentido), los CheckPoint, los sentidos y el aviso al tocar un punto (pasado o pendiente). Pregunta por qué unas zonas tienen el borde azul y otras naranja (naranja: el alumno aún no la ha pisado; azul: ya ha pasado por alguna parte).

**25/12/2026, 10:27: para la próxima versión (Tony), sin ejecutar.** «Lo no pasado debería ser desplegable en zonas y dentro de cada zona otro desplegable para los puntos.» Propuesto por Claude, sin aprobar: cada zona se abre y dentro salen sus puntos pendientes; Exámenes, con sus subzonas dentro; los puntos fuera de toda zona, en un grupo aparte; los pasados, en una lista cerrada al final. La franja (150 m) es un ajuste único para todos los mapas (así está en la v11).

**25/12/2026, 10:30: cierre (Tony).** «Sí, me vale así» (los desplegables). «Voy a cerrar esta sesión. Me pasaré a AUT0008-CODE.» AUT0007 se cierra en el chat, y chat y Code redactan el inicio de AUT0008-A y AUT0008-CODE.

**Para probar (página de zonas):**
- [ ] Se abre en el PC y en el móvil, con el mapa (23/12: en el móvil, sí; falta el PC)
- [ ] Dibujar, estirar, girar y borrar zonas con el dedo (incluidos los 8 puntos del borde)
- [ ] Numerar zonas y puntos, y que la cuenta siga al añadir
- [ ] Abrir la copia de AUTO y ver puntos y notas
- [ ] Mover puntos y marcar paso obligado
- [ ] Guardar en un aparato y abrir en el otro
- [ ] Bordes y reparto entre zonas, a su gusto

**Para probar en el móvil (v10), 23/12:**
- [x] 23/12: copia hecha y enviada antes de instalar (confirmado por Tony, 06:43)
- [x] 23/12: se instala encima, sin desinstalar, y los datos siguen (confirmado por Tony, 06:43)
- [ ] Jornada, clase y fin de clase se registran
- [ ] En una clase antigua, lo que había en observaciones está en «Nota privada»
- [ ] Glorietas: la línea ya no corta por el centro; se ven las flechas al acercar
- [ ] Ficha del alumno: nota, horario, 2 apellidos y dirección se guardan
- [ ] Datos de la autoescuela (Copias), 1 vez
- [ ] Ficha DGT en PDF: se abre, se comparte y se imprime
- [ ] Revisar contra el impreso el texto de protección de datos (copiado de la foto)

**Puesto por Claude en la v10, sin revisar por Tony:** punto extra en un giro si la línea se apartaría más de 4 m y la señal es de ±20 m o mejor; flechas desde el zoom 14; «Ejercicio» también en la pantalla de fin de clase; la ficha saca solo clases terminadas, con el pie entero en cada hoja; el botón «Datos de la autoescuela» está en Copias; «Vaciar todo» borra también esos datos.

**Para probar en el móvil (v9), 23/12:**
- [x] 22/12: se instala encima de la v8 y los datos siguen (confirmado por Tony, 23:01)
- [x] 22/12: se ven la hora y los iconos de arriba (Tony, 23:03)
- [ ] El GPS y el aviso «grabando» arrancan al iniciar la jornada y desaparecen al terminarla
- [ ] Al iniciar la jornada propone los km de la última (206.472, si no se ha apuntado otra)
- [ ] Ruta con la pantalla apagada, igual que en la v8
- [ ] Puntos descartados por mala señal: cuántos salen
- [ ] Clase: puntos del GPS, mapa en desplegable y «Volver a la clase»
- [ ] Estacionamientos: PARAR, fallos, BIEN o MAL
- [ ] Mapa del alumno: niebla, puntos al acercarse y nombres sin pisarse
- [ ] Checkpoints: salen de Hoy tras la copia; corregir, mover y borrar en el mapa
- [ ] Alumnos: nombre delante, selector con números, sin «parado»
- [ ] Examen: «No apto» con lo que falló; quien no se examina

**Puesto por Claude en la v9, sin revisar por Tony:** jornada empezada sin km (otro coche) no propone km al terminar; borde naranja en las zonas sin pisar; mala señal es peor de ±50 m; los puntos salen desde el zoom 13; si una ruta se sale de la cuadrícula, ese mapa se abre entero; sin jornada, lo dictado queda sin sitio.

## Versiones
- **v11 (25/12/2026):** importar el mapa de la página (empieza limpio la primera vez, con copia); señales y números; franja de 150 m a cada lado; puntos de referencia; preguntas de examen; glorieta e intersección; prácticas en desplegable y sitio de los estacionamientos; clase de valoración; pronóstico de horas; simulacro y agenda en construcción; «Toca y habla» a la mitad. Probada en ordenador; falta el móvil.
- **v10 (23/12/2026):** glorietas con más puntos en los giros y flechas de sentido; «Ejercicio», «Observaciones» y «Nota privada» en cada clase (lo ya escrito pasa a la privada); nota del alumno y horario disponible; 2 apellidos; ficha DGT en PDF sin DNI, firmas, sello ni logos. Probada en ordenador con datos ficticios; falta el móvil.
- **v9 (22/12/2026):** GPS solo con jornada abierta; niebla blanca; mapa solo con la cuadrícula y puntos al acercarse; checkpoints en el mapa; nombre delante y selector de alumnos con números; «parado» fuera; pantalla de clase con datos del GPS y «Volver a la clase»; estacionamientos con PARAR y fallos; observaciones al dar «No apto»; botones que dicen lo que hacen; puntos con mala señal descartados y contados. Probada en ordenador; falta el móvil.
- **v8 (22/12/2026):** la barra del reloj ya no tapa el título; nombres y puntos según el zoom; las comillas ya no cortan textos; número de versión interno creciente. Probada en ordenador; falta el móvil.
- **v7 (21/12/2026):** primera con la clave de firma fija. Las dos anteriores que se compararon (v4-5 y v4-6) llevaban claves distintas, y por eso no se instalaban encima.

## Diario desde la separación

**25/12/2026, 10:33:** Tony: «Me vale lo de dejar solo lo vigente y la historia aparte». CLAUDE.md queda con lo vigente y lo anterior pasa a este archivo.

**25/12/2026, 10:37:** empieza AUT0008-CODE: pruebas de la v11 y página de zonas. Permiso de Tony para esta sesión: «sí, sube las notas a main y la página a gh-pages». La app, solo con su «adelante».

**25/12/2026, 13:16:** Tony: «ya he hecho la copia y ha llegado al correo». Pide para puntos «la señal de estrechamiento P17 y las s50c, s52a y s50d» y verlas en un desplegable «en vez de buscar en» el texto. Hecho en la página (`gh-pages`), con los dibujos del anexo del Real Decreto 465/2025. Probado en ordenador. Tony permitió consultar BOE, DGT y Wikimedia desde el entorno.

**25/12/2026, 16:40:** Tony pide la lista de tipos sin señal: «te digo con que señal las asociamos y a partir de ahora las vamos añadiendo en proximas actualizaciones junto con las nuevas que vaya necesitando».

**25/12/2026, 17:37:** Tony, sobre las señales: «sí, que la v12 lleve también todos los dibujos. Pero antes decidiremos todas». Rampa y paso de peatones, aceptadas («Acepto 1, y 2»): P-16b y P-16a; S-13 y P-20a. Cruce: P-1, P-1a, P-1b, P-1c, P-1d y P-2. Aceleración, deceleración y semáforo: 3 dibujos inventados por Tony, «que puedes adaptar en tamaño a las otras».

**25/12/2026, 17:39:** publicadas en la página las señales de cruce, rampa y bajada, peatones, semáforo y carriles. Probado en ordenador; falta el móvil.

**25/12/2026, 21:05:** Tony enseña 2 capturas de la página: «en principio ya tengo todo mas o menos definido». Sobre Exámenes: «no puedo seleccionar los limites para estirarlo o anotarlo». Hecho: la línea de puntos se toca y se estira; el terreno sigue siendo el de las subzonas. Probado en ordenador. Al probar sale que la numeración falla con las zonas a las que Tony ha cambiado el nombre; sin tocar.

**25/12/2026, 21:14:** Tony: «El terreno entre subzonas, pero dentro de los limites de la zona, contará como zona. Todavia no tengo claro como lo voy a hacer lo de la niebla, pero por eso quiero que las suzonas no coincidan con limites de la zona salvo que ese límite coincida con otra zona». «Me vale urretxu como la última zona».

**25/12/2026, 22:15:** Tony: «adelante con los 2 cambios en la página de zonas». «Aún me faltan check points por el resto de las zonas. Asi que seguro que surgen mas temas». Hechos: el terreno entre subzonas cuenta como Exámenes, y la numeración reconoce los nombres cambiados. Probado en ordenador con zonas inventadas.

**25/12/2026, 23:17:** Tony define Área AUTO y niveles 1 a 3 (sustituyen al orden anterior). Creó «AREA AUTO» como zona, chocaba con Exámenes y la borró: «Ya he borrado». «Cumplir nivel 1 despeja la zona. Cumplir nivel 2 despeja las zonas 2 y la 1 si no se hubiera realizado. Las subzonas y el resto de Exámenes sin recorrer, siguen muy densos ya que el nivel 3 es para valorar el pronostico del que hemos hablado de numero de horas pronosticado, pero no se dan por realizados las clases de esas subzonas». Nivel 4, sin decidir. Sigue: «la zona examen sigue igual».

**25/12/2026, 23:22:** Tony: «adelante con los puntos en la línea y el Área AUTO. Quitamos eso de que en fase de examen se despeja todo el mapa». Puntos en la línea y Área AUTO, hechos en la página y probados en ordenador. Lo de la fase de examen va en la app: apuntado para la próxima versión.

**25/12/2026, 23:37:** Tony confirma en el móvil «las 3»: línea de Exámenes ajustada, Área AUTO creada y archivo de la página guardado y recibido en el correo.

**25/12/2026, 23:50:** Tony: «No me has incluido los WPC Watpoint. Y me gustsria que los checkpoint tuvieran forma heptagono mismo color que ahora y un símbolo de check en medio salvo que coincida con una de las señales y los WPC heptagono color amarillo y una símbolo de W negra en medio tapando la señal o el checkpoint si lo hubiera hasta que se de por cumplimentado el nivel 3». Hecho en la página; probado en ordenador. En la app, con la próxima versión (sin «adelante»).

**26/12/2026, 10:14:** Tony: «Está funcionando bastante bien todo». Para anotar, «no para cambiarlo de momento»: al pasar por encima mueve zonas sin querer; idea de una casilla que las deje fijadas. Y pide valorar, sin hacer nada, que la app lleve a la página para las modificaciones y que lo grabado quede en la app.

**26/12/2026, 10:25:** Tony: «solamente implementaremos la parte de fijar las zonas, y eso lo podemos hacer ya». Hecho en la página, probado en ordenador. Modificar desde la app, «anotado como pendiente», con la idea de «Toca y habla» en esa pantalla. CheckPoints de las zonas que no son de examen: «solo van a tener 4, 6 o 10». Idea de niveles desde el 4, «solamente anotarlo»; la va a hablar en el chat.

**27/12/2026, 00:12:** Tony: «Creo que he acabado con las zonas y los puntos de todas las zonas». Para contarlos antes de numerar: «Más facil sería si me hace un report en pantalla. O pasarle la copia a chat». Ve una «Subzona 36» que no le suena: grande, ocupa casi todo Exámenes. Propuesto, sin «adelante»: informe en pantalla y esconder «+ Subzona» con Exámenes fijada.

**27/12/2026, 00:15:** Tony: «adelante con el informe y esconde esos botones. No quiero borrar subzona 36 sin tenerlo claro». Hecho en la página y probado en ordenador.

**27/12/2026, 00:25:** Tony enseña el informe en el móvil: 218 puntos, 200 CheckPoints, 9 WPC, 0 puntos de referencia, 0 fuera de zona, con «Bossa». Ermua-Eibar 9, Glorietas 6, Markina 4, Mendaro-Deba 4, Urretxu 4. «El informe es en pantalla asi que no te lo puedo pasar». Propuesto «Copiar informe», sin «adelante».

**27/12/2026, 08:48:** Tony: «He borrado sub36. Correcto quitar ese pico del límite de exámenes. Tienes que hacer que el boton de + otra zona sirva para cuando haga subzonas. Tan sencillo como que si la zona cae dentro de una zona o tiene un % muy alto dentro de una zona, se convierte en subzona. Y los checkpoint no importa cuantos tenga cada zona o subzona, pero mínimo tiene que tener 1. Lo de los puntos de referencia no hay ninguno asi que los quitamos de poder hacerlos. Y hacemos lo de copiar informe detallado para que lo estudie en chat». Hecho en la página; probado en ordenador. El umbral del 75 %, puesto por Claude. Quitar «Toca y habla» de puntos de referencia va en la app: para la próxima versión.

**27/12/2026, 08:54:** Tony: «He quitado el pico del límite de exámenes. Pero vamos a dejar en el app los puntos de referencia. Por eso no habia ninguno». Se retira de lo pendiente quitarlos.

**27/12/2026, 08:55:** quitar un punto de la línea, probado en el móvil (pico de Exámenes). Tony pide el resumen para el chat.

**27/12/2026, 09:21:** Desde AUT0008-B, Tony: «ADELANTE: SOLO LA PÁGINA DE ZONAS». Nombres «Zona número» con sus 6 reglas, copia antes y comprobar cifras; sin tocar posición, tipo, sentido ni CheckPoint/WPC, ni AUTO. Para la app, sin adelante: «Niveles 1, 2 y 3 equivalen a dar por dominadas las zonas 1, 2 y 3» y «Estacionamientos: se hacen en cualquier sitio. En el mapa de cada alumno queda marcado dónde se hicieron y la suma de todas sus clases». Hecho en la página y probado en ordenador; lo aplica Tony con el botón.

**27/12/2026, 09:27:** Tony: «sí, quita el botón de numerar». Quitado en la página; probado en ordenador.

**27/12/2026, 09:33:** Tony envía captura del móvil: «Nombres puestos», 218 puntos, 200 CheckPoints y 9 WPC antes y ahora; copia descargada; 44 zonas.

**27/12/2026, 09:36:** Tony: «ya he guardado el archivo y han llegado los dos al correo».

**27/12/2026, 09:37:** Tony: «Creo que con esto he acabado el mapa de zonas y puntos».

**27/12/2026, 09:40:** Tony: «Señales de momento no pongo mas. Este formato esta bien para hacer el trabajo en bruto. Pero el app debería de poder hacer lo mismo y asi a partir de que use el app poder trabajar con ella las zonas y los puntos y si es mucho trabajo (como por ejemplo revisar una zona con muchos cambios) tener la opción de volver a este formato web».

**27/12/2026, 09:43:** Tony: «No he terminado con el tema de niveles y dominio. Si lo ves bien, hacemos la v12 con lo que ya tenemos o le preguntamos a chat que tenemos claro de niveles y dominio y lo incluimos». Claude propone v12 sin niveles; falta el «adelante».

**27/12/2026, 09:46:** Tony: «Adelante v12. Pero antes pidamos a chat que me diga por donde estamos con el tema de niebla y niveles y que nos falta por aclarar». v12 sin niveles: lo aprobado y el mapa editable dentro de la app, aceptando que baje el porcentaje de Exámenes.

**27/12/2026, 09:54:** v12 fabricada (v12-12) y publicada. Probada en ordenador con datos inventados; misma firma que la v11-11. Falta instalarla.

**27/12/2026, 10:12:** Tony: «No voy a instalar la V12 de momento (…) instalaré directamente la V13 si no me dices que hay ningún problema». «Para instalar la versión ya con todos los niveles y con todo, o por lo menos con todo lo que tengamos hasta ese momento, porque todo es susceptible de luego modificarse». Sin problema técnico: la v13 se instala encima de la v11.

**27/12/2026, 11:14:** «Despeje del mapa (decidido por Tony, 27/12/2026, para la v13)», traído del chat. «Por ahora no construyas nada. Léelo, compáralo con lo que tienes y, si algo choca o falta, pregúntame. En principio vale lo de este texto». Niveles: desaparecen; la 3 da la 2 y la 1, la 2 da la 1. Zona cumplida (menos Exámenes): solo al pasar por todos sus CheckPoints, sin validar Tony; la 3, además los 9 WPC; a medias, sin hacer. Sentido: solo en Puerto Viejo (1 y 3 uno, 2 y 4 el otro; un sentido, nubes blancas; los 2, despejada). Nubes: fuera del Área despejado; zonas sin hacer, muy densa y un rayo; corona muy densa, media (zonas 1-3), ligera (otras 3), despejada (apto). Carretera recorrida como estaba. Clic de nubes por alumno. Pendiente: Exámenes. Sobre las nubes blancas, Tony: «cuando ya la tormenta ha pasado, quedan unos restos de nubes (…) de distintos colores, blancos, grisáceos, no cubren toda la zona, sino que aparecen ahí con más o menos densidad, medio tapando las zonas (…) se ven cosas, reflejos, y se ve parte del mapa que hay por debajo».

**27/12/2026, 15:06:** «Respuestas de Tony (27/12/2026). Sustituyen al texto anterior donde choquen. No construyas nada todavía». CheckPoint a 10 m (antes 30); «Sugerencia: medir hasta la línea de la ruta». 1: carretera limpia. 2: aptos sin nubes (solo ellos); en curso, Tony marca a mano zonas y subzonas de Exámenes. 3: Exámenes provisional, nube densa y rayo. 4: reglas antiguas anuladas, «se verá con las habilidades». 5: corona ligera con las zonas 1-3, Puerto Viejo sentido Azkoitia, 10 subzonas habilitadas (condición por definir) y clases de batería, línea y diagonal; «La clase de batería habilita también la jaula». 6: Puerto Viejo 1 y 3 sentido Azkoitia, 2 y 4 sentido Elgoibar.

**27/12/2026, 16:36:** «Segunda parte, de Tony (27/12/2026). No construyas nada todavía»: alumno patrón (nombre decidido), tiempos, subzona Elgoibar dentro de Eibar-Azkarate («confirma dónde te consta»). Sobre aptos: «Es así». «Los alumnos en curso habilitar a mano las zonas. No son muchos y la mitad aun no estan en examen». «Batería y jaula es la misma clase de enseñanza. Si hago batería estoy hacienfo jaula a la vez».

**27/12/2026, 16:46:** Tony confirma las 4: el tiempo de una subzona cuenta solo en ella («1, si»); lo habilitado a mano, fuera del promedio («eso es»); las clases de examen, también («eso es»); a mano marcará Puerto Viejo sentido Azkoitia y las clases de batería, línea y diagonal («4, si»).

**27/12/2026, 16:56:** Tony: «sí, prepara las muestras de nubes, pero tenemos tiempo para decidir como habilitar las subzonas porque tengo unos dias antes de retomar las clases. Con menos de 3 alumnos, el promedio sale tal cual, sin el aviso». Pide que se le diga la regla provisional de Exámenes. Muestras publicadas en `nubes.html`.

**27/12/2026, 17:10:** Tony, con captura de «Todo junto»: «no veo o distingo ninguna zona de blancas para hacer la corona. No veo el contraste entre las 3». Cambiado en las muestras: blancas en jirones con sombra, media más gris, vista «Comparar» y corona a elegir en «Escena». La elección sigue sin hacer.

**27/12/2026, 19:52:** Tony elige las nubes: muy densa A, media B, blancas C («Me gusta esa»).

**27/12/2026, 19:56:** Tony: «la subzona habilitada se despeja entera, y 1 rayo mas pequeño sobre las subzonas. No pongas rayos tan grandes. Que sean proporcionados a las zonas que tienen que cubrir, pero no tan grandes». Claude entiende 1 rayo en cada subzona sin habilitar y lo pone en la muestra.

**27/12/2026, 19:59:** Tony: «escena vista, así me gusta el rayo».

**27/12/2026, 20:24:** Tony, sobre el alumno patrón: «me parecen bien las dos. Va con el resto de los alumnos. Los alumnos de prueba no cuentan ni tiempos ni recorridos ni habilidades, ni nada. Y los alumnos que están en curso contarán solo los nuevos recorridos y clases de a partir de ahora, nada de lo anterior».

**27/12/2026, 20:27:** Tony: «Tenemos 3 alumnos de prueba que se borran cuando le de al boton de borrarlos. No voy a crear mas». No hace falta la casilla «Alumno de prueba». Sin contestar: las «horas hasta habilitar» de los alumnos en curso.

**27/12/2026, 20:28:** Tony: «sí, me vale»: las «horas hasta habilitar» salen solo de los alumnos que empiecen desde cero.

**27/12/2026, 20:37:** Tony: «Anotalo todo pendiente de implementar en la v13. Voy a resolver primero lo de habilitar las zonas y para eso tengo que completar ejercicios». Lista reunida en CLAUDE.md. Sin «adelante».

**27/12/2026, 20:47:** Tony: «Valen todos los WPC de la zona de Exámenes, sean los que sean (puede que hoy coincida con 9). Para cumplir la zona 3 hay que pasar por sus CheckPoints y por esos WPC. Al cumplir la zona 3 se destapa la parte de los WPC, porque debajo hay CheckPoints y ejercicios». Pide la lista de lo que incluye la v12 y si las nubes A, B y C son muy densa, media y ligera.

**27/12/2026, 21:41:** Tony: «Apunta para la v13 que donde decimos niebla ahora son nubes de tormenta».

**27/12/2026, 21:56:** Desde AUT0008-C: «Quiero balorar que todos los ejercicios se evalúen igual que los estacionamientos» (6 preguntas; solo responder). «Para anotar, sin construir: «Nube de distancia» pasa a «Distancia frontal»».

**27/12/2026, 23:23:** «AUT0008-C, 27/12. Decisiones de habilidades para la v13. No construyas nada: dime pegas, dudas y lo que choque con lo que ya hay»: subzonas de Exámenes (70 % de CheckPoints, ejercicios enseñados y repetidos otro día, ninguno en mal); resto de Exámenes (media 40/40; blanca 80/60 o menos de 5 días hábiles; despejada 90/80 y preguntas enseñadas); MAL nubla 3 subzonas; enseñanza y bien o mal, porcentaje desde 3 repeticiones, «Dominado»; anotar en clase al entrar en la subzona; «Ser apto no despeja el mapa». Sin decidir: lista de ejercicios, alumnos en curso sin historial, 50 o 70 % tras un mal.

**27/12/2026, 23:44:** AUT0008-C responde las 14 y añade 2 («Siguen sin construir nada»): aptos; a mano los alumnos en curso; primer estacionamiento = enseñanza; 6 días hábiles de lunes a viernes; al cambiar de fase solo el %; menos de 3 repeticiones no cumple blanca ni despejada; Dominado 100 %; % sobre toda la zona de Exámenes; MAL solo 3 subzonas y la corona puede volver atrás; señal roja en los puntos; con 3 CheckPoints o menos, todos; botones hasta entrar en otra; simulacro después; tras mal, blanca con 50 %; botón «Otro» aprobado. Pendiente: lista única de ejercicios.

**27/12/2026, 23:47:** AUT0008-C responde A, B y C: en fase examen se usa el % de la fase anterior hasta que haya intento; las 2 al azar, entre las despejadas; no se despeja mientras el último intento siga en mal. «DÍAS. Confirmado: 6 días hábiles o menos».

**27/12/2026, 23:47:** Tony: «Vale, aplica la misma regla en cualquier cambio de fase».

**28/12/2026, 00:38:** AUT0008-D (28/12): imagen con 6 viñetas, una por ejercicio (batería, línea, diagonal, parada, observación de señales y líneas, distancias laterales); «guárdalo para la v13». Guardada en `diseno/ejercicios-v13/`. Probadas a tamaño de icono; Claude propone versión simplificada.

**28/12/2026, 00:41:** Tony: «Me quedo con la simplificada. Y vamos a hacer la v13», con el encargo de AUT0008-D (guardado entero en `diseno/encargo-v13.md`). Pide lista, dudas de una en una y esperar su «adelante».

**28/12/2026, 00:42:** duda 1 (aptos): Tony: «Solo los de hoy». Sin nubes ni corona solo quien ya es apto hoy.

**28/12/2026, 00:42:** duda 2 (jaula): Tony: «Como estacionamiento, con cronómetro y fallos».

**28/12/2026, 00:43:** duda 3 (botones Glorieta e Intersección): Tony: «Déjalos como están, no quites nada que funcione y añade bien y mal».

**28/12/2026, 00:44:** duda 4 (Intersección): Tony: «Cuenta para uno» (al marcar BIEN o MAL se elige stop izquierda, derecha, doble o ceda).

**28/12/2026, 00:45:** duda 5 (ejercicios de los alumnos en curso): Tony: «Marcarlos a mano».

**28/12/2026, 00:47:** Tony: «adelante con la v13».

**28/12/2026, 00:57:** v13 fabricada (v13-13) y publicada; página con los tipos «observación» y «distancias». Probada en ordenador con datos inventados; misma firma que la v11-11. Falta instalarla.

**28/12/2026, 07:21:** Tony cierra AUT0008-CODE: «Voy a pasarme a otro chat ya otro code AUT0009-[A, CODE] donde seguiremos tras instalar la v13 y hacer pruebas con el fin de preparar la v14».

**28/12/2026, 07:24:** Tony abre AUT0009-CODE: «Voy a instalarla y a probarla con los 3 alumnos de prueba. El fin de esta sesión es preparar la v14». Normas: «Nunca reinstalar una anterior. Cualquier arreglo sale como v14, instalado encima y con copia antes», «No quites nada que funcione». Autoriza subir las notas a main y la página de zonas a gh-pages. Claude comprueba lo publicado: v13-13 lleva la misma firma que v11-11 y dentro va la misma app que hay en main; la página de zonas de la app y la de la web son iguales.

**28/12/2026, 07:33:** Tony: «adelante con las 4 señales en la página» (batería, línea, diagonal y parada en doble fila). Publicadas; sin versión nueva.

**28/12/2026, 08:45:** Tony, v14: «vamos a empezar a hacer la V14 y valorar a ver qué cosas hay que meter», «hacer la página de informes o la pantalla de informes y todo aquello que vayamos viendo que tenemos pendiente». Informes: horas a la oficina y ficha DGT («Esos dos son los obligatorios»), medias de alumnos, medias suyas del año (en la pantalla de Hoy) y propuestos a examen con reservas. Se pasa a chat para debatir. Sin «adelante» para construir.

**28/12/2026, 17:24:** De AUT0009-A, «Informe de horas para la oficina, próxima versión. Antes de construir, di qué no está claro o qué choca con la app». Guardado en `diseno/informe-horas.md`. Claude contesta con dudas. Sin «adelante».

**28/12/2026, 17:44:** Tony contesta las dudas del informe de horas (literal resumido en `diseno/informe-horas.md`). Sin «adelante».

**28/12/2026, 17:46:** Tony cierra las dudas del informe de horas: «1, no. 2.vale. 3.si. 4 .si. 5. Si. Resto ok». Sin «adelante».

**28/12/2026, 21:58:** Tony pasa lo decidido en el chat sobre la ficha DGT y las primeras clases (guardado en `diseno/ficha-dgt.md`). Ejercicios, en estudio (26). Sin «adelante».

**28/12/2026, 22:11:** Tony dicta las aclaraciones sobre las primeras clases y la ficha DGT (en `diseno/ficha-dgt.md`). Sin «adelante».

**28/12/2026, 22:14:** Ficha DGT: Tony elige la opción a. «Vamos a intentar ser lo más coherentes posibles, pero tampoco vamos a ser excesivamente rigurosos».

**29/12/2026, 01:10:** Tony pasa lo decidido sobre clases, botones, ficha y ejercicios con puntos (literal en `diseno/clases.md`): «No cambies nada todavía. Dime qué has entendido y qué dudas tienes».

**29/12/2026, 07:38:** Tony pide marcar en la página las entradas de sus recorridos: «De momento es solo para la página web. En la app no cambies nada todavía». Hecho y publicado.

**29/12/2026, 08:44:** Tony, sobre las entradas de recorridos: «Si deben pasar al app cuando la recarguemos». Para la próxima versión; la app, sin tocar.

**29/12/2026, 08:54:** Tony: «Anota para el siguiente cambio que las chinchetas tambien tienen que menguar con el zoom como hacemos con los puntos».

**29/12/2026, 09:09:** Tony, sobre las chinchetas: «Que hagan lo mismo que los puntos». Pasa el listado de sus 13 entradas (en `diseno/entradas.md`).

**29/12/2026, 09:14:** Tony confirma 56 y 23: «Caballito y urrestilla son subzonas. No son entradas». Avisa de una modificación.

**29/12/2026, 09:53:** Tony pasa respuestas y cambios sobre recorridos, validación, celda Ejercicio y clases (literal al final de `diseno/clases.md`). «No cambies nada de la app todavía».

**29/12/2026, 10:58:** Tony contesta las 8 dudas de recorridos y clases, y añade una 9.ª (literal al final de `diseno/clases.md`). Sin «adelante» para la app.

**29/12/2026, 10:59:** Tony: «Vale, los recorridos fijos mandan siempre».

**29/12/2026, 11:07:** Tony: «adelante con la v14» (informe de horas, ficha DGT, plan de clases con recorridos, validación y celda «Ejercicio», entradas en la app y chinchetas con zoom). «El informe de horas tiene que estar en mi móvil antes del 4/01/2027». «Lo que no esté definido… pregúntame antes». Después, AUT0010; lo nuevo, a la v15.

**29/12/2026, 11:11:** v14 empezada en la rama (informe de horas, entradas en la app, chinchetas). Sin fabricar. Claude pregunta lo no definido.

**29/12/2026, 11:24:** Tony contesta las 7 preguntas («La v14 la hacemos hoy») y pasa la foto del modelo en blanco (no se guarda: lleva nombre, DNI y sello). v14 construida y probada en ordenador con datos inventados.

**29/12/2026, 12:45:** Abierta AUT0010-CODE. Tony: «v14 fabricada (v14-14). Voy a instalarla y probarla. Lo que salga va a la v15». «Ni versión nueva ni cambios en la app sin mi «adelante»». «Lo que no esté definido, pregúntame: no te lo inventes». «No quites nada que funcione». «Autorizo subir las notas a main y la página de zonas a gh-pages». Lo que se piense o valore, en AUT0010-A. Claude comprueba los archivos publicados v11, v13 y v14: misma firma; la v14 lleva lo mismo que `main`. Corregido en las notas: para traer el mapa a la v14 hace falta un «Guardar archivo» nuevo, porque las entradas se marcaron el 29/12, después del archivo del 27/12.

**29/12/2026, 16:09:** Tony: «Ya esta todo» y «Que de momento no sigo probando nada». Pruebas de la v14 en pausa hasta que él diga. Sin confirmar si la v14 está instalada ni si hizo la modificación de las entradas.

**29/12/2026, 18:51:** Tony: «Quiero acabar el app en bruto y luego pulir sobre la marcha». Echa en falta el tiempo (MET Norway) en la lista de lo que queda. Claude repasa entero este historial y el programa y le da la lista de partes sin construir. Sin «adelante».

**29/12/2026, 19:11:** Tony reparte lo que falta. «De grueso me faltaría definir el simulacro de examen». Clases específicas «no sobra»: «un boton optativo donde no sigo ningun recorrido predefinido en rl que trabaje cualquier ejercicio sin tener nada previsto de antemano»; «puede acompañar a los de clase como una opcion mas»; en la ficha DGT, «3 ejercicios aleatorios de los que haya hecho durante la clase»; «Podria ser clase no reglada». «El tiempo lo aparco porque no me urge». Agenda, «para mas adelante», con las clases empezadas y la app probada; «Si me sobra tiempo la hago antes». Informes: tratarlos en el chat; «hay sue hacer los contadores de los puntos». Quiere la v15 hoy mismo «con todo eso». Pasa a AUT0010-A el simulacro y los informes. Sin «adelante» todavía.

**29/12/2026, 19:12:** Tony: «Sí a las 3, llámala clase no reglada». Nombre «Clase no reglada»; no gasta turno del plan; con menos de 3 ejercicios, en la ficha van solo los hechos. Se lleva el simulacro, los contadores y los informes a AUT0010-A: «Paso eso a chat y vuelvo tras la discusión».

**30/12/2026, 08:54:** Tony trae de AUT0010-A «AUTO v15 — Lo que hay que hacer» (guardado entero en `diseno/encargo-v15.md`) y pregunta «Dudas?». Sin «adelante». Claude contrasta con la app: los puntos de los recorridos están guardados enteros, así que las pasadas antiguas se pueden contar. Plazos entre convocatorias comprobados en el Reglamento General de Conductores (BOE-A-2009-9481): 10 días entre la 2.ª y la 3.ª y 15 entre las siguientes, desde la prueba no superada. Faltan el Excel y el documento de criterios de la DGT.

**30/12/2026, 11:05:** Tony contesta las 18 dudas de la v15 y añade la prueba con su coche particular (literal en `diseno/encargo-v15.md`). Adjunta el PDF de criterios de la DGT (diciembre 2026) y el Excel provisional del 17/12 (no van al repositorio). Sin «adelante».

**30/12/2026, 11:12:** **«Adelante» a la v15.** Tony: «De momento usa esa tabla y ya la revisaremos en v16. Quiero hacer ya la v15 para salir con mi coche. Lo wue no sa haga bien o quede pendiente lo revisamos en v16». La tabla `diseno/faltas-v15.md` vale de momento. Claude empieza a construir.

**30/12/2026, 11:23:** v15 construida: simulacro, clase no reglada, contadores de pasadas, 6 alumnos patrón, medias, propuestos a examen, horas/bolsa/taller, mantenimiento, datos de alumnos y exclusión de los alumnos de prueba. Probada en ordenador con datos inventados y leyendo el Excel provisional (74 aprobados; 72 aptos de 161 presentados); paso copia, vaciado y restauración. En el Excel, 1 examen figura con año 2027 (27-04-2027), sin tocar. Se sube a `main` para fabricar.

**30/12/2026, 11:33:** Tony manda 2 capturas (11:31 y 11:32), sin texto: el editor del mapa dentro de la app (pestaña Archivo, con «Traer de la web») y la página de zonas en la pestaña Archivo. Se deduce que ya tiene instalada una versión con editor (v12 o posterior); sin confirmar que sea la v15.

**30/12/2026, 14:15:** Tony: «Vamos a ir haciendo mejoras en las visualizaciones. Nos pasamos a sesion chat y code AUT0011». Se cierra AUT0010-CODE. Sin confirmar que la v15 esté instalada y probada, ni el mapa con las entradas traído.

**30/12/2026, 14:36:** Abierta AUT0011-CODE. Tony: «Objetivo de la sesión: mejoras en las visualizaciones. Te las iré diciendo». Mismas normas que en AUT0010. «Autorizo subir las notas a main y la página de zonas a gh-pages». Sin «adelante» para tocar la app.

**30/12/2026, 14:48:** Tony manda 2 capturas de la v15 (13:54 y 13:55; alumno de prueba): confirma que está instalada. «Vamos a ir limpiando pantallas. La idea sera hacer un app mucho mas agil y práctica sin quitar datos». Ejercicios: «dejar bien y mal. Y si le doy a msl entonces se abren opciones de porque esta mal»; mientras no haya listas, «una opcion de dictar y/o escribir. Yo lo escribo y luego hacemos una recopilación de todos los motivos cuando tengamos suficientes». Glorieta e Intersección: «es como redundante»; «podria ser un desplegable con preguntas, Simulacro y los ejercicios», y en ejercicios «quizas» botones por grupos. «Toca y habla»: «no le estoy viendo una utilidad práctica»; se valora en el chat «antes de que tu hagas nada». «De momento anota las mejoras para v16 y las hacemos todas juntas en cuanto vayamos teniendo volumen». Apuntado en `diseno/encargo-v16.md`, con 3 preguntas de Claude. Sin «adelante».

**30/12/2026, 14:50:** Tony, sobre las propuestas y preguntas de la v16: «Anotalo, pero vamos viendo. No lo tengo claro. Y los motivos tampoco el cuando ponerlo». Se lleva a AUT0011-A 3 temas: MAL, bloques de ejercicios y «Toca y habla». Sin decidir.

**30/12/2026, 16:29:** Tony, con captura de Alumnos en la v15 (16:28): «No veo a los alumnos Z patrón». Claude lo comprueba en el programa: se hicieron como pantalla aparte (botón «Alumnos patrón»), no como fichas en la lista. Apuntado para la v16 en `diseno/encargo-v16.md`; dónde salen, sin confirmar.

**30/12/2026, 16:39:** Tony, con captura de «Alumnos patrón» (16:30: sin Excel, 97 alumnos sin tipo, 76 con horas hasta apto, mediana 33,5 h): «Porque necesito el excel?». Comprobado: ahí no hace falta. Para la v16, propuesto quitar ese aviso y dejar el Excel solo en «Medias». Sin aprobar.

**30/12/2026, 16:44:** Tony, sobre el Excel: «Anótalo para v16 y seguimos con otra cosa. Asi me da tiempo a revisar rl Excel y dejarlo preparado para el día 4». «Hoy recojo el coche del taller y ya apunto los km bien y todo lo que necesito de las revisiones anteriores». Pide qué preguntar en el taller: Claude le da la lista según la pantalla de Mantenimiento.

**30/12/2026, 17:05:** Tony: «Se entiende que la edad es la de cuando inicia las clases. No voy a preguntar fecha de nacimiento» y «no me inquieta si es algo mayor o menor». «Pero para las fichas nuevas, le preguntaré la fecha de nacimiento rn la primera clase». El campo de fecha, abierto para los que están en curso, «con un aviso de cuando inicie la siguiente clase con ellos para que se lo pregunte». Apuntado para la v16.

**30/12/2026, 17:16:** Tony: «Sí a las dos, anótalo para v16» (edad calculada con la fecha y aviso en cada clase hasta rellenarla). «Y veo m7chos géneros equivocados. Maddi es mujer. Aqui tenemos nombres arabes y en euskera, que te confunden. Dejalo abierto en fichas nuevas para que yo lo pueda corregir en cado de error». Apuntado para la v16.

**30/12/2026, 17:18:** Tony, sobre el género: «Sí a las tres, anótalo para v16, pero ten en cuenta que hay nombres unisex». Los unisex, en blanco.

**30/12/2026, 17:23:** Tony manda captura de «Datos de los alumnos» (17:23), sin texto: tipo, género y edad ya puestos en los que se ven; en curso, falta el teórico. Tiene abierta la pregunta «Terminado / Dejarlo como está». Claude recomienda «Dejarlo como está» si faltan teóricos, y hacer copia.

**30/12/2026, 18:02:** Tony, con 2 capturas (17:31, alumnos patrón ya con datos; 17:39, ruta de la clase con alumno de prueba): «Sí a las dos, anótalo para v16». Los datos que falten, al principio de la clase, «no como aviso sino como pantalla emergente, una por dato»; «yo lo apunto o lo dejo para otro momento». «Yo ya le he dado terminado a esa pantalla». El estacionamiento de la prueba «no sale en su mapa»: debe salir y, al tocarlo, bien o mal, «la media o mediana que corresponda», la desviación con el patrón y el tiempo. En su mapa del día, puntos y ejercicios, las veces y «un boton desplegsble con la informacion del dia bien ordenada», sin medias. Comprobado: se guarda con su sitio pero no se dibuja, y el mapa del día no existe. Apuntado para la v16.

**30/12/2026, 20:49:** Tony corrige a Claude: su mapa del día sí existe, es el de Hoy («En hoy hay un mapa que es la ruta que yo he hecho durante todo el día»). Lo quiere con un color por clase, hasta 10, «los que más contraste tienen entre sí deberían de ser los 5 primeros». A los que están en curso, «sí le preguntamos la fecha de nacimiento»; una vez puesta, no se repite. En ficha nueva: nombre, 2 apellidos, «la población donde le recojo», DNI, disponibilidad horaria y teléfono; «La dirección exacta no me hace falta preguntársela». Hará una ficha ficticia para ver si falta algo. Traía otro tema y no lo recuerda. Apuntado para la v16.

**30/12/2026, 20:56:** Tony, sobre el DNI y la copia cifrada: «Mete las dos en la v16, la población es donde le recojo».

**30/12/2026, 23:40:** Tony pide una «Web para apuntar las preguntas de examen», «Es solo para hacer el listado; no cambia la app AUTO»: 7 grupos (Luces, Limpias, A/C, Motor, Cuadro, Documentación y Varios), con las 19 preguntas de la app cargadas (misma lista que la del acta). Hecha y publicada en `gh-pages` (`preguntas.html`), probada solo en ordenador. Sin responder: si el DNI se imprime en la ficha DGT («Luego volvemos sobre eso»).

**30/12/2026, 23:46:** Tony: «cuando de inicio de jornada, me salte una pantalla para introducir los km ddl coche partiendo de los últimos que se tenga apuntados. Y cuando de final de jornada me salte la misma osntalla para ajustar lo que dice el app»; «que la diferencia repercuta proporcionalmente entre los recorridos realizados con los alumnos». Comprobado: las pantallas existen; al terminar no propone la cifra de la app y el reparto nunca se construyó. Apuntado para la v16.

**30/12/2026, 23:49:** Tony, sobre la diferencia de km: «Sí, cada recorrido su parte, anótalo para v16». Se reparte entre clases, exámenes y trayectos, en proporción a sus km.

**30/12/2026, 23:53:** La web de preguntas da error 404 en el móvil de Tony (23:51): GitHub la tiene en cola. Tony: «Habrá que pasar el app a privado?». Claude: no tiene que ver con el error; lo recomienda por la clave de firma, con las webs en otro repositorio público. Sin decidir.

**30/12/2026, 23:54:** Tony, sobre pasar el repositorio a privado antes de la v16: «No». Sigue público.

**31/12/2026, 07:00:** La web de preguntas, publicada por GitHub a las 00:42 (31/12), tras más de 1 hora en su cola. Sin probar aún en el móvil de Tony.

**31/12/2026, 08:21:** La web de preguntas abre y guarda en el móvil de Tony (captura de las 8:18: ya no queda nada en «Sin grupo» y hay preguntas suyas en Luces). El dictado, sin confirmar. Falta que traiga el listado.

**31/12/2026, 08:50:** Tony: «No veo el total de preguntas que llevo y me gustaria ver una pantalla con el desglose por grupos», y trae «AUTO · Prioridad de cada pregunta» (puntos, grupos y apuntar lo que cae en examen; literal resumido en `diseno/encargo-v16.md`, punto 15). Hecho en la web, probado solo en ordenador, con lo escrito antes conservado. Puesto por Claude: el +1 es solo para la pregunta que cae; se cuenta 1 por cada vez que se guarda un examen.

**31/12/2026, 09:25:** Tony: «Sí, va por alumno, anótalo para v16. Lo de muy fallada lo vemos luego. Ya tengo la lista pero voy a chat a analizarla».

**31/12/2026, 09:54:** Tony trae «AUTO v16 · Preguntas de examen» (cuándo salen, sorteo, gestión y listado) y pide: «Hazme preguntas para aclarar». Guardado literal en `diseno/preguntas-v16.md`, con las 7 preguntas de Claude.

**31/12/2026, 09:58:** Tony contesta las dudas de las preguntas de examen: «Sí a todas, menos la 4, en los exámenes ninguna pero en los simulacros al iniciar el cronometro de simulacro sale una pregunta, y la de la web se puede eliminar para no dejar basura en git anótalo para v16». La web no se borra todavía.

**31/12/2026, 10:06:** Tony, «AUTO v16 · Resto de lo decidido»: «Quitar la pantalla de un solo uso para tipo, género, edad y convocatorias» y «Cargar el Excel cerrado de fin de año cuando te lo pase. Los nombres no van a GitHub». «Yo sigo en chat para decidir mas cosas para la v16».

**31/12/2026, 15:07:** Tony: «Algo ha fallado. No tengo alumnos. La última copia que tengo es esta. No se a que hora». La app (v15) sale vacía: 0 alumnos, «todavía no has hecho ninguna copia». La copia es del 30/12 a las 11:29; probada en ordenador, se importa entera (100 alumnos, 19 clases, 12.387 puntos de ruta). No lleva tipo, género ni edad (escritos después). Causa sin saber; «Vaciar TODO» no parece, porque conserva la fecha de la última copia. El archivo no va a GitHub.

**31/12/2026, 15:11:** Tony: «La copia es de las 11:29. Pero yo cerre jornada mucho mas tarde». Al cerrar la jornada se abre sola la copia: buscar esa en correo, WhatsApp, Drive y Descargas.

**31/12/2026, 15:15:** Tony, sobre la copia automática al cerrar la jornada: «Sí, apúntala para v16».

**31/12/2026, 15:24:** Copia del 30/12 recuperada en el móvil (captura: 100 alumnos, 24 en curso). Lo de tipo, género y edad hay que rellenarlo otra vez.

**31/12/2026, 15:31:** Tony pregunta por qué no quedó nada al cerrar la jornada y si fueron los alumnos de prueba. Comprobado en ordenador con su copia: jornada con alumno de prueba, clase y batería; al cerrar sale la copia con todo y los datos siguen al reabrir. El menú de compartir del móvil no se puede probar aquí. A las 17:39 del 30/12 los datos seguían en la app: el vaciado fue después y su causa sigue sin saberse.

**31/12/2026, 15:42:** Tony, sobre la app vacía: «no hice nada raro. y me queda mas que memoria suficiente. como no sea que borra memorias or si solo, no lo entiendo». Causa sin saber. Propuesto para la v16: un registro de arranques para verlo la próxima vez.

**31/12/2026, 15:44:** Tony, sobre pedir a Android que conserve los datos, ofrecer recuperar si sale vacía y el registro de arranques: «si, apuntalo todo». A la v16.

**31/12/2026, 15:59:** Tony pasa el Excel corregido («Sustituye al provisional»): «Extrae lo que necesites para la v16 y dime qué has cogido y qué dudas tienes. No construyas todavía la v16. Los nombres de alumnos no van a GitHub». Resumen sin nombres en `diseno/excel-v16.md`.

**31/12/2026, 16:09:** Tony: «Lo de los 76 y 74 no se que pasa. O me he saltado algun examen sin apuntar o tengo aprobados repetidos. Anota para el app los km de cuando empecé en octubre de 24. Las horas al año las he apuntado a mano. Los mantenimientos los estoy tratando en chat».

**31/12/2026, 16:19:** Tony: «el 7 de agosto hubo un examen y como me pillo casi de vacaciones no lo habia aprobado. Aprobaron  de los 3 que presenté. No cambiará mucho las estadísticas. no te preocupes de los nombres distintos que yo ya lo tengo corregiod. el ficticio lo he pasado a prueba. un alumno solo tiene un examen y lo corrijo yo en el excell. no cargues nada de esamen del 19. Por lo demas, te lo dejo todo ahi». Y «MANTENIMIENTO DEL COCHE (para la v16) Apúntalo; no construyas todavía», literal en `diseno/mantenimiento-v16.md`.

**31/12/2026, 16:49:** Tony: «1. Si fueron 2. 2. No añadas 107.000 porque no lo recuerdo. 3.si avisa revisar con la vista, echar un vistazo cada 10.000 km aprox. 4. No se a que te refieres». Y «He detectado un problema. He actualizado lo generos, hago la copia, pero mira las pantallas. Y yo no puedo leer la copia». Comprobada la copia (16:42): 100 alumnos, 19 clases, 12.387 puntos, tipo en 79, edad en 77, género guardado solo en 19.

**31/12/2026, 16:52:** Tony, con captura de «Mantenimiento del coche» de la v15: «Tenemos esta pagina prevista». Es la pantalla donde van las estadísticas del coche.

**31/12/2026, 00:39:** Tony, con el dibujo de rebasar obstáculos: «Añade en la web del mapa dos señales nuevas para poder poner puntos: 1. Rebasar obstáculos. 2. Dirección prohibida (señal de entrada prohibida, R-101). Cada una corresponde a un ejercicio nuevo de la app». Publicadas en `gh-pages`, probadas solo en ordenador.

**01/01/2027, 01:06:** Tony: «V16 · Evaluación de ejercicios (apúntalo; no construyas todavía)». Literal en `diseno/evaluacion-v16.md`, con 5 dudas de Claude.

**01/01/2027, 01:09:** Tony, a las dudas de la evaluación: «1, recuerdame como se despejaban las nubes. 2. Ok 3, si 4, si».

**01/01/2027, 01:12:** Tony: «Duda 5, 4 ejercicios. El resto de acuerdo».

**01/01/2027, 01:14:** Tony: «Fase examen , aviso al principio con los 3 qud peor lleva. No 4. Repasamos los tenemos para v16».

**01/01/2027, 01:26:** Tony: «No hay motivos para el mal. Solo en glorietas. Hay especiales: estacionamientos que sigue tal y como lo tenemos sin entrar en los sorteos del final de ka ckase. Y glorietas si entra en el sorteo, pero se quita su pantalla como ejercicio y pasa a sorteo como los otros. Solo que es el cado de que cuando sale si que hay que poner motivo. Tienes claro como quiero la oantalla del final de la vlase? Toca y habla lo dejamos para v17. En examen los mal pesan el doble que en circulación. En realidad deberían ser 7 fichas z, porque quiero un z que represente a todos los alumnos. Los z son alumnos que se autorellenan solos, por lo que sus campos no se pueden modificar. Y en el mapa aparecerá la mediana estadística de los recorridos con un campo donde yo pueda poner las horas. Esto es, quiero ver el mapa tal como seria con el alumno z en x horas, por ejemplo 10 horas, o 25 horas. El dni si se imprime junto con el resto de los datos del slumno, cuando se tengan. Pantallas emergentes si preguntan genero y tipo. El excel ya lo tengo listo. Y sigo metiendo puntos al mapa».

**01/01/2027, 01:30:** Tony: «Si a las 3 preguntas, pero no suman como alumnos. Esto es, si tengo 100 alumnos, ni los de prueba ni los z pueden considerarse como alumnos. Mañana te paso el Excel nuevo, pero ya esta. Adelante con la v16?». Claude lo toma como pregunta y pide el «adelante» claro.

**01/01/2027, 01:33:** Tony: «Adelante en 2 entregas». v16: proteger y arreglar. v17: el resto. Claude empieza la v16.

**01/01/2027, 01:35:** v16 construida (copia en Documentos/AUTO al guardar y al cerrar la jornada, guarda las 15 últimas; aviso de app vacía con recuperar; registro de arranques; géneros; «Última copia»). Probada en ordenador con la copia del 31/12 y un móvil simulado: 78 géneros rellenados, recuperación tras vaciar. Sin probar en móvil real: escribir en Documentos, si Android acepta conservar los datos y la recuperación.

**01/01/2027, 01:37:** v16-16 fabricada y publicada; firma comprobada, igual que la v15. Pendiente: Tony la instala encima, con copia antes.

**01/01/2027, 01:43:** Tony: «sí, apúntala para v17. Y es suficiente con tener 3 copias de seguridad guardadas? Para que quieto 15? Que vaya borrando las mas antiguas».

**01/01/2027, 01:47:** Tony instala la v16 y manda 2 capturas. A las 1:46 la copia queda enviada y guardada en Documentos/AUTO, con 100 alumnos y 19 clases. Escribir en Documentos, probado en el móvil real.

**01/01/2027, 01:48:** Registro de arranques en el móvil (captura): «01/01/2027 01:40 · 100 alumnos · 19 clases · conservar datos: no». Android no ha aceptado. La protección real es la copia en Documentos, que sí funciona.

**01/01/2027, 01:50:** Tony: «Es 1 de enero. Hoy no se duerme. Vamos a por la v17». Plan en `diseno/plan-v17.md`.

**01/01/2027, 02:13:** v17-17 construida y fabricada (todo el encargo salvo «Toca y habla»); firma comprobada, igual que la v16. Web de preguntas eliminada. Probada en ordenador con la copia del 31/12 y un móvil simulado, incluida la actualización desde la v16. Sin probar en el móvil real.

**01/01/2027, 08:33:** Tony cierra AUT0011: «Vamos a pasar a nueva sesion Aut0012». «un ejercicio dominado debe de entrar en los sorteos. Primero ¿como sabemos que esta dominado? Segundo ¿como repasamos un ejercicio dominado?». Pregunta cómo va la contraseña. «quiero hacer pruebas antes del dia 4», «necesito hacdr mas agil e intuitivo el app y si para el dia 4 no esta acabado tampoco pasa nada porque voy a llevar en paralelo mi sistema antiguo [...] aunque eso signifique que estemos todo el año 2027 haciendo mejoras y versiones».

**01/01/2027, 08:45:** Tony, al abrir AUT0012-A: «Redacta ti el de AUT0012-Code y anota ya que tenemos que mejorar lo del ejercicio dominado. Empezamos por las copias y la clave».

**01/01/2027, 08:46:** Tony abre AUT0012-CODE. Orden: copias y clave («Explícame cómo funcionan hoy y escucha qué quiero cambiar antes de proponer»); «Dominado» («tiene que entrar en el sorteo»); después, app más ágil y «Toca y habla». Autoriza subir las notas a main y la página de zonas a gh-pages. Sin «adelante» para la app. Claude lee en el programa de la v17 (sin probar en móvil): en circulación y examen se guardan 2 copias por clase (al terminar y al marcar los ejercicios), así que las 3 del móvil cubren poco más de 1 clase; la copia enviada lleva la fecha pero no la hora en el nombre; cambiar la contraseña no cambia las copias anteriores, que siguen con la suya.

**01/01/2027, 08:49:** Tony, tras la explicación de las copias y la clave: «Todas estas cuestiones las vamos a tratar en chat». Code no cambia nada de la app y espera lo que se decida allí.

**01/01/2027, 08:58:** Tony trae del chat, sobre valorar pantallas: «Al valorar pantallas de AUTO, actúa como experto en UX/UI: la uso en el coche, así que prima menos toques y lo automático. Sin jerga. Propón solo sobre lo que estemos tratando; decido yo.» Claude propone añadir la excepción de avisar ante riesgo de perder datos o algo que impida seguir. Tony: «Si». Añadido a CLAUDE.md.

**01/01/2027, 09:23:** Tony, desde el chat: «COPIAS (apuntar; no construyas todavía) - Fin de jornada: guardar sola una copia en el móvil y abrir el envío por correo o WhatsApp como ahora. - En el móvil, las 6 últimas (contando las de fin de clase); borrar las más antiguas. - Nombre del archivo, también el enviado, con fecha y hora. - Comprobar que se ha guardado. Si no (también al acabar clase), avisar y decir por qué. - Una app vacía no guarda copia ni borra las anteriores. - Drive: además, copia de fin de jornada en Drive, dejando las 2 últimas jornadas. - Al abrir: si la copia de Drive es más nueva o el móvil está vacío, preguntar si cargarla. Nunca cargarla sola. Sin conexión, la app arranca normal.» y «Al cambiar la contraseña, avisar de que las copias anteriores siguen con la antigua.» Pide contestar sin cambiar nada: Drive, copia automática de la v17 y causas de la app vacía.

**01/01/2027, 09:26:** Contestado, sin cambiar la app. Prueba en ordenador (móvil simulado, alumno inventado): al terminar la clase se escribe la copia en Documentos/AUTO. Leído en el programa: sin comprobación del archivo, aviso sin motivo, fallos anteriores a escribir en silencio; «Vaciar TODO» e importar conservan la fecha de la última copia, así que no explican la app vacía del 31/12. Drive, visto solo por búsqueda (permiso drive.file, cliente Android con nombre de paquete y huella de la firma).

**01/01/2027, 09:32:** Tony: «Apunta lo del registro de arranques para la v18. De momento no guardamos nada en drive. Veo mucho lio y con las copias enviadas por mail debería de ser suficiente». Sin «adelante»: nada construido.

**01/01/2027, 09:34:** Tony: «El otro dia entró una actualizacion de Samsung que me obligó a apagar y encender el móvil». Fecha por confirmar.

**01/01/2027, 09:35:** Captura de Tony: «Última actualización correcta, 29 de diciembre de 2026 a las 21:27», de seguridad (modelo SM-A366B). La app tenía datos después (30/12, 11:29 y 17:39): no explica la app vacía del 31/12.

**01/01/2027, 09:45:** Tony: «Corrige en tus notas «Editar el mapa»: está hecho. Y la v17 ya está instalada». Sin confirmar que los datos sigan intactos.

**01/01/2027, 09:53:** Tony, con 4 capturas de la v17: «Siguen todos los alumnos. Pero no veo las rutas de sus clases. Tengo pocas rutas hechas, pero algunas si». En las capturas: la ruta de una clase de examen y 2 mapas de alumno. Probado en ordenador con datos inventados: la ruta de una clase práctica se pinta en verde. Sin comprobar con sus datos.

**01/01/2027, 09:57:** Tony manda capturas de 2 clases prácticas del 21/12 con su ruta en verde en «Ruta de la clase»: las rutas están guardadas. Claude propone, sin aprobar, pintarlas también en el mapa del alumno.

**01/01/2027, 10:00:** Tony: «Sí, apúntalo para la v18. Y voy a salir a hacer un paseo probando hoy con uno de los de prueba. El prueba C perdimos todos sus datos. Había ido a deba para probar limpiar nubes y todo. Hoy haré pruebas andando de paseo».

**01/01/2027, 11:24:** Tony encarga las pantallas de la v18 (literal en `diseno/encargo-v18.md`): «NO CONSTRUYAS TODAVÍA; primero dime cuánto trabajo es».

**01/01/2027, 11:54:** Tony, con captura de «Línea» en la v17 (alumno de prueba): «El boton de los errores habíamos comentado que no apareciera en esta pantalla sino que al dar mal se abre una pantalla para indicar el motivo». Consta en `diseno/preguntas-v16.md` (31/12); el 1/01 a las 01:26 dijo que los estacionamientos siguen como están, y así se construyó. Para la v18.

**01/01/2027, 13:00:** Tony: «Con ayuda es mal tambien. Es que yo le he ido dando indicaciones y el alumno tiene que aparcar solo. Apunta el calendario para tenerlo ya en el app para consultas [...] De momento podemos hacer un desplegable dentro de agenda». Añade 13/10 Durango, 20/01 Azpeitia, 30/11 Azkoitia, 24/06 Eibar, 27/08 Bilbao, y los posibles traslados de la fiesta de las autoescuelas, para preguntarle cuando se acerque. En `diseno/calendario-2027.md`.

**01/01/2027, 13:02:** Tony: «Me vale boton agenda que lleva a una pantalla donde estara el calendario. No dije quitar agenda sino que no la voy a trabajar de momento, pero el boton lo tenemos previsto».

**01/01/2027, 20:28:** Tony ha ordenado documentos en el PC y tiene el Drive con sitio de sobra (2 capturas: 1,25 GB de 15). Ha probado la app por la mañana, ha cerrado jornada y la copia está en Gmail. Pregunta por dónde vamos. Drive para la app sigue descartado.

**01/01/2027, 20:35:** Tony (dictado): en la prueba a pie la ruta grabó bien y las nubes se limpiaron; de momento, nada más que anotar. Quiere pantallas simplificadas y no estar pendiente del teléfono en clase, salvo al principio, al final y en los estacionamientos. Pide resumen de la v18 entera y la recomendación de Claude para hacerla en 2, para pasarlo al chat. El día 4 empieza a probar en serio. La causa de la app vacía sigue sin saberse.

**01/01/2027, 21:05:** Tony: «Haz la v18 completa, de una vez» (en `diseno/encargo-v18.md`). Quiere ver las pantallas antes de probar, quizá esta noche. «Dime qué dudas tienes [...] y te doy el adelante».

**01/01/2027, 21:20:** Tony contesta las dudas de la v18 (en `diseno/encargo-v18.md`): «Yo te dejo haciéndolo y ya está». Claude lo toma como «adelante».

**01/01/2027, noche:** v18 construida y probada en ordenador con alumnos inventados (móvil simulado). Sin probar en el móvil.

**01/01/2027, 21:40:** v18-18 fabricada y publicada; firma igual que la v17. Página de zonas actualizada en gh-pages (mapa por defecto).

**01/01/2027, noche:** Tony enseña un logo suyo (una tortuga) y pregunta si gusta. Después: «Nos vamos a la sesion 13 para continuar con la siguiente versión que básicamente es mejorar la interfaz». Se cierra AUT0012-CODE; traspaso en `diseno/traspaso-aut0013.md`.

**01/01/2027, 23:32:** Empieza AUT0013-CODE. Tony: «Lo siguiente es la v19: mejorar la interfaz». «Ni versión nueva ni cambios en la app sin mi "adelante"». «Lo que no esté definido, pregúntame». «Autorizo subir las notas a main y la página de zonas a gh-pages». v18-18 fabricada, instalación sin confirmar. Claude ha leído entero CLAUDE.md y `diseno/traspaso-aut0013.md` (main). Nada construido.

**01/01/2027, 23:33:** Tony: «Sí, la v18 ya está instalada». Sin confirmar: datos intactos ni copia previa.

**02/01/2027, 00:19:** Tony enseña 3 imágenes del logo (tortuga): 1, iconos azul y negro; 2, sobre camiseta blanca y azul marino; 3, plana a 3 colores. Pregunta: «Que dos imagenes resultan mejor para dia y noche y sustituir al logo?». Claude recomienda (sin aprobar): dentro de la app, la 2 (día la de fondo blanco, noche la de fondo marino); icono del móvil, la azul de la 1.

**02/01/2027, 00:26:** Tony manda el logo con su nombre: «Pon el logo en el icono del móvil y en «Hoy», pero no landaigo sino esta de tony». Preparado en la rama, sin fabricar (juntar cambios en la v19). Icono con fondo azul, propuesto por Claude.

**02/01/2027, 00:50:** Tony: «El icono en azul, y seguimos con la v19». No se fabrica todavía.

**02/01/2027, 00:51:** Tony enseña otro logo (tortuga con palmera, sol y olas, sin letras; fondos blanco, marino y azul): «Valora estas». Claude lo valora; nada decidido ni cambiado.

**02/01/2027, 00:54:** Tony, sobre ese logo: «Son divertidas [...] mi app no es comercial [...] estoy pensando en hacer un app para las vacaciones». Idea aparte de AUTO; sin encargo.

**02/01/2027, 00:55:** Tony, app de vacaciones: «Hacer rutas... pero Seguimos con la v19». Queda aparcada.

**02/01/2027, 08:18:** Tony manda capturas de «Previsión para examen» y de «Clase nueva» (desde «+ Clase prevista»): «No tengo claro estas para que son». Claude lo explica y propone, sin aprobar, que desde la previsión solo se pidan fecha, horas y Guardar.

**02/01/2027, 10:01:** Tony manda los cambios de la v19 (literal en `diseno/encargo-v19.md`): «No decidas nada por tu cuenta: pregunta». Claude hace las primeras preguntas.

**02/01/2027, 11:16:** Tony contesta (dictado) las primeras dudas de la v19; recogido en `diseno/encargo-v19.md`.

**02/01/2027, 11:31:** Tony contesta 4 dudas de la v19; recogido en `diseno/encargo-v19.md`.

**02/01/2027, 11:40:** Tony: «Vale los dos [...]». «Puedes apuntar estas modificaciones y sigo mirando mas cosas».
