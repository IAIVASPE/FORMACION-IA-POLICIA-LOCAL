# Campus de formación · Guía para el profesorado

Esta guía explica cómo cambiar el campus **sin saber programar**. Casi todo se hace copiando archivos en `docs/recursos` y editando un solo archivo con el Bloc de notas: `docs/contenido/curso.js`.

---

## 1. Cómo está organizado

Cada módulo tiene dos apartados: **Temario** (el tema en Word y la presentación en PowerPoint) y **Prácticas**.

Debajo de los módulos, en la portada, hay dos apartados más con el mismo aspecto: **Test Alumnos** (los test para descargar, en Word y en .txt) y **Otros datos de interés** (vacío, para lo que queráis añadir). Se explican en el apartado 8.

```
docs/
├── index.html                       ← la web (no hace falta tocarla)
├── contenido/curso.js               ← TODOS los textos: módulos, temario y prácticas
├── recursos/
│   ├── modulo-N/temario/            ← el tema (.docx) y la presentación (.pptx, sin notas)
│   ├── modulo-N/practicas/          ← las prácticas: cada una en su carpeta, con su HTML y sus archivos
│   ├── test-alumnos/                ← los test del alumno: cada uno en Word (.docx) y en texto (.txt)
│   └── otros-datos-de-interes/      ← lo que añadáis a «Otros datos de interés»
├── legal.html                       ← aviso legal y política de privacidad
├── herramientas/cambiar-clave.html  ← para cambiar la contraseña
├── assets/                          ← diseño y funcionamiento (no hace falta tocarlo)
├── robots.txt
└── LEEME_PROFESORES.md              ← esta guía
REVISAR_CAMPUS.bat                   ← (fuera de docs) doble clic para comprobar el campus antes de publicar
revisar_campus.py                    ← el programa que usa REVISAR_CAMPUS.bat
```

## 2. Cómo probar los cambios

- **Con doble clic:** abre `docs/index.html`. Funciona sin internet.
- **Con un servidor local (opcional):** en una terminal, dentro de la carpeta del repositorio:
  ```
  python -m http.server 8000 --directory docs
  ```
  y abre http://localhost:8000
- **Antes de publicar**, ejecuta la revisión automática (apartado 11).

Si después de editar `curso.js` la web muestra «No se ha podido cargar el contenido», hay un error de escritura: casi siempre falta una coma o sobran unas comillas en la última línea que cambiaste. `REVISAR_CAMPUS.bat` te dice en qué línea.

## 3. Reglas para editar `curso.js`

| Regla | Ejemplo |
|---|---|
| Cada texto va entre comillas dobles | `titulo: "Hablar con la IA",` |
| Dentro de un texto, nada de comillas dobles: usa «comillas latinas» | `"Evita verbos como «explica»."` |
| Detrás de cada elemento va una coma, salvo en el último de una lista | `["uno", "dos", "tres"]` |
| Negrita: dos asteriscos a cada lado | `"Esto es **importante**."` |
| Separar párrafos dentro de un texto: `\n\n` | `"Primer párrafo.\n\nSegundo párrafo."` |
| Los comentarios empiezan por `//` o van entre `/*` y `*/` y no se ven en la web | `// nota para el profesorado` |

Consejo: antes de cambiar nada, **guarda una copia** de `curso.js` (por ejemplo, `curso-copia.js` fuera de la carpeta `docs`).

## 4. Contraseña, correo y textos legales

**Contraseña**

1. Abre con doble clic `docs/herramientas/cambiar-clave.html`.
2. Escribe la contraseña nueva dos veces y pulsa «Calcular».
3. Copia la línea que te da y sustitúyela en `curso.js` (la que empieza por `hashContrasena:`).
4. Comunica la contraseña a los alumnos por un canal privado.

> **Importante:** la contraseña evita que entre quien se encuentre la dirección por casualidad, pero **no es seguridad real**. Cualquiera con conocimientos básicos puede saltársela o abrir un archivo con su enlace directo. Por eso en el campus solo debe haber material del alumno.

