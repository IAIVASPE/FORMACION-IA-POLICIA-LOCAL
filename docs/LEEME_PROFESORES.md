# Campus de formación · Guía para el profesorado

Esta guía explica cómo cambiar el campus **sin saber programar**. Casi todo se hace editando un solo archivo con el Bloc de notas: `docs/contenido/curso.js`.

---

## 1. Cómo está organizado

```
docs/
├── index.html                 ← la web (no hace falta tocarla)
├── contenido/curso.js         ← TODO el contenido: módulos, material y prácticas
├── recursos/modulo-N/…        ← archivos para descargar (PDF, TXT, CSV)
├── herramientas/cambiar-clave.html  ← para cambiar la contraseña
├── assets/                    ← diseño y funcionamiento (no hace falta tocarlo)
├── robots.txt                 ← pide a los buscadores que no indexen la web
└── LEEME_PROFESORES.md        ← esta guía
revisar_campus.py              ← (fuera de docs) comprueba el campus antes de publicar
```

## 2. Cómo probar los cambios

- **Con doble clic:** abre `docs/index.html`. Funciona sin internet.
- **Con un servidor local (opcional):** en una terminal, dentro de la carpeta del repositorio:
  ```
  py -m http.server 8000 --directory docs
  ```
  y abre http://localhost:8000
- **Antes de publicar**, ejecuta la revisión automática (ver apartado 12).

Si después de editar `curso.js` la web muestra «No se ha podido cargar el contenido», hay un error de escritura: casi siempre falta una coma o sobran unas comillas en la última línea que cambiaste. `revisar_campus.py` te dice en qué línea.

## 3. Reglas para editar `curso.js`

| Regla | Ejemplo |
|---|---|
| Cada texto va entre comillas dobles | `titulo: "Hablar con la IA",` |
| Dentro de un texto, nada de comillas dobles: usa «comillas latinas» | `"Evita verbos como «explica»."` |
| Detrás de cada elemento va una coma, salvo en el último de una lista | `["uno", "dos", "tres"]` |
| Negrita: dos asteriscos a cada lado | `"Esto es **importante**."` |
| Separar párrafos dentro de un texto: `\n\n` | `"Primer párrafo.\n\nSegundo párrafo."` |
| Un texto largo también puede ser una lista de párrafos | `texto: ["Párrafo 1.", "Párrafo 2."]` |
| Los comentarios empiezan por `//` o van entre `/*` y `*/` y no se ven en la web | `// nota para el profesorado` |

Consejo: antes de cambiar nada, **guarda una copia** de `curso.js` (por ejemplo, `curso-copia.js` fuera de la carpeta `docs`).

## 4. Cambiar la contraseña

1. Abre con doble clic `docs/herramientas/cambiar-clave.html`.
2. Escribe la contraseña nueva dos veces y pulsa «Calcular».
3. Copia la línea que te da y sustitúyela en `curso.js` (la que empieza por `hashContrasena:`).
4. Comunica la contraseña a los alumnos por un canal privado.

En el código solo se guarda un código (hash) de la contraseña, nunca la contraseña.

> **Importante:** la contraseña evita que entre quien se encuentre la dirección por casualidad, pero **no es seguridad real**. Cualquiera con conocimientos básicos puede saltársela o abrir un archivo con su enlace directo. Por eso en el campus solo debe haber material del alumno.

## 5. Cambiar el correo del profesorado

En `curso.js`:

```js
correoProfesorado: "profesorado@tu-centro.es",
```

Mientras ponga `@example.com`, el botón «Enviar al profesor» del resumen aparece desactivado y los alumnos solo pueden usar «Copiar resumen».

## 6. Añadir un PDF (u otro archivo) a un módulo

1. Copia el archivo en `docs/recursos/modulo-N/` (por ejemplo `docs/recursos/modulo-2/temario-modulo-2.pdf`). Usa nombres sin espacios ni tildes.
2. **Revisa el PDF antes:** sin logos ni nombres institucionales, sin soluciones, sin datos personales reales.
3. En `curso.js`, en el módulo, dentro de `recursos`, añade una línea:

```js
recursos: [
  { tipo: "pdf", titulo: "Temario del Módulo 2", archivo: "recursos/modulo-2/temario-modulo-2.pdf", tamano: "850 KB" }
],
```

