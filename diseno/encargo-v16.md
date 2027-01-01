# Encargo de la v16 (se va llenando en AUT0011-CODE)

**Sin «adelante». Nada construido.** Idea general (Tony, 30/12/2026): «limpiando pantallas»; «un app mucho mas agil y práctica sin quitar datos». Se juntan las mejoras y se hacen todas a la vez.

## De Tony (30/12/2026)
**En el aire (Tony, 30/12):** «vamos viendo. No lo tengo claro. Y los motivos tampoco el cuando ponerlo». El MAL y sus motivos, los bloques de ejercicios y «Toca y habla» se valoran en AUT0011-A. Lo de abajo es punto de partida, no decisión.

1. **BIEN y MAL.** En los ejercicios se ven solo BIEN y MAL. Al tocar MAL se abren los motivos.
2. **Motivos.** Donde aún no hay lista, se dicta o se escribe el motivo. Con suficientes, se recopilan todos y pasan a ser opciones para elegir.
3. **Glorieta e Intersección** dejan de estar sueltos en la pantalla de la clase: son redundantes.
4. **Un desplegable** con Preguntas, Simulacro y Ejercicios. En Ejercicios, todos, «quizas» con botones por grupos.
5. **«Toca y habla»:** no le ve utilidad práctica ahora. Se valora en AUT0011-A. No tocar.

6. **Alumnos patrón:** «No veo a los alumnos Z patrón» en la lista de Alumnos. En la v15 solo están en el botón «Alumnos patrón» (al final de Alumnos y en Informes); ni en la lista ni en el buscador.

7. **Excel en «Alumnos patrón»:** «Porque necesito el excel?» Comprobado en el programa: ahí no hace falta, los aptos ya están en la app con sus horas y exámenes. **Para la v16 («Anótalo para v16», 30/12):**
   - Quitar el aviso «Falta el Excel» de «Alumnos patrón» y «Datos de los alumnos»; dejarlo solo en «Medias» (% de aptos por fecha de examen).
   - Que ningún alumno salga repetido al cargar el Excel, aunque esté escrito distinto que en la app.
   - Tony revisa el Excel y lo deja preparado para el 4/01/2027. Hasta entonces no se carga en el móvil.

8. **Edad y fecha de nacimiento (30/12).** La edad es la que tenía al empezar las clases; vale aproximada.
   - Aptos: edad a mano, sin fecha de nacimiento.
   - Fichas nuevas: Tony pregunta la fecha de nacimiento en la primera clase.
   - En curso: campo de fecha abierto, y aviso al iniciar la siguiente clase para que la pregunte.
   - Aprobado («Sí a las dos»):
     - Fecha de nacimiento: la app calcula sola la edad al día de la primera clase que tenga registrada. Si empezó antes de usar la app, saldrá algo mayor. Una edad ya escrita a mano se conserva hasta que haya fecha.
     - Se pregunta en cada clase hasta que se rellene, sin impedir empezar; en los exámenes no. (La forma, en el punto 10.)
9. **Género (30/12).** Hay muchos mal propuestos (nombres en euskera y árabes; Maddi es mujer). En las fichas nuevas queda abierto para que Tony lo corrija.
   - Causa, comprobada en el programa: salvo una lista corta, si el nombre acaba en «a» propone mujer y, si no, hombre.
   - Aprobado («Sí a las tres»): si el nombre no es seguro, en blanco; añadir nombres en euskera y árabes; si Tony ya ha puesto el género a alguien con ese nombre, proponer el mismo.
   - Nombres unisex (Tony: «ten en cuenta que hay nombres unisex»): siempre en blanco. También si Tony ha puesto los 2 géneros a un mismo nombre (esto último, detalle de Claude).
10. **Datos que faltan, al empezar la clase (30/12).** Sustituye al aviso: pantallas emergentes, una por dato («de este alumno te falta el dato tal»). Tony lo apunta o lo deja para otro momento, y sale el siguiente. Incluye al menos la edad (fecha de nacimiento) y las veces del teórico, y «si falta algun dato». El botón de dejarlo dice «Seguir más tarde» (aprobado).
    - Tony ya ha dado a «Terminado» en «Datos de los alumnos».
