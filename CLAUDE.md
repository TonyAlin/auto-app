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
- **Apuntar en el momento (regla de Tony, 22/12/2026, 04:10):** cada decisión, hecho, prueba o pendiente, en el momento, «por si cambio de sesión o se compacta», y se sube a GitHub. Desde la separación: lo que queda vigente, aquí (sustituyendo a lo que deja de valer); la anotación con fecha, hora y frase literal, al final de `HISTORIAL.md`. Subir solo archivos `.md` no fabrica versión.

## Dónde está cada cosa
- `www/index.html`: la app entera.
- `.github/workflows/fabricar.yml`: fabrica y publica el archivo de instalación.
- `LEEME.txt`: guía de instalación.
- Rama `gh-pages`: la página de zonas (`index.html`), aparte de AUTO. Subir ahí no fabrica versión. https://tonyalin.github.io/auto-app/

## Dónde estamos (AUT0008-CODE abierta, 25/12/2026; lo que se piense o valore, en AUT0008-A)
- En el móvil: AUTO v11 (v11-11), instalada encima, datos intactos y mapa de la página importado. El mapa de la página, «mas o menos definido» y sin numerar.
- Zonas y puntos, «creo que he acabado». Informe del 27/12: 218 puntos, 200 CheckPoints, 9 WPC, ninguno fuera de zona, hay «Bossa». Falta revisar y numerar. «Subzona 36», borrada. El pico del límite de Exámenes, quitado. Los «puntos de referencia» se quedan en la app.
- **No importar en la app el mapa nuevo** hasta construir la niebla nueva: la zona es mucho más grande y baja el porcentaje pasado de cada alumno.
- Aprobado para la próxima versión, sin «adelante»:
  1. Al tocar el nombre de una zona, zoom a esa zona.
  2. En el mapa del alumno, lo pendiente en desplegables: cada zona se abre y dentro «Puntos pendientes»; Exámenes con sus subzonas dentro; grupo «Fuera de las zonas»; «Puntos ya pasados» cerrado al final.
  3. La app dibuja todas las señales de la página («sí, que la v12 lleve también todos los dibujos»). «Pero antes decidiremos todas»: la v12 espera a que la lista esté cerrada. En la v11, las señales nuevas salen como punto redondo, con su nombre.
  4. En fase de examen el mapa deja de salir despejado («Quitamos eso»). La v11 aún lo despeja.
  5. La app muestra CheckPoints y WPC como la página; el WPC se destapa al cumplir el nivel 3.
  6. La app debe entender subzonas de cualquier zona, no solo de Exámenes.
- Visto en capturas, sin revisar: al acercar mucho, los bordes de las subzonas se cruzan y ensucian el mapa.

## Cómo funciona hoy (decidido y construido)
**Alumnos, horas, jornada**
- Los datos viven en el móvil. El Excel, la agenda y la ficha DGT siguen en paralelo hasta probar la app.
- Situaciones: no empezado, manejo, circulación (al superar 13 h), examen (con fecha o si ya hizo uno), pendiente de resultado, apto, baja. La fase se puede fijar a mano.
- Listados por nombre, y el nombre delante.
- Solo cuenta la hora facturada, en medias horas. Clase normal, 2 h. Examen, 1 h por alumno. Mínimo, 140 h al mes. Clases de lunes a sábado.
- La ruta solo se graba con la jornada abierta. Los km se piden al iniciar y al terminar la jornada.
- Examen: recorrido en morado, no va a los alumnos. «No apto» borra la fecha, suma examen y pide lo más grave (va en la nota privada). Si no se hizo, no cuenta.

**Estacionamientos:** batería, línea, diagonal, parada (sin cronómetro) y jaula. Tipo → PARAR → fallos (bordillo, ejecución, señalización, lugar inapropiado, con ayuda) → BIEN o MAL. Más de 2:00 es mal. Objetivo de buenos: 50 % en circulación, 80 % en examen.