- `tipo`: `"pdf"`, `"txt"`, `"csv"` o `"enlace"` (para una página web; entonces `archivo` es la dirección `https://…`).
- `tamano` es opcional (el tamaño que ves en las propiedades del archivo).
- `descripcion` es opcional: `descripcion: "Para repasar en casa."`

Para que el temario deje de salir como «Próximamente», sustituye la línea que lleva `pendiente: true` por la del archivo real.

## 7. Añadir un módulo

Copia un módulo entero (desde `{` hasta `},`) dentro de `modulos: [ … ]` y cambia sus datos:

```js
{
  id: "7",
  titulo: "Nuevo módulo",
  resumen: "Una o dos frases sobre de qué va.",
  objetivos: [
    "Primer objetivo.",
    "Segundo objetivo."
  ],
  ideasClave: [
    "Primera idea clave.",
    "Segunda idea clave."
  ],
  recursos: [],
  practicas: ["15"]
},
```

El módulo aparece solo en la portada, en el orden en que esté en la lista.

## 8. Añadir una práctica (como ficha)

Una «ficha» es una práctica sin pasos guiados: objetivo, duración y material. En `practicas: { … }` añade:

```js
"15": {
  titulo: "Título de la práctica",
  modulo: "7",
  duracion: "30 min",
  formato: "Parejas",
  objetivo: "Qué sabrá hacer el alumno al terminar.",
  enunciado: "El supuesto.\n\nSegundo párrafo si hace falta.",
  queSeTePide: ["Primera tarea.", "Segunda tarea."],
  fases: [
    { titulo: "Fase 1 · Nombre (10 minutos)", texto: "Qué se hace." }
  ],
  necesitas: "Qué hace falta.",
  materiales: [
    { tipo: "txt", titulo: "Texto del supuesto", archivo: "recursos/modulo-7/15-supuesto.txt", tamano: "2 KB" }
  ],
  enlaces: [ { texto: "BOE", url: "https://www.boe.es" } ],
  ideaFuerza: "La idea con la que debe salir.",
  pasos: []
},
```

Todos los campos son opcionales salvo `titulo` y `modulo`. No olvides poner el número de la práctica en la lista `practicas` de su módulo.

Con `pasos: []` la práctica sale con el aviso «La versión guiada llegará pronto».

## 9. Convertir una ficha en práctica guiada

Rellena `pasos: [ … ]`. Cada paso tiene:

| Campo | Para qué |
|---|---|
| `id` | Nombre corto y único dentro de la práctica (`"anonimizar"`). Hace falta si otro paso usa su resultado. |
| `tipo` | Uno de la tabla de abajo. |
| `titulo` | Título del paso. |
| `instruccion` | **Qué tiene que hacer**, en una o dos frases. |
| `textoCopiable` | (opcional) texto con botón «Copiar». |
| `queDeberiasVer` | (opcional) **qué debería ver** si va bien. |
| `pista` | (opcional) se despliega con «Necesito una pista». |
| `texto`, `lista`, `ejemplo`, `material` | (opcional) contenido para leer, lista, ejemplo del temario y archivos para descargar. |
| `enResumen: false` | (opcional) no incluir este paso en el resumen del correo. |

### Tipos de paso

| Tipo | Qué hace el alumno | Campos propios |
|---|---|---|
| `lectura` | Lee y marca «Hecho». | `etiquetaHecho` |
| `copiar` | Copia un texto y lo pega en su IA. | `textoCopiable` o `desde: "id"` (texto de otro paso), `textoAntes`, `etiquetaBoton`, `textoPegar`, `nota` |
| `texto-libre` | Escribe una respuesta. | `pregunta`, `lineas`, `minimo`, `adjunto: "id"` (copia su texto + el de otro paso) |
| `rocotafoto` | Rellena Rol, Contexto, Tarea, Formato y Tono; el prompt se monta solo. | `casillas: { rol: { ejemplo, pista }, … }`, `adjunto` |
| `constructor` | Rellena casillas que se convierten en un prompt. | `campos: [ { id, etiqueta, explicacion, ejemplo, pista, opcional } ]`, `plantilla` con `{{id}}` y `{{adjunto}}`, `adjunto` |
| `anonimizar` | Cambia los datos personales de un texto por etiquetas, con «Buscar y cambiar». | `texto`, `etiquetaTexto` |
| `tokenizar` | Marca datos y la web pone `{{NOMBRE_1}}`… y crea la tabla de equivalencias. | `texto`, `etiquetaTexto`, `minimoDatos` |
| `destokenizar` | Pega la respuesta de la IA y recupera los datos con la tabla. | `desde: "id del paso tokenizar"` |
| `verificar` | Marca una lista de comprobación. | `preguntas` o `preguntasExtra`, `enlaces` (`[]` para ninguno), `notaLista` |
| `clasificar` | Clasifica tarjetas como SEGURO, MEJORABLE o INSEGURO, explica por qué y reescribe. La web no muestra la solución. | `tarjetas: [ { texto: "…" } ]`, `criterios` |