11. **Estacionamientos y ejercicios en el mapa del alumno (30/12).** Se marcan donde se hicieron. Al tocar: bien o mal, la media o mediana que corresponda, la diferencia con su alumno patrón y el tiempo, si es cronometrado.
    - Comprobado: el estacionamiento se guarda con su sitio, pero ningún mapa lo dibuja. Ya estaba decidido el 27/12 y no se construyó. Los hechos hasta ahora saldrán, si había GPS.
    - Los demás ejercicios guardan la hora y la subzona, no el sitio exacto: para los ya hechos se puede sacar de la ruta por la hora; desde la v16, guardarlo.
12. **Mi mapa del día = el «Mapa de la ruta» de Hoy, que YA EXISTE** (Claude se equivocó al decir que no). Se mejora ese; no se hace otra pantalla.
    - La ruta de todo el día, con un color distinto por clase: hasta 10 colores, con mucho contraste entre sí y los 5 primeros los que más (lo normal son 5 clases).
    - Los puntos y ejercicios pasados y las veces de ese día. Botón desplegable con la información del día bien ordenada. Sin medias.
    - Comprobado, hoy: todas las clases en verde, examen en morado, trayecto en azul, descanso en naranja; salen las marcas de jornada y los puntos de referencia, no los puntos pasados ni los ejercicios. Solo enseña el día de hoy. Las clases de prueba también se ven.
13. **Qué se pregunta (30/12).**
    - En curso: la fecha de nacimiento se pregunta aunque ya tenga edad a mano. Una vez puesta, no se vuelve a preguntar.
    - Ficha nueva: nombre, 2 apellidos, población donde le recoge, DNI, disponibilidad horaria y teléfono (por si luego se usa WhatsApp), más la fecha de nacimiento y las veces del teórico.
    - La dirección exacta no se pregunta. La población es donde le recoge («la población es donde le recojo»): un solo campo.
    - **DNI y copia cifrada, las 2 en la v16** («Mete las dos en la v16»). La contraseña se pone una vez en la app y solo se pide al recuperar (decidido el 23/12). La copia cifrada va antes que guardar ningún DNI.
    - Tony hará una ficha ficticia con la v16 para ver si falta alguna pregunta.

14. **Km del coche al empezar y al terminar la jornada (30/12).** Al iniciar sale una pantalla con los últimos km apuntados, para ajustarlos. Al terminar, la misma, para ajustar lo que dice la app. La diferencia se reparte en proporción entre los recorridos hechos con los alumnos.
    - Comprobado: las 2 pantallas ya existen. La de inicio propone los últimos apuntados. La de final propone los de inicio y pone debajo «Según la app deberían ser…»: hay que cambiarla para que salga ya puesta la cifra de la app.
    - **Decidido («Sí, cada recorrido su parte»):** la diferencia se reparte en proporción a los km de cada tramo: clases, exámenes y trayectos.
    - El reparto no se ha hecho en ninguna versión: era una idea sin fecha. La diferencia se guarda, pero los km de cada clase no se corrigen.

15. **Preguntas de examen: cuándo salen, sorteo, gestión y listado (31/12).** Todo en `diseno/preguntas-v16.md`, que sustituye a las reglas de puntos por grupo. La web del listado todavía enseña las antiguas.

16. **Resto de lo decidido (31/12).**
    - Quitar la pantalla de un solo uso de tipo, género, edad y convocatorias. La ficha de cada alumno conserva esos campos.
    - **Ojo (31/12):** lo que Tony rellenó en esa pantalla se perdió. Antes de quitarla, confirmar que la ha vuelto a rellenar.
    - Cargar el Excel cerrado de fin de año cuando Tony lo pase. Los nombres no van a GitHub. **Recibido el 31/12:** ver `diseno/excel-v16.md`.

17. **Copia automática al cerrar la jornada (31/12, «Sí, apúntala para v16»).** Además de la que se comparte, la app guarda sola una copia en una carpeta del móvil que no se borre con la app, sin tocar nada. Motivo: el 31/12 la app apareció vacía y la última copia a mano era de las 11:29 del 30/12.
    - Por comprobar al construirlo: que de verdad sobreviva a desinstalar o borrar datos. Con el DNI dentro, va cifrada.