**Correo del profesorado.** En `curso.js`: `correoProfesorado: "profesorado@tu-centro.es",`. Sale como contacto en el aviso legal y la política de privacidad.

**Pie, aviso legal y privacidad.** El pie de todas las pantallas lleva el «©», la prohibición de uso fuera del curso y los enlaces a `docs/legal.html` (se puede leer sin contraseña). Se cambian en `curso.js`:

```js
pie: "Material de uso exclusivamente formativo. Prohibida su reproducción…",
legal: {
  titular: "Profesorado del curso",   // quién tiene los derechos y responde del campus
  anio: "2026",                       // año del ©
  actualizado: "diciembre de 2026"    // fecha de revisión de los textos legales
},
```

Los textos completos están en `docs/legal.html` y describen cómo funciona el campus (sin servidor propio, sin cookies, datos solo en el navegador del alumno). Si cambias el funcionamiento del campus, revísalos.

## 5. Actualizar el temario de un módulo

**El tema (Word):**

1. Copia el `.docx` nuevo en `docs/recursos/modulo-N/temario/`.
2. Si se llama igual que el anterior, sustitúyelo y ya está. Si cambia el nombre, cambia también la ruta en `curso.js`, dentro de `temario` de ese módulo.

**La presentación (PowerPoint): antes, quítale las notas del ponente.**

1. Haz una **copia** de tu presentación (nunca trabajes sobre el original).
2. Abre la copia en PowerPoint: **Archivo → Información → Comprobar si hay problemas → Inspeccionar documento**.
3. Marca **Notas de la presentación**, pulsa **Inspeccionar** y, en «Notas de la presentación», pulsa **Quitar todo**. Guarda.
4. Copia esa presentación sin notas en `docs/recursos/modulo-N/temario/` y, si cambia el nombre, actualiza la ruta en `curso.js`.

`REVISAR_CAMPUS.bat` da **error** si una presentación de la web conserva notas del ponente.

Ejemplo de `temario` en `curso.js`:

```js
temario: [
  { tipo: "docx", titulo: "Tema 2 · Los límites de la IA", descripcion: "El tema completo, en Word.", archivo: "recursos/modulo-2/temario/2.- Los límites de la IA.docx", tamano: "86 KB" },
  { tipo: "pptx", titulo: "Presentación del Módulo 2", descripcion: "Las diapositivas del módulo, en PowerPoint.", archivo: "recursos/modulo-2/temario/Modulo_2_Los_limites_de_la_IA.pptx", tamano: "2,8 MB" }
],
```

- `tipo`: `"docx"`, `"pptx"`, `"pdf"`, `"txt"`, `"csv"` o `"enlace"` (para una página web; entonces `archivo` es la dirección `https://…`). Los PDF y TXT llevan «Abrir» y «Descargar»; los Word, PowerPoint y CSV, solo «Descargar».
- `tamano` es opcional (el que ves en las propiedades del archivo, por ejemplo «850 KB» o «2,8 MB»).
- Con `pendiente: true` en lugar de `archivo`, el archivo sale como «Próximamente».

## 6. Actualizar o añadir una práctica

Cada práctica es un **HTML que funciona solo** (lleva dentro sus textos), en su propia carpeta junto a sus archivos:

```
docs/recursos/modulo-1/practicas/01-rocotafoto/
├── Practica_interactiva.html
└── Queja vecinal al Ayto.docx
```

**Actualizar una práctica que ya existe:** copia el HTML nuevo (y sus archivos) encima de los anteriores, en la misma carpeta y con el mismo nombre.

> Recomendado: añade al HTML, justo debajo de `<meta charset="utf-8">`, esta línea, que pide a los buscadores que no lo indexen:
> `<meta name="robots" content="noindex, nofollow">`

**Añadir una práctica nueva:**

1. Crea su carpeta en `docs/recursos/modulo-N/practicas/` (nombre sin espacios ni tildes, por ejemplo `07-nueva-practica`) y copia dentro el HTML y sus archivos.
2. En `curso.js`, dentro de `practicas: { … }`, añade:

```js
"07": {
  titulo: "Nombre de la práctica",
  modulo: "1",
  descripcion: "De qué va, en una o dos frases.",
  abrir: "recursos/modulo-1/practicas/07-nueva-practica/Practica_interactiva.html",
  materiales: [
    { tipo: "docx", titulo: "Texto del supuesto", descripcion: "Datos ficticios.", archivo: "recursos/modulo-1/practicas/07-nueva-practica/Supuesto.docx", tamano: "20 KB" }
  ]
},
```

3. Pon su número en la lista `practicas` del módulo: `practicas: ["00", "01", …, "07"]`.

En el campus sale como tarjeta con el botón **«Abrir la práctica»**, que la abre en una pestaña nueva tal cual, y sus archivos para descargar. Una práctica sin `abrir` (como los prompts del Módulo 6) muestra solo sus archivos.

Un módulo sin prácticas lleva `practicas: []` y su apartado «Prácticas» dice que se hacen en clase.

## 7. Añadir un módulo

Copia un módulo entero (desde `{` hasta `},`) dentro de `modulos: [ … ]` y cambia sus datos:

```js
{
  id: "7",
  titulo: "Nuevo módulo",
  resumen: "Una o dos frases sobre de qué va.",
  objetivos: ["Primer objetivo.", "Segundo objetivo."],
  ideasClave: ["Primera idea clave.", "Segunda idea clave."],
  temario: [ /* el tema y la presentación (apartado 5) */ ],
  practicas: []
},
```

El módulo aparece en la portada, en el orden en que esté en la lista, con sus dos apartados. Un módulo sin `temario` ni `practicas` (como el Módulo 0) se muestra como una página de lectura.

## 8. Test Alumnos y Otros datos de interés

Están en `curso.js`, en la lista `otrosApartados: [ … ]`, después de los módulos. Cada apartado tiene `grupos` (bloques con un título) y, dentro, `archivos` y `enlaces`.

**Añadir un test.** Copia el Word en `docs/recursos/test-alumnos/` y, si quieres, su versión en texto (.txt, guardada en UTF-8). Después, en el grupo de su módulo, copia una línea de test y cambia los datos:

```js
{ titulo: "Nombre del test", descripcion: "10 preguntas tipo test.", formatos: [
  { tipo: "docx", archivo: "recursos/test-alumnos/Nombre del archivo.docx", tamano: "7 KB" },
  { tipo: "txt", archivo: "recursos/test-alumnos/Nombre del archivo.txt", tamano: "6 KB" }
] },
```

`formatos` junta en una sola fila el mismo test en varios formatos: sale un botón «Descargar Word» y otro «Descargar texto». Si solo tienes el Word, deja solo su línea (y quita la coma del final). En el .txt no hay negrita: escribe la respuesta correcta en una línea, por ejemplo `Respuesta correcta: b) …`.

**Añadir algo a «Otros datos de interés».** Copia el archivo en `docs/recursos/otros-datos-de-interes/`. En `curso.js`, dentro de ese apartado, hay un ejemplo con `//` al principio de cada línea: quita las `//` (todas las del ejemplo) y cambia los datos. Un archivo va como en el temario (`tipo`, `titulo`, `descripcion`, `archivo`, `tamano`) y un enlace a una página web así:

```js
enlaces: [
  { texto: "Nombre de la página", url: "https://www.ejemplo.es" }
]
```

Mientras el apartado no tenga nada, dice «Todavía no hay nada en este apartado» y su tarjeta de la portada, «Próximamente».

**Añadir otro apartado.** Copia un apartado entero (desde `{` hasta `},`) dentro de `otrosApartados` y cambia su `id` (corto, sin espacios ni tildes), `etiqueta`, `titulo` y `resumen`. Sale en la portada, debajo de los módulos, en el orden de la lista.

## 9. Avanzado: prácticas guiadas con el motor del campus

Además de abrir tus HTML, el campus tiene su propio motor de prácticas guiadas paso a paso (ahora no lo usa ninguna práctica). Para usarlo, en lugar de `abrir` pon `pasos: [ … ]`. Cada paso tiene:

| Campo | Para qué |
|---|---|
| `id` | Nombre corto y único dentro de la práctica (`"anonimizar"`). Hace falta si otro paso usa su resultado. |
| `tipo` | Uno de la tabla de abajo. |
| `titulo` | Título del paso. |
| `instruccion` | **Qué tiene que hacer**, en una o dos frases. |
| `textoCopiable` | (opcional) texto con botón «Copiar». |
| `queDeberiasVer` | (opcional) **qué debería ver** si va bien. |
| `pista` | (opcional) se despliega con «Necesito una pista». |
| `texto`, `lista`, `ejemplo`, `material` | (opcional) contenido para leer, lista, ejemplo y archivos para descargar. |
| `enResumen: false` | (opcional) no incluir este paso en el resumen final. |

| Tipo | Qué hace el alumno | Campos propios |
|---|---|---|
| `lectura` | Lee y marca «Hecho». | `etiquetaHecho` |
| `copiar` | Copia un texto y lo pega en su IA. | `textoCopiable` o `desde: "id"`, `textoAntes`, `etiquetaBoton`, `textoPegar`, `nota` |
| `texto-libre` | Escribe una respuesta. | `pregunta`, `lineas`, `minimo`, `adjunto: "id"` |
| `rocotafoto` | Rellena Rol, Contexto, Tarea, Formato y Tono; el prompt se monta solo. | `casillas: { rol: { ejemplo, pista }, … }`, `adjunto` |
| `constructor` | Rellena casillas que se convierten en un prompt. | `campos`, `plantilla` con `{{id}}` y `{{adjunto}}`, `adjunto` |
| `anonimizar` | Cambia los datos personales de un texto por etiquetas. | `texto`, `etiquetaTexto` |
| `tokenizar` | Marca datos; la web pone `{{NOMBRE_1}}`… y crea la tabla de equivalencias. | `texto`, `etiquetaTexto`, `minimoDatos` |
| `destokenizar` | Pega la respuesta de la IA y recupera los datos con la tabla. | `desde: "id del paso tokenizar"` |
| `verificar` | Marca una lista de comprobación. | `preguntas` o `preguntasExtra`, `enlaces`, `notaLista` |
| `clasificar` | Clasifica tarjetas como SEGURO, MEJORABLE o INSEGURO y reescribe. | `tarjetas: [ { texto: "…" } ]`, `criterios` |

Al final de una práctica guiada aparece un resumen que el alumno puede enviar por correo (`correoProfesorado`) o copiar.

## 10. Lo que nunca debes subir

El repositorio es **público**: cualquiera puede verlo y descargarlo, y lo que subes queda en el historial aunque lo borres después.

- Soluciones de las prácticas, el examen real del profesorado y Kahoot. (Los test de autoevaluación del alumno sí se publican, con sus respuestas, en «Test Alumnos».)
- **Presentaciones con notas del ponente** (quítalas antes: apartado 5) y audios del profesorado.
- Datos personales reales.
- Las prácticas que son solo del profesor.

## 11. Antes de publicar

1. En la carpeta principal del repositorio, haz **doble clic en `REVISAR_CAMPUS.bat`** (o, en una terminal, `python revisar_campus.py`). Comprueba comas olvidadas, archivos y prácticas que no existen, tamaños, presentaciones con notas del ponente, material del profesor, recursos de internet y nombres institucionales (en la propia web, error; en el material subido tal cual, aviso). Necesita Python; si no lo hay, el aviso lo dice y basta con probar a mano.
2. Abre `docs/index.html` con doble clic y prueba lo que hayas cambiado.

Tras publicar, GitHub Pages puede tardar unos minutos en mostrar los cambios. Si no los ves, recarga con Ctrl+F5.

## 12. Cosas que conviene saber

- **El avance de cada alumno se guarda en su navegador**, en cada práctica. Si cambia de ordenador o borra los datos del navegador, empieza de cero. En un ordenador compartido, que pulse «Reiniciar práctica» al terminar.
- **El campus no se conecta a ninguna IA.** Los alumnos copian y pegan en su propia cuenta.
- **El tema y la presentación están en Word y PowerPoint.** Quien no tenga esos programas puede abrirlos en el móvil o en otro equipo.
