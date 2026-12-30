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
     - El aviso sale en cada clase hasta que se rellene, sin impedir empezar; en los exámenes no sale.
9. **Género (30/12).** Hay muchos mal propuestos (nombres en euskera y árabes; Maddi es mujer). En las fichas nuevas queda abierto para que Tony lo corrija.
   - Causa, comprobada en el programa: salvo una lista corta, si el nombre acaba en «a» propone mujer y, si no, hombre.
   - Aprobado («Sí a las tres»): si el nombre no es seguro, en blanco; añadir nombres en euskera y árabes; si Tony ya ha puesto el género a alguien con ese nombre, proponer el mismo.
   - Nombres unisex (Tony: «ten en cuenta que hay nombres unisex»): siempre en blanco. También si Tony ha puesto los 2 géneros a un mismo nombre (esto último, detalle de Claude).

## Propuesto por Claude, sin aprobar
- En los que están en curso, el aviso de la fecha de nacimiento pide también las veces del teórico, si faltan (de ahí salen las convocatorias que quedan).
- «Dejarlo como está» no se entiende bien en «Datos de los alumnos»: que diga «Seguir más tarde».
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
- Hoy se puede guardar un estacionamiento BIEN con fallos marcados (p. ej. «con ayuda»). Si los motivos solo salen con MAL, eso ya no se podría anotar. ¿Vale así?
- Hoy «muy despacio», «muy deprisa» y «sin ceder el paso» se apuntan sin contar como MAL. Como motivos, contarían como MAL. ¿Vale?
- ¿Valen los 5 grupos?

## Venía de antes
- Excel cerrado a fin de año, revisar `faltas-v15.md`, quitar la pantalla de un solo uso, y lo que falle en la prueba de la v15.
