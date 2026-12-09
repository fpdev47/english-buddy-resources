# Your English Buddy — Recursos

Espacio para los estudiantes de [Your English Buddy](https://fabio-english-academy.vercel.app/): en «Escuchar» el estudiante encuentra canales y podcasts de YouTube y Spotify por tema, y en «Practicar» hace ejercicios que se corrigen al instante.

Sitio: https://fpdev47.github.io/english-buddy-resources/

Es un sitio estático (HTML, CSS y JavaScript, sin dependencias ni paso de build).

## Estructura

```
index.html          Página principal
assets/styles.css   Estilos y modo día/noche (paleta y tipografías de Your English Buddy)
assets/i18n.js      Botón ES / EN y textos fijos de la interfaz en ambos idiomas
assets/theme.js     Botón de modo día/noche
assets/gate.js      Página de inicio de sesión
assets/accounts.js  Cuentas de estudiantes (usuario, nombre y hash de la contraseña)
assets/cloud.js     Sesión de cada estudiante y sincronización opcional con Supabase
assets/config.js    Conexión con Supabase (vacía = sin nube)
setup/supabase.sql  Tabla y funciones para Supabase
assets/app.js       Escuchar (temas, favoritos, video) y Practicar (ejercicios y puntaje)
data/resources.js   Catálogo de canales y temas (con su video recomendado)
data/shadowing.js   Biblioteca de ejercicios de shadowing (114 videos, con su tipo para filtrar)
data/why-original.js
                    «Por qué está mal» cada opción en los temas originales
data/groups.js      Grupos de temas de «Practicar» y ayudantes para escribir ejercicios bilingües
data/exercises.js   Banco de ejercicios (temas originales)
data/exercises-unit1.js, exercises-unit2.js, exercises-extra.js
                    Temas del libro Travelers 1 (unidades 1 y 2) y temas complementarios
data/readings.js    Lecturas (pestaña Reading): historias, vocabulario y preguntas
data/readings-classics.js
                    Discursos y clásicos: Padre Nuestro (inglés arcaico), Gettysburg, I Have a Dream,
                    Alicia, Orgullo y prejuicio y Sherlock Holmes
data/en.js          Traducción al inglés de temas, canales y ejercicios
data/glossary/      Traducción de cada palabra al tocarla (lecturas e historias)
data/transcripts/   Textos completos opcionales de las lecturas
```

## Agregar o editar un canal

Abre `data/resources.js` y copia un objeto dentro de `channels`:

```js
{
  name: "6 Minute English",
  host: "BBC Learning English",
  section: "aprender",          // id de una sección de `sections`
  level: ["A2", "B1"],          // nivel mínimo y máximo
  accent: "UK",                 // US, UK, CA o Mix
  format: "podcast",            // podcast o video
  text: "Descripción corta en español.",
  youtube: "https://www.youtube.com/@bbclearningenglish",
  spotify: "https://open.spotify.com/show/..."   // "" si no existe
}
```

Para crear un tema nuevo, agrega un objeto a `sections` con `id`, `short`, `title`, `text` y, si quieres, un `video` recomendado. Si el tema es nuevo, agrégale un ícono en `TOPIC_ICONS` dentro de `assets/app.js`.

## Agregar ejercicios

Los temas nuevos se escriben con su español y su inglés juntos, con los ayudantes de `data/groups.js` (mira `data/exercises-unit1.js` como ejemplo):

```js
M("My sister ___ very friendly.", "is", ["are", "am", "be"],
  ["My sister = she → is.", "My sister = she → is."],                    // explicación ES / EN
  { are: ["«are» es para you, we, they…", "“are” is for you, we, they…"] }) // por qué está mal esa opción (opcional)
```

**Dos intentos.** Si el estudiante se equivoca, primero ve por qué su opción no sirve (lo que diga `w` para esa opción, con la respuesta correcta tapada con ___) y puede intentarlo otra vez. La respuesta solo aparece después del segundo error. Las preguntas con dos opciones (correcta / incorrecta) se corrigen al primer intento, porque el segundo sería regalado. Una respuesta correcta en el segundo intento cuenta como correcta y lo dice («al segundo intento»).

Las explicaciones por opción de los temas originales están en `data/why-original.js`. Cada tema va en un grupo de `data/groups.js` (el orden de los grupos sigue el libro).

Formato de los temas originales (`data/exercises.js`, con su inglés en `data/en.js`):

Abre `data/exercises.js`. Cada tema tiene secciones y cada sección tiene ejercicios:

```js
// Opción múltiple: escribe la respuesta correcta en `a`; las opciones se mezclan solas
{ q: "I visit ___ every Sunday.", a: "her", o: ["she", "hers"], e: "Explicación breve." }

// Escribir: todas las respuestas válidas en `a`
{ type: "write", q: "1984", a: ["nineteen eighty-four"], e: "Explicación breve." }
```

Otras opciones:
- `quote`: frase que se muestra arriba de la pregunta. Si todas las opciones son partes de esa frase («encuentra el error»), se muestran en el orden de lectura.
- `story` (en una sección): una historia que se muestra antes de las preguntas. Las marcas (1), (2)... se vuelven círculos que llevan a su pregunta y se ponen verdes o rojos al responder; la marca (1) corresponde al primer ejercicio de la sección, la (2) al segundo, etc.
- En `quote`, lo que va entre `[[ ]]` se resalta (por ejemplo `He paid [[$349.99]]`).
- Dos huecos en una frase: escribe `___` dos veces y la respuesta como `"she / her"` (en orden).
- En la historia, los párrafos se separan con una línea en blanco (`\n\n`).
- Si cambias o reordenas ejercicios de un tema, las respuestas guardadas que ya no coinciden se descartan solas.

Para compartir un tema directo: `…/english-buddy-resources/#practicar/numeros` (o `#shadowing` para un tema de Escuchar).

## Agregar lecturas

Abre `data/readings.js` y copia una lectura. Cada una tiene el texto en párrafos, una lista de vocabulario (`[palabra, español, inglés, texto exacto en la historia]`) que se resalta y se puede tocar, y dos tipos de preguntas:

```js
C("Pregunta en inglés", "correcta", ["incorrecta", "incorrecta"], "explicación ES", "explicación EN")
V("Frase literal con [[palabra]]", "significado correcto ES", ["incorrecto", "incorrecto"], ["EN correcto", "EN", "EN"], "explicación ES", "explicación EN")
```

Las lecturas ya traen su inglés, no hace falta tocar `data/en.js`.

**Texto completo opcional:** una lectura puede apuntar a un archivo `.txt` con `transcript`. Si el archivo tiene texto (párrafos separados por una línea en blanco; las líneas con `#` se ignoran), la lectura muestra «Texto completo | Resumen» y abre en el texto completo. La de Steve Jobs usa `data/transcripts/steve-jobs.txt`.

## Traducción al tocar cada palabra (glosarios)

Un archivo en `data/glossary/` hace que cada palabra de un texto se pueda tocar (o pasar el cursor) para ver su traducción en ese contexto. Se usa con el id de la lectura o del tema: `steve-jobs.js` es para la lectura `r-steve-jobs` y `pronombres-objeto.js` para la historia del tema `pronombres-objeto`. Cada línea es `inglés = español`; las expresiones (`phrases`) tienen prioridad sobre las palabras sueltas. Agrega el archivo nuevo en `index.html`, antes de `data/readings.js` o `data/exercises.js`.

## Español / inglés

La página empieza en inglés. El botón ES | EN cambia el idioma de las instrucciones y lo recuerda en cada navegador. Los textos fijos están en `assets/i18n.js`; la traducción del contenido está en `data/en.js`. Cuando agregues un canal o un ejercicio, agrega también su versión en inglés en `data/en.js` (en el mismo orden). Si falta la traducción, ese texto se muestra en español.

## Pantalla de inicio

Cada vez que un estudiante entra al sitio (sin un enlace a un tema), ve «What do you want to practice today?» con cuatro tarjetas: Practicar (con «Continuar» en el último tema), Escuchar, Lectura y Progreso (con su racha). Al elegir una se abre la interfaz con sus categorías. El logo vuelve al inicio. El saludo usa el `nick` de `assets/accounts.js` si existe («¡Hola, Tito!») y recuerda «Hoy toca estudiar» hasta que el estudiante practica ese día.

El botón ES/EN (inglés por defecto) y el de modo día/noche están en todas las páginas, también en la de inicio de sesión.

## Ejercicios de shadowing

En Escuchar → «Ejercicios de shadowing» están todos los videos de las listas de Shadowing for dummies! y Parrot Shadowing, con filtros por tipo (series y películas, animación, famosos y entrevistas, discursos). Para agregar uno, copia una línea en `data/shadowing.js`. Los canales que enseñan pronunciación están en «Pronunciación».

## Progreso del estudiante

La pestaña **Progreso** (y el botón 🔥 junto al saludo) muestra:

- **Racha** de días estudiados, estilo Duolingo: un día cuenta si el estudiante respondió algo o estudió al menos un minuto. La racha sigue viva hasta que termina el día siguiente. También muestra la semana y la mejor racha.
- **Tiempo**: el de esta sesión (en vivo), el de hoy y el total. Solo cuenta el tiempo activo: la pestaña visible y alguna interacción en los últimos 2 minutos.
- **Respuestas**: cuántas, el % de correctas, el % correctas al primer intento y los temas completos.
- **Últimos 14 días**: minutos por día.
- **Dónde mejorar**: las secciones con menos de 80 % de aciertos (con al menos 3 respuestas), con un botón para practicarlas.
- **Errores recientes**: la respuesta del estudiante, la correcta y un botón para repasar esa pregunta.
- **Avance por tema**.

Todo se guarda con el progreso de cada estudiante (`daily` en su estado), así que con Supabase también se sincroniza.

Para limpiar ejercicios: «↻ Reiniciar» en cada sección, «Empezar de nuevo» para todo el tema y «Repetir errores» para borrar solo los fallos. Siempre se puede deshacer.

## Inicio de sesión de cada estudiante

Al abrir el sitio aparece una página de inicio de sesión. Cada estudiante entra con su **usuario y contraseña**, y su progreso (respuestas, ejercicios a medias, favoritos, lectura) se guarda aparte: si otra persona entra en el mismo navegador, no ve lo de nadie más. Al cerrar sesión, el progreso queda guardado para la próxima vez.

Las cuentas están en `assets/accounts.js`. Para agregar a alguien, calcula el hash de su contraseña (en minúsculas):

```bash
printf '%s' 'nombre-palabra-palabra-1234' | shasum -a 256
```

y agrega una línea con su usuario, su nombre y ese hash. La contraseña nunca va en el repo. Es una barrera del lado del navegador: separa el progreso de cada uno y evita visitas casuales, pero alguien con conocimientos técnicos podría saltársela.

Sin Supabase, el progreso se guarda en el navegador del estudiante (su teléfono o su computadora).

## Sincronizar entre dispositivos (Supabase, opcional)

Con Supabase, el progreso de cada estudiante se guarda en la nube y lo ve en cualquier dispositivo.

1. Crea un proyecto gratis en https://supabase.com.
2. En **SQL Editor**, pega y ejecuta `setup/supabase.sql`.
3. Agrega cada estudiante con la misma contraseña que tiene en `assets/accounts.js`:
   `insert into public.students (name, key_hash) values ('Nombre Apellido', public.yeb_hash('su-contraseña'));`
4. En **Project Settings → API**, copia *Project URL* y la clave *anon public* en `assets/config.js`.

En la base de datos solo queda el hash de cada contraseña, y la tabla solo se puede usar a través de dos funciones que la verifican. Para ver el avance de todos, usa la consulta que está al final de `setup/supabase.sql`.

Después de cambiar cualquier archivo de `assets/` o `data/`, sube el número `?v=` de los enlaces en `index.html` (por ejemplo, a la fecha y hora). Así los navegadores de los estudiantes descargan la versión nueva en lugar de usar una copia guardada.

## Ver en local

```bash
python3 -m http.server 5173
```

Luego abre http://localhost:5173.

## Despliegue

Publicado con GitHub Pages desde la rama `main`: cada cambio que subas se publica solo en uno o dos minutos.


## Pizarra del profesor (solo cuentas con `teacher: true`)

`assets/board.js`. Con la cuenta del profesor aparece:

- la pestaña **Board / Pizarra** (`#pizarra`), a página completa, y una tarjeta en la pantalla de inicio;
- un **botón redondo abajo a la derecha** que abre la misma pizarra en una ventana flotante encima de
  cualquier ejercicio. La ventana se mueve arrastrando la barra, cambia de tamaño por las esquinas,
  se agranda o achica con ⤢ y se esconde con −. «Abrir a página completa» lleva a la pestaña.

**Lienzo infinito:** cada página sigue hacia cualquier lado. Moverse: rueda o trackpad, espacio + arrastrar,
botón del medio, o un dedo sobre el fondo en el celular. Zoom: Ctrl/⌘ + rueda, pellizcar, − / + abajo
(el % abajo = ver todo, ⇧1). Al escribir en una ventana chica la pizarra se acerca sola para que se lea
y sigue al cursor.

Herramientas: seleccionar/mover (V), lápiz (P), texto S/M/L (T; doble clic en el fondo también escribe),
post-its de 5 colores (N, crecen con el texto), formas (R): cuadro, óvalo o rombo, sin relleno, suave o
sólido, con texto adentro (doble clic); flechas y líneas (A/L): si empiezan o terminan sobre una forma,
post-it, texto o imagen quedan **pegadas** y la siguen al moverla. Imágenes: pegar con Ctrl/⌘+V, arrastrar
un archivo o el botón. Puntero rojo (K).

- El texto sigue en **una sola línea** mientras escribes; baja de línea solo con Enter o si le das un ancho
  con el punto de la derecha.
- Mientras escribes, selecciona unas palabras y elige color, S/M/L, **B**, U (subrayado) o S (tachado):
  solo esas palabras cambian. Sin palabras seleccionadas, se aplica a toda la caja. ⌘B / ⌘U también.
- Al seleccionar aparece una barrita encima: traer al frente ( ] ), enviar al fondo ( [ ), agrupar /
  desagrupar (⌘G / ⇧⌘G), copiar (⌘C), duplicar (⌘D) y borrar (Supr). Pegar: ⌘V o el botón de arriba.
  Clic derecho sobre un elemento también lo selecciona.
- Selección múltiple: arrastrar un rectángulo sobre el fondo, Shift/⌘-clic, ⌘A. Un grupo se selecciona entero.
- Páginas: ‹ › y + abajo; el botón de la papelera borra **esta página** o **todas** (empieza una pizarra vacía).
- **PDF**: esta página o todas en un solo archivo. Cada página del PDF abarca todo lo dibujado en ella.
- Deshacer/rehacer (⌘Z / ⇧⌘Z), flechas del teclado para mover. Lo escrito se guarda mientras escribes.

Se guarda en el navegador del profesor (`yeb-board`). Las imágenes se reducen a 1600 px; si el
almacenamiento se llena, la pizarra lo avisa: descargar el PDF y empezar una pizarra nueva.

## Panel del profesor: «Students / Estudiantes» (solo `teacher: true`)

Pestaña `#alumnos` y tarjeta en el inicio. Por estudiante: última actividad, racha, los últimos 7 días,
tiempo de la semana y total, respuestas, % de correctas y temas empezados. Al tocar un estudiante:
secciones donde necesita practicar, errores recientes (qué respondió y la respuesta correcta) y avance por tema.

De dónde salen los datos:
- **Con Supabase** (`assets/config.js` + `setup/supabase.sql`, que ya incluye las cuentas con sus hashes
  y la función `yeb_teacher_overview`): el progreso de todos, desde cualquier dispositivo.
- **Sin Supabase**: solo lo guardado en el navegador donde se abre el panel (estudiantes que entraron ahí).

## Clases de cada estudiante («My classes» / Students → Classes)

- Los estudiantes con datos en `data/classes.js` ven la pestaña **My classes**: próxima clase (con botón «Join on Zoom» si hay enlace), días y horario, paquete usado/restante, un **calendario mensual** con cada clase coloreada por estado (al tocar un día se ve el detalle), la lista completa, temario y cómo cuentan las clases.
- En **Students → Classes** el profesor ve el calendario de cada estudiante o el de **todos** juntos, y debajo el editor.
- El profesor las edita en **Students → Classes**: enlace de Zoom, días, horario, tamaño del paquete, temario, estado/tema/nota de cada clase, «New package» (genera las fechas solas) y sesión opcional de dudas.
- Estados: **done** (dada) · **missed** (faltó sin avisar, cuenta) · **moved** (avisó, se reprograma y no cuenta) · **scheduled** · **skipped**. Una clase programada cuya fecha ya pasó aparece como «To confirm». El número de clase se calcula solo.
- Sin Supabase, los cambios se guardan en el navegador del profesor: usa **Export** para descargar `data/classes.js` y súbelo al repo para que los estudiantes los vean. Con Supabase conectado (sección 7 de `setup/supabase.sql`) se sincronizan solos.

## Ver como estudiante (solo `teacher: true`)

En **Students → Progress**, cada estudiante tiene el botón **View as …**: abre el sitio tal como lo ve ese estudiante (pestañas, clases, progreso) con una barra amarilla arriba para volver. Funciona solo en esa pestaña del navegador, no sincroniza nada y lo que hagas no se guarda en la cuenta del estudiante (usa una copia aparte, `yeb-view:<usuario>`, que se borra al volver).

## Pizarra en pantalla completa

El botón de las cuatro esquinas (junto a PDF) pone la pizarra en pantalla completa; **Esc** sale (no aparece en pantallas angostas).

## Canciones (#canciones)

- **Filtro por dificultad** arriba de la lista: Todas / Fáciles (nivel A1…) / Media (A2–B1) / Difíciles (B1 o más). Sale del campo `level` de cada canción; solo aparecen los niveles que tienen canciones y se recuerda la elección.
- Lista de canciones en `data/songs.js` (video oficial de YouTube, duración, nivel, enfoque y guía para clase). Ejercicios de gramática en `data/exercises-songs.js`.
- **Letra sincronizada automática:** la página la pide a LRCLIB (lrclib.net) en el navegador de quien abre la canción. No se guarda en el repositorio.
- **Sin desfase:** cada canción suena con su audio oficial (canal «Topic» / «Official Audio», misma duración que el disco). De las versiones de LRCLIB con esa duración se elige la que más coincide con las demás (consenso). El videoclip queda como enlace. «Más» → «Ajustar tiempo» solo para casos raros.
- **«Seguir la canción»** (interruptor): sí = se marca la línea que suena y la letra avanza; no = la letra queda quieta.
- **Cada estudiante guarda lo suyo:** notas, ajustes, preferencias y resultados de «Practicar con la letra» se guardan en su sesión (`state.songs` y `state.songPrefs`, que se sincronizan con la nube cuando Supabase está activo). Las respuestas cuentan en su actividad del día y su racha.
- La línea que suena se marca y las palabras se pintan mientras se cantan. Tocar una línea la reproduce.
- Hover (o toque) en una palabra: traducción de la palabra y de la línea completa (MyMemory), nota del profesor, reproducir la línea, mostrar la traducción bajo la línea y agregar nota. «Traducción» muestra todas las líneas traducidas.
- **Expresiones** (`data/song-phrases.js`): frases como «you got me», «gonna», «can't get enough» o «drive you crazy» se detectan solas en cualquier letra y quedan subrayadas con puntos. Al pasar el mouse (o tocar) se ilumina la frase entera y arriba del popup sale su traducción natural (no palabra por palabra). Una entrada puede tener un significado especial para una canción (`songs`). Para agregar una: copia una línea del archivo.
- Notas: selecciona palabras → tipo de nota → escribe. «Exportar / Importar cuaderno» pasa notas (y letra) a otra persona.
- «¿Qué palabras escuchaste?»: 24 palabras regadas al azar por toda la mesa, sin columnas (hasta 12 de la canción y el resto que no están). Al tocarlas se ponen verdes si están en la canción y rojas si no. Pasar el mouse (o tocar) una verde muestra en qué línea y minuto está; tocar esa línea la reproduce.
- «Practicar con la letra»: un menú arriba muestra las secciones (una a la vez) con su progreso; 12 ejercicios por sección, sin repetir líneas, de fáciles a difíciles. Secciones: palabras en la mesa, completar mientras escuchas, ¿qué línea escuchaste?, ordenar la línea, **escucha y descubre** (¿qué viene después?, dictado con palabras en verde/rojo y detecta el error), **caza gramatical** (tocar los verbos en -ing, modales, contracciones… según `hunt` en `data/songs.js`), **emparejar** (frases y expresiones con su significado en español), expresiones y ¿qué significa? «Nueva ronda» cambia las preguntas.
- Reproductor: línea anterior / play / siguiente, velocidad, pausa por línea, repetir línea y seguir la letra. Teclas: Espacio, ← →, ↑ ↓, P, R.
- Para agregar una canción: un objeto más en `data/songs.js` (`yt` = audio oficial y `dur` su duración; `video` = videoclip; `lrc` si el nombre en LRCLIB es distinto).