18. **Proteger los datos (31/12, «si, apuntalo todo»).** Por la app que apareció vacía, causa sin saber.
    - La app pide a Android que conserve sus datos (hoy no lo pide; por comprobar que sirva).
    - Si arranca vacía, ofrece recuperar la copia guardada.
    - Registro aparte de cuándo se abre la app y si la encuentra vacía o recién creada.

19. **Mantenimiento del coche (31/12).** Estadísticas, historial, pendientes y avisos: todo en `diseno/mantenimiento-v16.md`.

20. **Dos fallos vistos el 31/12.**
    - En «Datos de los alumnos» el género propuesto se veía puesto pero no se guardaba. Copia del 31/12: 19 guardados (los que Tony cambió) y 78 sin guardar. En la v16, guardar en esos 78 la misma propuesta que Tony vio, antes de cambiar la regla del género.
    - En «Copias», «Última copia» no se actualiza hasta salir y volver a entrar.


21. **2 ejercicios nuevos (31/12): «Rebasar obstáculos» y «Dirección prohibida» (R-101).** Quedan 24. En la web ya se pueden poner sus puntos (tipos `rebasar obstáculos` y `dirección prohibida`). La app v15 los pinta como punto redondo.
    - **Ojo al construir:** copiar `index.html` de `gh-pages` en `www/mapa/index.html` (no se ha copiado aún para no fabricar versión). El dibujo de Rebasar obstáculos es de Tony y va dentro de ese archivo.

22. **Evaluación de ejercicios.** Todo en `diseno/evaluacion-v16.md`. Sustituye la validación actual.

## Propuesto por Claude, sin aprobar
- Km: lo que se corrige al iniciar es de antes de la jornada y no se reparte. Al terminar se corrigen los km de inicio y fin de cada clase, que son los que salen en la ficha DGT.
- Datos emergentes: también tipo y género. En una ficha nueva se rellena todo de una vez en «Alta de alumno», y al empezar la clase solo se pregunta lo que quedó en blanco.
- Mapa del alumno: color verde si está bien, rojo si está mal y azul la enseñanza. Porcentaje de bien del alumno y, en los tiempos, mediana. Sin patrón con datos, «todavía sin datos». Vale en «Ruta de la clase» y en «Mapa de un alumno».
- Mapa del día: el morado sigue para el examen; el trayecto pasa de azul a gris fino para dejar los colores a las clases. Muestra de los 10 colores antes de construir. Desplegable: jornada (horas, clases, km), alumnos con su color, estacionamientos (bien y mal por tipo), ejercicios (bien y mal) y puntos pasados con las veces.
- Alumnos patrón: las 6 fichas Z, al final de la lista en «Todos» y en el buscador, con un filtro propio «Patrón». Bloqueadas, sin sumar en los totales ni salir al empezar una clase (esto último ya lo decidió Tony en la v15).
- MAL se guarda al tocarlo; el motivo es opcional y se puede poner después.
- Grupos (los 22 ejercicios de hoy):
  - Estacionamientos (5): batería, línea, diagonal, parada, jaula
  - Stops y ceda (4): stop doble, izquierda y derecha, ceda
  - Glorieta y giros (3): glorieta, giro izquierda, giro derecha
  - Carriles (3): aceleración, deceleración, señales de carriles
  - Vía y entorno (7): rampa, estrechamiento, doble sentido, paso de peatones, semáforo, observación, distancias laterales
- Los motivos que ya existen se quedan como opciones: los 5 de estacionamiento, y «muy despacio», «muy deprisa» y «sin ceder el paso» en glorieta, stops y ceda.
- Lo ya anotado se conserva.

## Preguntas abiertas
- ¿El DNI sale impreso en la ficha DGT? (Hasta ahora, decidido sin DNI.)
- Hoy se puede guardar un estacionamiento BIEN con fallos marcados (p. ej. «con ayuda»). Si los motivos solo salen con MAL, eso ya no se podría anotar. ¿Vale así?
- Hoy «muy despacio», «muy deprisa» y «sin ceder el paso» se apuntan sin contar como MAL. Como motivos, contarían como MAL. ¿Vale?
- ¿Valen los 5 grupos?

## Venía de antes
- Excel cerrado a fin de año, revisar `faltas-v15.md`, quitar la pantalla de un solo uso, y lo que falle en la prueba de la v15.