### Ejemplo: una práctica guiada corta

```js
pasos: [
  {
    id: "leer",
    tipo: "lectura",
    titulo: "Lee el caso",
    instruccion: "Lee el supuesto antes de empezar.",
    texto: "Una patrulla recibe un aviso por ruidos…"
  },
  {
    id: "prompt",
    tipo: "rocotafoto",
    titulo: "Monta tu prompt",
    instruccion: "Rellena las cinco casillas.",
    casillas: {
      rol: { ejemplo: "Actúa como agente de policía local con experiencia en convivencia." },
      tarea: { pista: "Usa un verbo de acción: redacta, enumera, resume…" }
    }
  },
  {
    id: "copiar",
    tipo: "copiar",
    titulo: "Pégalo en tu IA",
    instruccion: "Copia el prompt y pégalo en tu IA.",
    desde: "prompt"
  },
  {
    id: "verificar",
    tipo: "verificar",
    titulo: "Revisa la respuesta",
    instruccion: "Repasa la respuesta con esta lista."
  }
]
```

Al final de cada práctica guiada aparece solo el **resumen**: el alumno escribe su nombre y puede enviarlo con «Enviar al profesor» o copiarlo con «Copiar resumen».

## 10. Cambiar el texto de un supuesto

Algunos supuestos están **en dos sitios**:

1. El archivo para descargar: `docs/recursos/modulo-N/…txt`.
2. Dentro de `curso.js`, en el paso `anonimizar` o `tokenizar` (campo `texto`), para que el alumno pueda trabajar con él en la web.

Si cambias uno, cambia el otro. En `curso.js`, recuerda cambiar las comillas dobles del texto por «».

## 11. Sustituir la práctica provisional 01-B

La práctica **01-B · Prompts seguros, mejorables o inseguros** lleva ocho prompts y tres definiciones **de prueba**. Para poner los definitivos:

1. En `curso.js`, busca `"01-B"`.
2. Cambia el texto de cada tarjeta en `tarjetas: [ { texto: "…" }, … ]` (puedes poner más o menos de ocho).
3. Revisa las definiciones en `lista` y en `criterios`.
4. Borra la línea `provisional: true,` para que desaparezca el aviso «Versión provisional».

## 12. Antes de publicar

1. En la carpeta del repositorio, ejecuta:
   ```
   py revisar_campus.py
   ```
   Comprueba comas olvidadas, archivos enlazados que no existen, prácticas que faltan, nombres institucionales, material del profesor y recursos de internet.
2. Abre `docs/index.html` con doble clic y prueba lo que hayas cambiado.
3. **Nunca subas** a `docs/` ni al repositorio: soluciones, exámenes, Kahoot, notas del ponente, audios del profesor ni datos personales reales. El repositorio es público.

Tras publicar, GitHub Pages puede tardar unos minutos en mostrar los cambios. Si no los ves, recarga con Ctrl+F5.

## 13. Cosas que conviene saber

- **El progreso de cada alumno se guarda en su navegador.** Si cambia de ordenador o borra los datos del navegador, empieza de cero.
- **El campus no se conecta a ninguna IA.** Los alumnos copian y pegan en su cuenta gratuita de Gemini, Claude o ChatGPT.
- **El detector de datos personales es una ayuda, no una garantía.** Reconoce DNI, NIE, matrículas, teléfonos, correos, IBAN y fechas de nacimiento, pero no nombres ni direcciones.
- **El correo del resumen** se abre con el programa de correo del alumno. Si el resumen es muy largo, va recortado y se avisa de que use «Copiar resumen».
- **La tabla de equivalencias** de la tokenización nunca sale del navegador del alumno ni va en el resumen.