**Mapa**
- Sin pasar, niebla blanca media; pasado, niebla ligera. En la v11, en fase examen sale despejado (se va a quitar). Franja de 150 m a cada lado, un único ajuste para todos («si se limpia mucho, rebajamos a 100»).
- Valores de la niebla (`DENSIDAD` y `QUITA_PASADO`): suave .50 y .75; **media .72 y .80**; densa .90 y .85.
- Borde de zona: naranja, sin pisar; azul, ya pisada en parte.
- Zoom, contando desde el máximo: los puntos desaparecen a los 5 clics; letreros de subzonas, a los 7; de zonas, a los 10.
- Se importa desde la página las veces que se quiera: manda la página. Los puntos puestos en la app se conservan. La primera vez se empezó limpio; las notas antiguas no se conservan.
- Las dictadas con «Toca y habla» se llaman «puntos de referencia». «CheckPoint» es el paso obligado (morado).

**Página de zonas**
- Zonas como óvalos; todo lo que queda dentro del límite de Exámenes cuenta como Exámenes, con sus subzonas enteras encima; el límite es una línea de puntos: se toca para añadir uno, se arrastra para mover ese trozo, y el marcado se puede quitar. **Área AUTO:** otra línea igual, sin número ni terreno. **Zonas y Área fijadas:** con la casilla marcada no se mueven ni cambian; vienen marcadas, y las nuevas salen sin marcar. Con Exámenes fijada no salen «+ Subzona» ni «+ Crítica». **Informe de puntos** (en Zonas): puntos, CheckPoints, WPC y km² de cada zona y subzona, avisa de las que no tienen CheckPoint, y «Copiar informe» lo saca en texto con cada punto. **Subzonas:** una zona hecha con «+ Otra zona» que cae un 75 % o más dentro de otra mayor pasa a ser subzona suya (vale para cualquier zona). Las subzonas no coinciden con el límite, salvo donde sea también el de otra zona. Sin solapes.
- **Nombres de los puntos:** «Zona número» (manda la subzona), correlativo en cada zona o subzona y para todos los puntos; el nombre anterior detrás («Madalena 1 · Trenes»), salvo «Punto nuevo», «CheckPoint», «WPC» o el de la zona. Se puede editar. Los nuevos toman el siguiente; un número borrado no vuelve; al cambiar de zona, número nuevo. Se activa 1 vez con un botón, que antes descarga una copia y enseña las cifras.
- Numeración general (botón «numerar», sin usar): el 1 es Bossa y sigue el más cercano, zona por zona (1 Ermua-Eibar, 2 Glorietas de Durango, 3 Eibar-Azkarate, 4 Puerto Viejo, 5 Exámenes, 6 Elgeta, 7 Markina, 8 Mendaro-Deba y Urretxu la última). Nunca se renumera; lo nuevo sigue la cuenta.
- Señales: stop (doble, dos señales), ceda, giro a izquierda o derecha y jaula (orientadas con el sentido de marcha), doble sentido (P-25), glorieta (R-402), motor (M, no es paso obligado), estrechamiento (P-17), S-50c, S-50d, S-52a, cruces (P-1, P-1a a P-1d y P-2), rampa (P-16b), bajada (P-16a), paso de peatones (S-13) y su aviso (P-20a), según BOE-A-2025-12199. Semáforo y carriles de aceleración y deceleración, con dibujo de Tony. Los puntos antiguos «cruce» siguen redondos hasta elegir su señal. Se eligen en un desplegable con los dibujos. Un punto con 2 sentidos se valida por separado. **CheckPoint:** heptágono morado con un check; si lleva señal, se ve la señal con halo morado. **WPC:** marca aparte sobre cualquier punto; heptágono amarillo con W negra que tapa la señal o el CheckPoint hasta cumplir el nivel 3.

**Preguntas de examen:** «Explicada» y «Repaso» con contador, mínimo 1 y 1; «Deshacer»; aviso 5 días antes; el repaso, después del aviso y solo en las explicadas; tras «No apto», nuevo aviso y Tony decide. «Foto», 1 vez o ninguna, no se guarda. En la ficha DGT, solo «Preguntas de examen». Lista abierta: faltan por dictar.

**En la clase:** botones «Glorieta» e «Intersección» (muy despacio, muy deprisa, sin ceder el paso); «Clase de valoración»; pronóstico de horas, se guarda 1 vez y no se cambia. «Simulacro de examen» y «Agenda», en construcción.

## Decidido, sin construir
**Niveles**
- «Clases prácticas» en fase 1 y 2, cada ejercicio con su pantalla.
- Superado: pasar por el 50 % de los puntos del recorrido (con el radio de cada punto; 50 m si no tiene) y «bien». Con «mal», no se supera y se repite.
- La zona de la práctica, o la de niveles inferiores, pasa a niebla ligera aunque quede a medias; en las demás, solo el trazo por donde se pasa.
- **Área AUTO:** un límite que envuelve todas las zonas; dentro se dan todas las clases. No es una zona (la que creó en la página, borrada). Dentro, tormenta muy densa con forma de nubes, también entre zonas; fuera, limpio. Todo limpio solo con todos los niveles y requisitos.
- Niveles 1, 2 y 3 equivalen a dar por dominadas las zonas 1, 2 y 3 (27/12).
- Nivel 1: cumplir Ermua-Eibar; despeja esa zona.
- Nivel 2: cumplir Glorietas; despeja la 2 y la 1 aunque no se hubiera hecho.
- Nivel 3: cumplir Eibar-Azkarate más los WPC (CheckPoints y ejercicios especiales, por determinar; al alcanzar el nivel pasan a ser normales). Despeja del todo solo las zonas 1, 2 y 3. Sirve para valorar el pronóstico de horas. En Exámenes, lo no recorrido sigue muy denso (subzonas incluidas) y lo recorrido, densidad media; no se dan por hechas esas clases.
- Nivel 4 en adelante, ver «Sin decidir». Los estacionamientos no destapan mapa.
- «Clases extra» (Elgeta; Eibar-Arrate-Markina): destapan, no suben nivel. Zonas críticas: paso obligado y cuentan como nivel. Glorietas: avisar «mejorar entradas» con el motivo.
- Cada zona y subzona, mínimo 1 CheckPoint; el número da igual. Trazan las rutas de paso que despejan la zona y suben nivel.
- La jaula como punto sirve para validar zona; los estacionamientos no.
- Estacionamientos: se hacen en cualquier sitio. En el mapa de cada alumno queda marcado dónde se hicieron, y la suma de todas sus clases.

**Contadores y validación de zonas (idea, 24/12):** pasadas por CheckPoint y sentido, por clase, por alumno y por día. Zona sin ejercicios: basta el CheckPoint. Con ejercicios: CheckPoint, pasar 1 vez, y si lo requiere 2 con «bien» en la segunda. Misma pantalla para todos los stop, eligiendo cuál.

**Ficha DGT (Mod. 12), aplazada**
- Exactamente igual que el modelo oficial: mismas columnas y líneas (cree que 11), el texto se adapta a la casilla. Falta el PDF en blanco o una foto de frente.
- Más adelante: DNI, firmas (alumno al empezar; la de Tony se guarda 1 vez), sello (se carga en el móvil) y copia cifrada con contraseña aparte, antes de guardar DNI o firmas. Consulta a Tráfico sobre la firma en pantalla cuando la app esté operativa.
- «Ejercicio», que se rellene solo con lo hecho en la clase. La lista de datos a recoger está en `HISTORIAL.md`.

## Sin decidir
- Si se quita la numeración general (la de Bossa), ahora que los puntos se nombran por zona.
- Cambiar el mapa desde la app: pendiente, no de momento. Idea de Tony: en la pantalla de modificar el mapa, el botón «Toca y habla» para poner CheckPoints, que habrá que nombrar y clasificar.
- **Niveles del 4 en adelante (idea, 26/12, a valorar en el chat):** cada logro sube 1 sobre el que se tenga, en cualquier orden y sin exigir los anteriores. Aparcar en batería (4) y luego en línea (5), en cualquier sitio; diagonal, +1; cumplimentar una zona, +1 (Elgeta, Puerto Viejo, Mendaro-Deba…). Si en una clase se hacen las 2 cosas, +2.
- Numeración A1, A2… de los puntos puestos en la app (así está en la v11).
- Niveles: listado completo (unos 12 a 15), dónde van las zonas críticas, si la pista suma, qué cuenta repetir un ejercicio en otra zona, niebla en la valoración, cuántos ejercicios despejan una zona, qué CheckPoints y ejercicios son WPC, si basta 1 CheckPoint, qué puntos son «ejercicio», texto de los botones de glorietas, el resto de ejercicios, si el porcentaje sube al destapar y si debe medirse solo sobre las calles.
- Tiempo: fuera de momento. Era MET Norway, con condiciones sin aceptar (https://api.met.no/doc/TermsOfService), citando la fuente.
- Agenda con WhatsApp, cancelaciones, ejercicios clave por alumno.
- Repositorio público o privado. **Riesgo sin resolver:** la clave de firma está en el repositorio público.

## Ideas apuntadas, sin fecha
- Mapa: colores por tipo, espejos y entrada/salida de glorieta, mapa sin internet.
- Clase: aviso de cercanía para validar, ejercicios acumulados, comprobaciones con coche parado, pantalla sin bajar, clases específicas, plantillas de curso, borrar alumno sin clases.
- Jornada y examen: repartir la diferencia de km, aviso de jornada abierta, alarma de GPS perdido, «No molestar» en examen, total de estacionamientos del día.
- Informes: semanal de oficina, propuestos a examen en el orden de Tony, horas por mes y año, bolsa de horas, medias y nota de examen.
- Copias: autoguardado, notificación, envío automático a correo y WhatsApp, copia solo de novedades.
- Por comprobar: AUTO no sale en «Aplicaciones sin autoinactivación» de Samsung; uso comercial y geolocalización de trabajadores.

## Puesto por Claude, sin revisar por Tony
- No se cierra la jornada con una clase abierta; el cronómetro arranca al tocar el tipo; «No se hizo» quita la hora de examen; los km de cada clase se calculan solos.
- Jornada empezada sin km no propone km al terminar; mala señal es peor de ±50 m y no se guarda; punto extra en un giro si la línea se apartaría más de 4 m; flechas desde el zoom 14.
- La ficha saca solo clases terminadas; «Datos de la autoescuela» está en Copias; «Vaciar todo» los borra.
- v11: zonas y puntos de la página se ven en la app pero se cambian en la página; tras importar desaparecen «+ Zona» y el archivo antiguo; los puntos quedan por encima de los letreros; franja ajustable de 50 a 200 m; «Glorieta» e «Intersección» a la vista y el resto en «Estacionamientos y prácticas»; tras un examen hecho, el repaso queda abierto; a los estacionamientos antiguos, el punto del recorrido más cercano en la hora; lo dictado sobre un punto de la página se conserva al reimportar.
- Página: botones de zona ya preparados, «Deshacer», asa para girar, huecos pequeños rellenos, un punto soltado en la niebla estira su zona; disco verde del motor; en un punto nuevo el desplegable de señales sale ya abierto; la «rampa» de antes es la subida (P-16b) y el «paso de peatones», el azul (S-13); una zona nueva sin orden decidido se numera justo antes de Urretxu; un CheckPoint arrastrado de una subzona al terreno de Exámenes deja de serlo, con aviso, como al pasar a otra zona.

## Pruebas pendientes en el móvil
**Hecho:** v11 instalada con los datos intactos; «Exportar para AUTO» e importar; señales, CheckPoints, sentidos y aviso al tocar un punto. Copia v11 hecha y recibida en el correo (25/12).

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
- [ ] Botón «Poner nombres a los puntos»: copia descargada y cifras iguales (probado solo en ordenador)
- [ ] «+ Otra zona» hace subzonas; «Copiar informe» (probado solo en ordenador)
- [ ] Zona fijada y Área fijada (probado solo en ordenador)
- [ ] CheckPoint en heptágono y marcar WPC (probado solo en ordenador)
- [ ] Señales nuevas y desplegable con dibujos (probado solo en ordenador)
- [x] Exámenes: ajustar la línea por puntos; Área AUTO creada (hecho en el móvil, 25/12)
- [x] Quitar puntos de la línea (quitó el pico, 27/12)
- [ ] Punto entre subzonas (sin confirmar)
- [x] Guardar archivo y que llegue al correo (25/12)
- [ ] En el PC; borrar y girar zonas; guardar en un aparato y abrir en otro; numerar y que siga la cuenta; bordes a su gusto
