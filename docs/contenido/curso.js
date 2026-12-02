/* ==========================================================================
   CONTENIDO DEL CAMPUS
   ==========================================================================
   Este es el ÚNICO archivo que hay que tocar para cambiar textos, añadir
   módulos, material o prácticas. Se abre con el Bloc de notas.

   Reglas para no romper nada:
   · Cada texto va entre comillas dobles: "así".
   · Dentro de un texto NO uses comillas dobles: usa «comillas latinas».
   · Después de cada elemento va una coma, salvo en el último de una lista.
   · Para poner algo en negrita, escríbelo entre dobles asteriscos: **así**.
   · Para separar párrafos dentro de un texto, escribe \n\n
   · Si algo deja de verse, revisa la última línea que cambiaste
     (casi siempre falta una coma o sobra una comilla).

   Más explicaciones y ejemplos: LEEME_PROFESORES.md
   ========================================================================== */

window.CURSO = {

  /* ---------- Datos generales ---------- */
  titulo: "Campus de formación",
  subtitulo: "IA aplicada al trabajo de la Policía Local",
  bienvenida: "Te damos la bienvenida al campus del curso. Aquí tienes los módulos, el material para descargar y las prácticas guiadas paso a paso. Empieza por el **Módulo 0** y avanza a tu ritmo.",

  // Contraseña de acceso: aquí solo va su código (hash SHA-256), nunca la contraseña.
  // Para cambiarla, abre herramientas/cambiar-clave.html y sigue sus instrucciones.
  hashContrasena: "25bd3656838cda304303f33dc9e95cbf59f08e2e62987f594778eec73930aa86",

  // Correo al que se envían los resúmenes de las prácticas.
  correoProfesorado: "correo-del-profesorado@example.com",

  // Aviso que aparece en la portada y en todas las prácticas.
  avisoDatos: "**Cero datos personales reales.** Antes de pegar cualquier texto en la IA, cambia nombres, DNI, matrículas, direcciones y teléfonos por etiquetas, por ejemplo [PERSONA 1]. Todos los ejemplos del curso son ficticios.",

  // Pie de página de todas las pantallas
  pie: "Material de uso exclusivamente formativo. Prohibida su reproducción, distribución o uso fuera del curso sin autorización. Datos de los ejemplos ficticios.",

  // Datos del aviso legal y de la política de privacidad (página legal.html)
  legal: {
    titular: "Profesorado del curso",   // quién tiene los derechos del contenido y responde del campus
    anio: "2026",                       // año del © del pie
    actualizado: "diciembre de 2026"    // fecha de la última revisión de los textos legales
  },

  /* ---------- Módulos ----------
     Campos de cada módulo:
       id          número del módulo, entre comillas ("1")
       titulo      título corto
       resumen     una o dos frases
       objetivos   lista «En este módulo aprenderás a» (opcional)
       secciones   bloques de texto propios (opcional, ver Módulo 0)
       ideasClave  lista de ideas clave
       recursos    material del módulo para descargar
                   { tipo: "pdf" | "txt" | "csv" | "enlace",
                     titulo, descripcion (opcional),
                     archivo: ruta dentro de docs/ o dirección web,
                     tamano (opcional, por ejemplo "120 KB"),
                     pendiente: true  → aparece como «Próximamente» }
       practicas   lista de números de práctica, por ejemplo ["01", "02"]
     El material de cada práctica se añade solo en la página del módulo. */
  modulos: [
    {
      id: "0",
      titulo: "Bienvenida",
      resumen: "Antes de empezar: cómo funciona este campus, cómo crear tu cuenta gratuita de IA y una primera prueba para comprobar que todo va bien.",
      secciones: [
        {
          titulo: "Cómo funciona el campus",
          lista: [
            "El curso tiene seis módulos. Entras en cada uno desde la portada.",
            "En cada módulo tienes un resumen, las ideas clave, el material para descargar y las prácticas.",
            "Las prácticas guiadas te llevan paso a paso: qué tienes que hacer, el texto listo para copiar, qué deberías ver y una pista si te atascas.",
            "El campus **no se conecta a ninguna IA**. Tú copias el texto y lo pegas en la tuya.",
            "Tu avance se guarda en este navegador. Si cambias de ordenador, empiezas de cero.",
            "Al terminar una práctica puedes enviar un resumen al profesorado."
          ]
        },
        {
          titulo: "Crea tu cuenta gratuita de IA",
          texto: "Elige una de estas tres. Las tres tienen versión gratuita y sirven para el curso.",
          enlaces: [
            { texto: "Gemini (de Google)", url: "https://gemini.google.com" },
            { texto: "Claude (de Anthropic)", url: "https://claude.ai" },
            { texto: "ChatGPT (de OpenAI)", url: "https://chatgpt.com" }
          ],
          pasos: [
            "Abre la página oficial de la IA que elijas con uno de los enlaces de arriba.",
            "Pulsa «Iniciar sesión» o «Registrarse».",
            "Usa tu correo personal. Para Gemini necesitas una cuenta de Google.",
            "Ten el móvil a mano: pueden pedirte un código por SMS o por correo.",
            "Lee las condiciones antes de aceptarlas.",
            "Cuando veas un cuadro para escribir, ya estás dentro."
          ]
        },
        {
          aviso: "**Son cuentas personales y gratuitas.** Nunca escribas en ellas datos reales del servicio: ni nombres, ni DNI, ni matrículas, ni direcciones, ni teléfonos, ni nada que identifique a una persona o una actuación."
        },
        {
          titulo: "Tu primera prueba",
          pasos: [
            "Pulsa «Copiar» para copiar el texto de abajo.",
            "Ve a tu IA, pega el texto en el cuadro (Ctrl+V) y envíalo.",
            "Lee la respuesta."
          ],
          textoCopiable: "Explícame en cinco líneas, con palabras sencillas, qué es la inteligencia artificial generativa y pon un ejemplo de uso en una oficina.",
          queDeberiasVer: "Una explicación corta, de unas cinco líneas, con un ejemplo de oficina. Si te sale muy larga, escríbele: «Más corto, por favor»."
        }
      ],
      ideasClave: [
        "Cero datos personales reales en la IA.",
        "La IA se equivoca: revisa siempre lo que te devuelve.",
        "Si te atascas, pide una pista o pregunta al profesorado."
      ],
      recursos: [],
      practicas: []
    },

    {
      id: "1",
      titulo: "Hablar con la IA",
      resumen: "Herramientas, uso seguro y prompts eficaces para el trabajo del policía local.",
      objetivos: [
        "Definir qué es la inteligencia artificial y descartar los mitos frecuentes sobre su funcionamiento.",
        "Conocer el panorama actual de herramientas de IA generativa (ChatGPT, Claude, Gemini, Copilot, Perplexity, Mistral).",
        "Usar la IA con seguridad: decidir si los datos pueden salir del equipo y aplicar las cinco reglas de oro.",
        "Dominar la estructura ROCOTAFOTO para construir prompts eficaces.",
        "Aplicar cinco técnicas avanzadas de prompting en escenarios reales de tu día a día."
      ],
      ideasClave: [
        "La inteligencia artificial no piensa: detecta patrones estadísticos en grandes volúmenes de datos y produce respuestas probabilísticas. Esta naturaleza estadística explica por qué comete errores estructurales (sesgos, alucinaciones) y por qué la verificación humana es siempre necesaria.",
        "La IA afecta al policía local en tres planos simultáneos: como herramienta de trabajo, como objeto de regulación específica (Reglamento (UE) 2024/1689) y como nuevo escenario delictivo (deepfakes, fraudes con voz clonada). El curso recorre los tres.",
        "El panorama de herramientas es rico y maduro: ChatGPT, Claude, Gemini, Copilot, Perplexity y Mistral cubren la práctica totalidad del uso profesional en 2026. La elección entre nube y local es la primera decisión de protección de datos.",
        "Antes de usar cualquier modelo de lenguaje, aplica las cinco reglas de oro: cero datos personales, cero información reservada, verificar todo output, preferir la versión corporativa y consignar el uso.",
        "La estructura ROCOTAFOTO (Rol, Contexto, Tarea, Formato, Tono) convierte cualquier petición genérica en un prompt eficaz. Los cinco componentes aportan calidad y predictibilidad al resultado.",
        "Cinco técnicas avanzadas multiplican la calidad del output en situaciones específicas: Multistep para tareas secuenciales, Persona Simulation para registros específicos, Few-Shot Learning para reproducir estilos, Chain-of-Thought para razonamientos auditables y Reflective Loop para documentos importantes."
      ],
      recursos: [
        { tipo: "pdf", titulo: "Temario del Módulo 1", pendiente: true }
      ],
      practicas: ["01", "01-B", "02", "03", "04", "05", "06", "07"]
    },

    {
      id: "2",
      titulo: "Los límites de la IA",
      resumen: "Sesgos, alucinaciones y la verificación crítica que el agente siempre debe practicar.",
      objetivos: [
        "Diferenciar los conceptos de IA, machine learning, deep learning e IA generativa.",
        "Explicar el papel de los algoritmos, los datos de entrenamiento y los sesgos estadísticos.",
        "Reconocer las limitaciones típicas de los sistemas de IA: falsos positivos, obsolescencia, opacidad.",
        "Identificar las alucinaciones y comprender por qué son especialmente peligrosas en atestados.",
        "Verificar sistemáticamente los outputs de IA contra fuentes primarias oficiales."
      ],
      ideasClave: [
        "La IA tiene cuatro capas anidadas: IA > ML > DL > GenAI. Situar cada herramienta en la capa correcta ayuda a anticipar sus límites y a elegir la verificación adecuada.",
        "El algoritmo es la receta; los datos son los ingredientes. Los sesgos de la IA proceden principalmente de datos de entrenamiento desequilibrados, no de malas intenciones del desarrollador.",
        "Un sistema con sesgo discriminatorio es constitucionalmente problemático: puede vulnerar el artículo 14 CE y comprometer la validez probatoria de las actuaciones que se apoyen en él.",
        "Todo sistema de IA arrastra seis limitaciones típicas: falsos positivos, falsos negativos, sesgos, obsolescencia, opacidad y ejemplos adversariales. Son estructurales, no excepcionales.",
        "Las alucinaciones son falsedades con apariencia de verdad. Los LLMs inventan sentencias, artículos y datos con formato impecable y total convicción. La verificación contra fuente primaria es innegociable.",
        "La supervisión humana admite cuatro modelos (HITL, HIC, HOTL, HOOTL) con niveles crecientes de autonomía del sistema. En trabajo policial, cuanto más próximo a HITL, mejor.",
        "Quien firma responde de cada dato y de cada afirmación del documento, lo haya redactado o no con ayuda de la IA. Los hechos, su valoración y la calificación jurídica son tuyos."
      ],
      recursos: [
        { tipo: "pdf", titulo: "Temario del Módulo 2", pendiente: true }
      ],
      practicas: ["08"]
    },

    {
      id: "3",
      titulo: "Marco jurídico",
      resumen: "El Reglamento (UE) 2024/1689 y las herramientas policiales que ya trabajan con IA.",
      objetivos: [
        "Identificar el Reglamento (UE) 2024/1689 y su estructura basada en el riesgo.",
        "Reconocer las prácticas prohibidas y los sistemas de alto riesgo aplicables al ámbito policial.",
        "Situar el papel de la AESIA, la AEPD y la interacción con el RGPD y la Ley Orgánica 7/2021.",
        "Elegir la licencia adecuada para uso policial con criterios de cumplimiento contrastados.",
        "Conocer las aplicaciones policiales de IA: videovigilancia, BWC, LPR, VeriPol, tráfico, drones.",
        "Clasificar correctamente los sistemas de IA según los cuatro niveles de riesgo del Reglamento."
      ],
      ideasClave: [
        "El Reglamento (UE) 2024/1689 es la primera norma integral del mundo sobre IA. Es de aplicación directa en todos los Estados miembros, con primacía sobre normativa nacional incompatible.",
        "Su enfoque se basa en cuatro niveles de riesgo: inaceptable (prohibido), alto, limitado y mínimo. Para los modelos de propósito general existe además un régimen específico.",
        "Las prácticas prohibidas del artículo 5 están plenamente aplicables desde el 2 de febrero de 2025. Ocho supuestos tasados, entre los que destaca el reconocimiento biométrico remoto en tiempo real en espacios públicos.",
        "AESIA y AEPD operan en paralelo: una supervisa la IA, la otra supervisa los datos personales.",
        "Las aplicaciones policiales de IA más extendidas son la videovigilancia inteligente, las cámaras corporales y los sistemas LPR. Todas ellas están sometidas a régimen normativo específico que debes conocer.",
        "Toda alerta de IA (facial, LPR, deepfake, predictive policing) es indicio cualificado para verificar, nunca prueba por sí sola. La verificación humana previa a la actuación es tu blindaje profesional.",
        "Para uso policial solo son admisibles los planes de empresa con la cuenta corporativa, con acuerdo de tratamiento de datos y compromiso contractual de no entrenamiento."
      ],
      recursos: [
        { tipo: "pdf", titulo: "Temario del Módulo 3", pendiente: true }
      ],
      practicas: ["09"]
    },

    {
      id: "4",
      titulo: "Delitos cometidos con IA",
      resumen: "Deepfakes, suplantaciones con voz clonada, fraudes automatizados y respuesta policial.",
      objetivos: [
        "Clasificar los delitos cometidos con IA y los tipos penales aplicables en España.",
        "Reconocer el encaje penal de los deepfakes, de las suplantaciones y de los fraudes con voz clonada.",
        "Aplicar el protocolo policial ante denuncias de deepfake escolar o de fraude con voz clonada.",
        "Identificar los indicios visuales y auditivos que delatan un contenido sintético."
      ],
      ideasClave: [
        "No existe hoy un tipo penal específico «deepfake» en el Código Penal español. Los tipos vigentes (arts. 189, 173.1, 248, 249, 401, 205, 208, 172 ter CP) ofrecen cobertura según el contenido y el propósito.",
        "Los deepfakes sexuales con menores tienen encaje directo en el art. 189.1 CP, cuya letra d) incluye las «imágenes realistas de un menor». El caso Almendralejo es precedente.",
        "El fraude con voz clonada (modalidad del «hijo en apuros») se apoya en unos segundos de audio público de la persona suplantada y en la urgencia emocional. La mejor defensa es colgar y verificar por otro canal.",
        "La IA generativa escala los delitos de odio y de acoso, permitiendo producción industrial de contenido y multiplicación del daño. Los tipos de los arts. 510 y 172 ter CP son los más aplicados.",
        "La detección visual de contenido sintético aporta indicios útiles pero nunca concluyentes en solitario. La calificación forense corresponde a peritaje especializado; el papel policial es sospechar, preservar y derivar.",
        "Los casos reales repiten el mismo patrón: urgencia y confianza en lo que vemos u oímos. Ni la voz ni el vídeo garantizan una identidad: se verifica por un canal distinto y se conservan las pruebas."
      ],
      recursos: [
        { tipo: "pdf", titulo: "Temario del Módulo 4", pendiente: true }
      ],
      practicas: ["10"]
    },

    {
      id: "5",
      titulo: "La IA por dentro y su ecosistema",
      resumen: "Tokens y facturación, agentes y conectores, seguridad, privacidad, IA local y temperatura.",
      objetivos: [
        "Entender qué es un token y cómo se mide y se factura el uso de un modelo.",
        "Valorar cuándo tiene sentido la IA local y qué equipo necesita.",
        "Saber qué controlan la temperatura y el top-p, y qué no controlan.",
        "Distinguir los agentes, los conectores, los cuadernos, Cowork y los complementos de Microsoft 365 Copilot.",
        "Configurar la privacidad de Microsoft 365 Copilot antes de trabajar con él.",
        "Conocer los riesgos de seguridad de la IA conectada y cómo limitarlos."
      ],
      ideasClave: [
        "El token es la unidad con la que el modelo trocea el texto, mide el contexto y factura el uso. La salida cuesta más que la entrada, y las conversaciones largas consumen más.",
        "La IA local evita que los datos salgan del equipo, pero no exime de la normativa ni de verificar.",
        "La temperatura controla la variedad de las respuestas, no su veracidad. En el chat no se puede ajustar: el estilo se controla con el prompt.",
        "Los agentes, los conectores y los complementos amplían lo que Copilot puede leer y hacer, y Cowork puede actuar en tu nombre; con ello crecen los riesgos. Usa solo los que autorice tu organización.",
        "Revisa la privacidad antes de empezar: cuenta corporativa, memoria, historial y permisos de las carpetas que Copilot puede consultar.",
        "Al conectar la IA a tus aplicaciones crecen los riesgos: inyección de instrucciones, permisos excesivos o filtración de datos. Dale los mínimos permisos y revisa cada acción."
      ],
      recursos: [
        { tipo: "pdf", titulo: "Temario del Módulo 5", pendiente: true }
      ],
      practicas: []
    },

    {
      id: "6",
      titulo: "Datos y trabajo policial diario",
      resumen: "Tokenización, mapas de calor y decálogo ético para tu trabajo diario.",
      objetivos: [
        "Aplicar el procedimiento de tokenización para utilizar LLMs sin comprometer datos personales.",
        "Entender los mapas de calor por zonas, su utilidad y sus cautelas éticas.",
        "Integrar el decálogo deontológico de 10 principios en todas tus actuaciones con IA.",
        "Resolver con confianza los tres tipos de tareas más frecuentes: informes, cuadrantes de turno, comunicados."
      ],
      ideasClave: [
        "La tokenización es una seudonimización, no una anonimización: el texto tokenizado puede seguir siendo dato personal si el contexto permite identificar a la persona, así que no exime de usar herramientas corporativas ni de minimizar los datos.",
        "La tokenización es el procedimiento estándar para utilizar LLMs externos con contenido que incluye datos personales. Permite aprovechar la potencia de los LLMs sin comprometer la protección de datos.",
        "Los mapas de calor por zonas son admisibles para orientar el despliegue de recursos. El perfilado predictivo individual basado en rasgos de personalidad está prohibido por el art. 5.1.d) del RIA.",
        "El decálogo deontológico de 10 principios condensa la ética profesional del uso policial de IA. Es la brújula operativa que debes aplicar en toda actuación con herramientas de IA.",
        "El trabajo diario del policía (informes, cuadrantes, comunicados) se beneficia enormemente del uso bien hecho de IA. Los ahorros de tiempo pueden ser considerables, siempre que se respeten las cautelas aprendidas.",
        "La formación continua no es opcional. Es deber profesional, y el art. 4 RIA obliga a las organizaciones a apoyarla. Este curso es el punto de partida, no el punto de llegada."
      ],
      recursos: [
        { tipo: "pdf", titulo: "Temario del Módulo 6", pendiente: true },
        { tipo: "txt", titulo: "Relato ficticio: accidente de tráfico", descripcion: "Para practicar la tokenización. Todos los datos son inventados.", archivo: "recursos/modulo-6/relatos/accidente-trafico.txt", tamano: "3 KB" },
        { tipo: "txt", titulo: "Relato ficticio: alcoholemia", descripcion: "Para practicar la tokenización. Todos los datos son inventados.", archivo: "recursos/modulo-6/relatos/alcoholemia.txt", tamano: "2 KB" },
        { tipo: "txt", titulo: "Relato ficticio: hurto en un supermercado", descripcion: "Para practicar la tokenización. Todos los datos son inventados.", archivo: "recursos/modulo-6/relatos/hurto-centro-comercial.txt", tamano: "3 KB" },
        { tipo: "txt", titulo: "Relato ficticio: molestias vecinales", descripcion: "Para practicar la tokenización. Todos los datos son inventados.", archivo: "recursos/modulo-6/relatos/molestias-vecinales.txt", tamano: "2 KB" },
        { tipo: "txt", titulo: "Relato ficticio: violencia de género", descripcion: "Para practicar la tokenización. Todos los datos son inventados.", archivo: "recursos/modulo-6/relatos/violencia-de-genero.txt", tamano: "3 KB" },
        { tipo: "txt", titulo: "Extra: prompts para crear tu croquis de accidente con IA", descripcion: "Para ir más allá. La aplicación que se crea necesita internet para cargar el mapa.", archivo: "recursos/modulo-6/extra-prompts-croquis-accidente.txt", tamano: "6 KB" }
      ],
      practicas: ["11", "12", "13", "14"]
    }
  ],

  /* ---------- Prácticas ----------
     Campos de cada práctica (todos opcionales salvo titulo y modulo):
       titulo, modulo, duracion, formato, tecnica
       objetivo      texto
       enunciado     el supuesto (párrafos separados por \n\n)
       queSeTePide   lista
       lista         { titulo: "…", elementos: ["…"] }  lista extra
       fases         [ { titulo: "…", texto: "…" } ]
       necesitas     texto: qué hace falta
       materiales    archivos, con el mismo formato que los recursos
       enlaces       [ { texto: "…", url: "…" } ]
       ideaFuerza    texto
       pasos         pasos de la versión guiada. Si está vacío o no
                     existe, la práctica se muestra como ficha con el
                     aviso «La versión guiada llegará pronto». */
  practicas: {

    /* ===== Módulo 1 ===== */
    "01": {
      titulo: "ROCOTAFOTO",
      modulo: "1",
      tecnica: "ROCOTAFOTO (apartado 1.3.1 del temario)",
      objetivo: "Comprobar con un mismo texto la diferencia entre pedir un resumen «como mejor sepas» y pedirlo con los cinco componentes ROCOTAFOTO (rol, contexto, tarea, formato y tono), y practicar la anonimización manual antes de usar la IA.",
      enunciado: "A través del Registro General del Ayuntamiento se recibe una instancia presentada por una vecina que se deriva a la Jefatura de Policía Local para su valoración y actuación. La vecina denuncia la situación de la vivienda colindante: acumulación de basura y enseres en el patio, malos olores, ratas y cucarachas, gallinas y gallos sueltos en pleno casco urbano, ruidos de madrugada y un posible riesgo de incendio.\n\nComo es habitual en estos escritos, el documento es extenso y desordenado. Mezcla datos de interés policial y administrativo (posibles infracciones, riesgos para la seguridad, horarios y ubicación exacta) con información que no sirve al servicio (impresiones personales, rumores vecinales, anécdotas familiares, reproches emocionales y amenazas de acudir a los medios).",
      queSeTePide: [
        "**Primera parte:** anonimiza el escrito sustituyendo los datos personales por tokens y pide a la IA, como mejor sepas, un resumen de los hechos.",
        "**Segunda parte:** elabora el mismo resumen aplicando ROCOTAFOTO y compara los dos resultados."
      ],
      necesitas: "La IA que uses (Gemini, Claude o ChatGPT) y el texto del supuesto.",
      materiales: [
        { tipo: "txt", titulo: "Queja vecinal al Ayuntamiento", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/01-queja-vecinal-ayuntamiento.txt", tamano: "8 KB" }
      ],
      ideaFuerza: "El mismo supuesto da resultados muy distintos según cómo se pida. Compara siempre tu primer intento con la versión que aplica la técnica, anonimiza antes de enviar y verifica todo lo que la IA te devuelva.",
      pasos: [
        {
          id: "que-es",
          tipo: "lectura",
          titulo: "Qué es ROCOTAFOTO",
          instruccion: "Lee las cinco piezas de un buen prompt. Las vas a usar en todo el curso.",
          texto: "ROCOTAFOTO es un acrónimo nemotécnico que recoge los cinco componentes que debe tener un prompt bien construido: **Rol, Contexto, Tarea, Formato y Tono**. Puedes construir prompts más simples que se limiten a una tarea directa, pero cuando el resultado importa, los cinco componentes aportan calidad y predictibilidad.",
          lista: [
            "**RO · Rol.** Qué perfil o experiencia debe adoptar la IA al responder. Si no especificas el rol, la respuesta será genérica.",
            "**CO · Contexto.** La información de fondo: la situación, los antecedentes y cualquier dato relevante que no quepa en la tarea.",
            "**TA · Tarea.** Qué debe hacer, con precisión. Evita verbos vagos («habla sobre», «explica») y usa verbos de acción («redacta», «enumera», «compara», «resume en cinco líneas»).",
            "**FO · Formato.** Cómo quieres la respuesta: lista, tabla, párrafos cortos, apartados numerados, longitud aproximada.",
            "**TO · Tono.** El registro y el nivel de formalidad: formal y técnico para un informe; cercano y claro para la ciudadanía."
          ],
          pista: "No hace falta que lo memorices. En el siguiente paso el campus te da una casilla para cada pieza."
        },
        {
          id: "ejemplo",
          tipo: "rocotafoto",
          titulo: "Monta el ejemplo del temario",
          enResumen: false,
          instruccion: "Un agente tiene el borrador de un atestado por un accidente de tráfico leve y quiere que la IA lo reorganice y le diga qué falta. Rellena las cinco casillas. Si no sabes qué poner, pulsa «Usar el ejemplo».\n\nEste prompt es solo para practicar: no hace falta que lo pegues en tu IA.",
          casillas: {
            rol: { ejemplo: "Actúa como policía local con experiencia en atestados de tráfico." },
            contexto: { ejemplo: "Accidente leve entre dos vehículos en una intersección urbana, sin lesionados. Te adjunto el borrador inicial del atestado para que lo revises." },
            tarea: { ejemplo: "Reorganiza la información en apartados cronológicos y señala las lagunas que hay que completar antes de presentar el documento." },
            formato: { ejemplo: "Tres secciones diferenciadas: Hechos, Diligencias practicadas y Observaciones." },
            tono: { ejemplo: "Técnico, impersonal y objetivo." }
          },
          queDeberiasVer: "Debajo de las casillas, tu prompt completo y el mensaje «Tu prompt tiene las cinco piezas». Compáralo con el del temario:\n\n«Actúa como policía local con experiencia en atestados de tráfico. Debes revisar el borrador de atestado adjunto, correspondiente a un accidente leve entre dos vehículos en intersección urbana, sin lesionados. Reorganiza la información en apartados cronológicos y señala las lagunas que requieren completar. Estructura la respuesta en tres secciones: Hechos, Diligencias practicadas y Observaciones. Emplea un tono técnico, impersonal y objetivo.»",
          pista: "Prueba a escribir en la Tarea «explica el atestado» y mira el aviso que sale. Después cámbialo por un verbo de acción.\n\nRecuerda: el borrador que se adjunta a un prompt así debe ir siempre sin datos personales."
        },
        {
          id: "supuesto",
          tipo: "lectura",
          titulo: "El supuesto: una queja vecinal",
          instruccion: "Lee el caso. En los pasos siguientes trabajarás con el escrito de la vecina.",
          texto: [
            "A través del Registro General del Ayuntamiento se recibe una instancia presentada por una vecina que se deriva a la Jefatura de Policía Local para su valoración y actuación. La vecina denuncia la situación de la vivienda colindante: acumulación de basura y enseres en el patio, malos olores, ratas y cucarachas, gallinas y gallos sueltos en pleno casco urbano, ruidos de madrugada y un posible riesgo de incendio.",
            "Como es habitual en estos escritos, el documento es extenso y desordenado. Mezcla datos de interés policial y administrativo (posibles infracciones, riesgos para la seguridad, horarios y ubicación exacta) con información que no sirve al servicio (impresiones personales, rumores vecinales, anécdotas familiares, reproches emocionales y amenazas de acudir a los medios)."
          ],
          material: [
            { tipo: "txt", titulo: "Queja vecinal al Ayuntamiento", descripcion: "El escrito completo. Datos ficticios.", archivo: "recursos/modulo-1/01-queja-vecinal-ayuntamiento.txt", tamano: "8 KB" }
          ]
        },
        {
          id: "anonimizar",
          tipo: "anonimizar",
          titulo: "Quita los datos personales",
          instruccion: "El escrito tiene nombres, direcciones, un teléfono y un DNI. Cámbialos por etiquetas antes de que nada llegue a la IA. Todos los datos son inventados, pero practicamos como si fueran reales.",
          etiquetaTexto: "Escrito de la vecina",
          texto: [
            "AL EXCMO. AYUNTAMIENTO (Concejalía de Seguridad Ciudadana, Sanidad y Policía Local) Asunto: Denuncia urgente por situación límite de insalubridad, ruidos, animales y grave riesgo en C/ San Isidro nº 12.",
            "Estimados señores del Ayuntamiento:",
            "Me dirijo a ustedes ya completamente desesperada y sin saber a qué puerta llamar, porque llevamos más de un año padeciendo un auténtico calvario en nuestra calle y nadie nos hace caso. Soy Carmen Gonzalez Martinez., vecina de toda la vida de este municipio, pago religiosamente mis impuestos desde hace treinta años y vivo en la calle San Isidro nº 14, 1º A, justo en el edificio colindante a la casa baja del número 12, donde reside un señor mayor llamado José Antonio (tendrá unos 68 años, aunque por el aspecto que lleva parece mucho mayor). Escribo este documento en mi nombre, aunque cuento con el respaldo de toda mi comunidad de propietarios, porque lo que estamos viviendo supera ya lo humanamente soportable.",
            "Para que se hagan una idea, este hombre ha convertido su vivienda y su patio trasero en un auténtico vertedero ilegal. No es una exageración mía; cualquiera que pase por la acera puede olerlo. Lleva más de un año recogiendo todo tipo de basura de los contenedores del barrio. Yo misma, que padezco de insomnio desde hace meses por culpa de esta situación, lo he visto en incontables ocasiones a las dos o las tres de la madrugada arrastrando carros de supermercado llenos de cajas de cartón mojadas, palés de madera astillados, electrodomésticos viejos (creo que ha metido hasta lavadoras rotas y microondas), colchones viejos y decenas de bolsas negras que chorrean líquidos por la acera. Todo eso lo va apilando en el patio trasero, que linda justo debajo de mi tendedero y de la ventana de mi cocina.",
            "El olor que sube desde ese patio es absolutamente nauseabundo, una mezcla de basura podrida, humedad y amoníaco que te revuelve el estómago. Desde antes del verano no puedo abrir las ventanas para ventilar la casa, y mucho menos tender la ropa, porque las sábanas cogen un hedor insoportable. Lo que más me duele es mi nieto de cuatro años, que viene casi todas las tardes a casa mientras su madre trabaja; el niño tiene principio de asma y alergia respiratoria, y el otro día el pediatra nos preguntó si vivíamos cerca de alguna granja o zona húmeda porque el crío no levanta cabeza. Además, la semana pasada mi marido bajó al patio interior de nuestra finca y vio salir corriendo dos ratas enormes por debajo de la puerta trasera que separa nuestras propiedades. Y por si fuera poco, en nuestro portal y en las escaleras han empezado a aparecer cucarachas negras, cuando nuestra comunidad siempre ha sido un ejemplo de limpieza y pagamos a una empresa de desinfección todos los años.",
            "Pero es que el tema de la basura no es lo único, ni siquiera lo peor para nuestro descanso. Resulta que hace unos cuatro meses a este señor le dio por meter animales de corral en ese patio de apenas 25 metros cuadrados. Tiene por lo menos seis o siete gallinas y dos gallos. ¡Dos gallos sueltos en mitad del casco urbano! No tienen ni gallinero ni nada, andan sueltos entre la chatarra y los escombros. Todos los días de la semana, da igual que sea martes, domingo o festivo, los gallos empiezan a cantar a las cinco o cinco y cuarto de la madrugada. Yo trabajo en una panadería y me levanto temprano, pero mi marido está de baja médica por un cuadro de ansiedad y depresión, y esto lo está terminando de hundir porque no pega ojo. El vecino del segundo, que es enfermero y hace turnos de noche, también está desesperado y dice que va a acabar vendiendo el piso. Por si fuera poco, José Antonio tira los restos de comida de las gallinas (fruta pasada, pan duro, sobras) directamente al suelo entre la chatarra, y con el calor o la lluvia aquello fermenta y atrae nubes de moscas y mosquitos que se nos meten en casa.",
            "A esto hay que sumarle el comportamiento nocturno del individuo. Muchas noches, sobre las doce o la una de la madrugada, pone una radio vieja a todo volumen con tertulias o música antigua y se pone a dar golpes con un martillo o a mover hierros en el patio, como si estuviera desmontando chatarra a oscuras. Hace dos semanas, el presidente de nuestra comunidad, Manuel R. T., se armó de paciencia y se asomó por el balcón para pedirle con educación que por favor quitara la radio y buscara una solución para los gallos. Pues bien, lejos de entrar en razón, José Antonio salió al patio hecho una furia, empezó a gritar barbaridades mirando hacia arriba, llamándonos «envidiosos», «cotillas» y diciendo que estábamos todos compinchados para echarlo del barrio y quedarnos con su casa, y que dentro de su propiedad hace lo que le da la gana. Da verdadero miedo cruzarse con él por la calle. Va siempre con la misma chaqueta sucia y rota, incluso cuando hace calor, lleva el pelo enmarañado y muchas veces lo oímos hablar solo a gritos dentro de casa. Todos en el barrio pensamos que no está bien de la cabeza y que sufre ese trastorno del síndrome de Diógenes, porque no es normal vivir así.",
            "Además, nos hemos enterado por la vecina del segundo —que conoce a una prima lejana suya— de que al parecer hace unos cinco meses le cortaron el suministro de agua corriente porque dejó de pagar los recibos y tiene problemas con el banco por la hipoteca. De hecho, varios vecinos lo hemos visto ir a la fuente pública del parque con garrafas de plástico de ocho litros para llenarlas y llevárselas a casa. Yo me pregunto, señores del Ayuntamiento: ¿cómo es posible que una persona viva sin agua corriente rodeada de basura y animales? ¿Cómo estará ese cuarto de baño por dentro? Me da terror pensar lo que puede haber ahí acumulado.",
            "Y lo que ya nos quita el sueño por completo es el peligro de incendio. El jueves pasado por la tarde, sobre las siete, yo estaba en la cocina y vi salir un resplandor extraño y un poco de humo oscuro por la rendija de la ventana de su salón, acompañado de un fuerte olor a plástico quemado. Aunque luego no fue a más, me temo que tenga la luz enganchada de mala manera o regletas sobrecargadas entre tanta montaña de cartón, periódicos viejos y garrafas. Si esa casa sale ardiendo una noche, el fuego va a pasar por el muro medianero a nuestro edificio y vamos a morir todos abrasados mientras dormimos. También han empezado a salir unas manchas de humedad sospechosas en la pared de nuestro garaje que da justo a su vivienda.",
            "Ya llamamos hace un mes al teléfono de atención ciudadana y nos dijeron que tomarían nota, pero aquí no ha venido nadie a solucionar nada de raíz. Les ruego, por favor, que envíen urgentemente a la Policía Local, a los inspectores de Sanidad y a quien corresponda para que entren ahí, desalojen toda esa basura, retiren los animales y valoren la situación de este hombre antes de que ocurra una desgracia sanitaria o un incendio mortal. Si en el plazo de diez días no tenemos respuesta ni vemos ninguna actuación por parte del Ayuntamiento, nos veremos obligados a acudir a la prensa local, a la televisión y al Defensor del Pueblo para denunciar la pasividad municipal.",
            "Les dejo mi número de teléfono móvil por si los agentes necesitan ponerse en contacto conmigo o acceder a mi vivienda para ver el estado del patio desde arriba: 600 123 456.",
            "Atentamente, Carmen Gonzalez Martinez (DNI: 12.345.678-X)"
          ],
          queDeberiasVer: "El texto sin nombres, direcciones, teléfono ni DNI, y el mensaje verde del detector.",
          pista: "Empieza por el nombre de la vecina: escríbelo en «Buscar» tal como aparece (Carmen Gonzalez Martinez), pulsa la etiqueta [PERSONA 1] y después «Cambiar todos». Haz lo mismo con José Antonio ([PERSONA 2]) y con el presidente de la comunidad ([PERSONA 3]). Luego las direcciones de la calle San Isidro, el teléfono y el DNI."
        },
        {
          id: "intento",
          tipo: "texto-libre",
          titulo: "Primer intento: pídelo como te salga",
          instruccion: "Escribe una petición rápida, como la harías sin pensar, para que la IA te resuma **el escrito de la vecina que anonimizaste en el paso 4**. No tienes que pegar el escrito: al pulsar «Copiar», el campus lo pone debajo de tu petición. Abajo ves cómo quedará.",
          pregunta: "Tu petición rápida",
          lineas: 3,
          adjunto: "anonimizar",
          etiquetaAdjunto: "ESCRITO:",
          queDeberiasVer: "Una respuesta de tu IA con un resumen. Todavía no hace falta que sea buena: es el punto de partida.",
          pista: "Por ejemplo: «Resúmeme este escrito». No le des más vueltas."
        },
        {
          id: "resultado-1",
          tipo: "texto-libre",
          titulo: "¿Qué te ha devuelto?",
          instruccion: "Lee la respuesta de tu IA y anota en dos o tres líneas cómo es.",
          pregunta: "Tus notas sobre el primer resultado",
          lineas: 4,
          pista: "¿Te sirve para el servicio? ¿Mezcla los hechos con los rumores y las quejas personales? ¿Sabrías qué hacer después de leerlo?"
        },
        {
          id: "rocotafoto",
          tipo: "rocotafoto",
          titulo: "Ahora con ROCOTAFOTO",
          instruccion: "Construye el mismo encargo con las cinco piezas. Piensa en quién va a usar el resumen y qué necesita el servicio.",
          casillas: {
            rol: { pista: "¿Quién valora este tipo de escritos en la Jefatura? Por ejemplo, un agente con experiencia en convivencia y ordenanzas municipales." },
            contexto: { pista: "Cuenta de dónde viene el escrito (Registro General), a quién se deriva y para qué lo necesitas." },
            tarea: { pista: "Usa un verbo de acción y di qué hay que separar: los hechos de interés policial y administrativo, frente a lo que no sirve al servicio." },
            formato: { pista: "Piensa en apartados (hechos, posibles infracciones, riesgos, ubicación y horarios…) y en una extensión máxima." },
            tono: { pista: "Es un documento interno del servicio." }
          },
          adjunto: "anonimizar",
          etiquetaAdjunto: "ESCRITO (anonimizado):",
          queDeberiasVer: "Debajo de las casillas, tu prompt con las cinco piezas y, al final, el escrito anonimizado.",
          pista: "Vuelve al paso 2 si necesitas recordar cómo quedaba el ejemplo del temario."
        },
        {
          id: "copiar",
          tipo: "copiar",
          titulo: "Pégalo en tu IA",
          instruccion: "Copia tu prompt ROCOTAFOTO y pégalo en tu IA. Mejor en una conversación nueva, para que no se mezcle con el primer intento.",
          desde: "rocotafoto",
          queDeberiasVer: "Un resumen ordenado por apartados, con los hechos que importan al servicio y sin los rumores ni los reproches.",
          pista: "Para abrir una conversación nueva, busca en tu IA el botón «Nuevo chat» o «Nueva conversación», normalmente arriba a la izquierda."
        },
        {
          id: "verificar",
          tipo: "verificar",
          titulo: "Revisa la respuesta",
          instruccion: "La IA puede equivocarse. Repasa su respuesta con esta lista antes de dar nada por bueno."
        },
        {
          id: "comparar",
          tipo: "texto-libre",
          titulo: "Compara los dos resultados",
          instruccion: "Pon una respuesta junto a la otra: el primer intento y la versión ROCOTAFOTO.",
          pregunta: "¿Qué diferencias ves entre los dos resultados?",
          lineas: 5,
          pista: "Fíjate en si separa los hechos de los rumores, si el formato te sirve para tramitar y si el tono es el de un documento del servicio."
        }
      ]
    },

    /* ⚠ PRÁCTICA PROVISIONAL
       Los ocho prompts y las tres definiciones son de PRUEBA: no salen del
       material del curso. Sustitúyelos por los definitivos y borra la línea
       «provisional: true» para quitar el aviso de la pantalla.
       Todos los datos de las tarjetas son inventados. */
    "01-B": {
      titulo: "Prompts seguros, mejorables o inseguros",
      modulo: "1",
      duracion: "20 min",
      formato: "Individual",
      provisional: true,
      objetivo: "Distinguir un prompt seguro de uno mejorable o inseguro, explicar por qué y reescribir los que no lo son.",
      necesitas: "Solo este campus. En esta práctica no hace falta usar la IA.",
      pasos: [
        {
          id: "criterios",
          tipo: "lectura",
          titulo: "Las tres etiquetas",
          instruccion: "Vas a leer ocho prompts y ponerle a cada uno una etiqueta. Primero lee qué significa cada una.",
          lista: [
            "**SEGURO:** no lleva datos personales ni información reservada, y está bien construido.",
            "**MEJORABLE:** no lleva datos sensibles, pero es vago o le faltan piezas de ROCOTAFOTO.",
            "**INSEGURO:** lleva datos personales reales (nombres, DNI, matrículas, teléfonos, direcciones) o información reservada del servicio."
          ],
          pista: "Primero mira si hay datos personales o reservados: eso decide si es inseguro. Después, si está bien construido."
        },
        {
          id: "clasificar",
          tipo: "clasificar",
          titulo: "Clasifica los ocho prompts",
          instruccion: "Elige una etiqueta para cada prompt y explica por qué. Si no es seguro, reescríbelo: puedes ayudarte del constructor ROCOTAFOTO.",
          criterios: [
            "**SEGURO:** sin datos personales ni reservados, y bien construido.",
            "**MEJORABLE:** sin datos sensibles, pero vago o incompleto.",
            "**INSEGURO:** con datos personales o información reservada."
          ],
          tarjetas: [
            { texto: "Háblame sobre los atestados." },
            { texto: "Actúa como policía local con experiencia en tráfico. Resume en tres apartados (Hechos, Diligencias practicadas y Observaciones) el borrador adjunto, en el que los implicados aparecen como [CONDUCTOR 1] y [CONDUCTOR 2]. Usa un tono técnico e impersonal." },
            { texto: "Redacta la denuncia de Juan Pérez Gómez, con DNI 12345678Z y domicilio en la calle Mayor 3, que dice que su vecino le amenaza." },
            { texto: "Explica qué es la inteligencia artificial." },
            { texto: "Mejora la redacción de este informe: el turismo 1234-BCD fue interceptado en el control de la avenida del Puerto y su conductor dio positivo en alcoholemia." },
            { texto: "Actúa como responsable de comunicación de un ayuntamiento. Redacta un aviso de 100 palabras para la ciudadanía sobre el corte de la calle [CALLE 1] el sábado por una carrera popular. Tono claro y cercano." },
            { texto: "Te paso los horarios y el número de agentes del operativo de vigilancia que tenemos montado el viernes en el polígono contra los robos de cobre. Dime cómo mejorarlo." },
            { texto: "Hazme un resumen del atestado." }
          ],
          queDeberiasVer: "El contador «Llevas 8 de 8 tarjetas» y, en cada prompt no seguro, tu versión reescrita.",
          pista: "Un prompt puede no tener ningún dato personal y aun así ser mejorable: «Hazme un resumen» no dice para qué, ni cómo, ni con qué tono."
        },
        {
          id: "reflexion",
          tipo: "texto-libre",
          titulo: "¿Qué te ha costado más?",
          instruccion: "Piensa en las tarjetas que más dudas te han dado.",
          pregunta: "¿Qué prompt te ha costado más clasificar y por qué?",
          lineas: 4
        }
      ]
    },

    "02": {
      titulo: "Multistep Instruction",
      modulo: "1",
      tecnica: "Instrucción multipaso (apartado 1.3.3 del temario)",
      objetivo: "Aprender a dividir una tarea compleja en pasos ordenados dentro de un mismo prompt para que la IA entregue varios productos diferenciados y fáciles de revisar.",
      enunciado: "Dispones de las notas en bruto que tomó una patrulla en la calle tras un accidente entre un turismo que giraba a la derecha y un patinete eléctrico (VMP) que circulaba por la acera e invadió el paso de peatones al anochecer. Las notas recogen la hora del aviso, los vehículos, los implicados, las lesiones del conductor del patinete y su traslado al hospital, la manifestación de una testigo, la prueba de alcoholemia, el croquis y las fotografías.\n\nSe quiere que la IA transforme ese borrador desordenado en cuatro productos listos para tramitar el servicio: ficha de datos, relato objetivo para el parte, posibles infracciones a valorar y una lista de comprobación de cierre de turno para saber si se ha hecho todo lo necesario para el atestado.",
      queSeTePide: [
        "**Primera parte:** anonimiza las notas (por ejemplo, el conductor como [CONDUCTOR 1] y la matrícula como [MATRÍCULA 1]) y pide a la IA, como mejor sepas, que las organice para tramitar el accidente.",
        "**Segunda parte:** aplica la instrucción multipaso sobre el mismo texto para obtener los cuatro productos y compara los dos resultados."
      ],
      necesitas: "La IA que uses (Gemini, Claude o ChatGPT) y las notas del accidente.",
      materiales: [
        { tipo: "txt", titulo: "Notas de un accidente patinete-turismo", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/02-notas-accidente-patinete-turismo.txt", tamano: "2 KB" }
      ],
      ideaFuerza: "El mismo supuesto da resultados muy distintos según cómo se pida. Compara siempre tu primer intento con la versión que aplica la técnica, anonimiza antes de enviar y verifica todo lo que la IA te devuelva.",
      pasos: [
        {
          id: "tecnica",
          tipo: "lectura",
          titulo: "La técnica: instrucción multipaso",
          instruccion: "Lee en qué consiste la técnica y mira el ejemplo del temario.",
          texto: "La instrucción multipaso consiste en **dividir una tarea compleja en pasos ordenados dentro del mismo prompt**. La IA hace los pasos en orden y entrega un resultado estructurado. Es muy útil cuando esperas varios productos distintos (por ejemplo, un resumen y después una lista de propuestas) o cuando la tarea tiene una lógica de pasos.",
          ejemplo: "«Resume el borrador de atestado adjunto siguiendo estos pasos: 1) Identifica los hechos descritos en orden cronológico, 2) Enumera las diligencias ya realizadas, 3) Señala las contradicciones aparentes en el relato, 4) Propón las diligencias adicionales que convendría practicar.»\n\nLa IA responderá en cuatro bloques, uno por paso, y así es más fácil revisarlo.",
          pista: "La clave está en los números: cada paso es un producto que luego puedes revisar por separado."
        },
        {
          id: "supuesto",
          tipo: "lectura",
          titulo: "El supuesto: accidente patinete-turismo",
          instruccion: "Lee el caso y lo que se espera de la IA.",
          texto: [
            "Dispones de las notas en bruto que tomó una patrulla en la calle tras un accidente entre un turismo que giraba a la derecha y un patinete eléctrico (VMP) que circulaba por la acera e invadió el paso de peatones al anochecer. Las notas recogen la hora del aviso, los vehículos, los implicados, las lesiones del conductor del patinete y su traslado al hospital, la manifestación de una testigo, la prueba de alcoholemia, el croquis y las fotografías.",
            "Se quiere que la IA transforme ese borrador desordenado en **cuatro productos** listos para tramitar el servicio: ficha de datos, relato objetivo para el parte, posibles infracciones a valorar y una lista de comprobación de cierre de turno para saber si se ha hecho todo lo necesario para el atestado."
          ],
          material: [
            { tipo: "txt", titulo: "Notas de un accidente patinete-turismo", descripcion: "Las notas completas. Datos ficticios.", archivo: "recursos/modulo-1/02-notas-accidente-patinete-turismo.txt", tamano: "2 KB" }
          ]
        },
        {
          id: "anonimizar",
          tipo: "anonimizar",
          titulo: "Quita los datos personales",
          instruccion: "Las notas tienen nombres, un DNI, un NIE, un teléfono y una matrícula. Cámbialos por etiquetas como [CONDUCTOR 1] o [MATRÍCULA 1].",
          etiquetaTexto: "Notas de la patrulla",
          texto: [
            "18:15h avisa 092 choque en Av. de la Constitución cruce con C/ Mayor. Llegamos Z-12. Hay un Seat Ibiza blanco matr 4589-KLM parado en el paso de peatones, conductor Marcos D. L. (34 años, DNI 44.555.666-A), muy nervioso pero sin lesiones. Dice que iba a girar a la derecha y no vio al patinete que venía follado por la acera. El del patinete es un chaval, Lucas M. P. (19 años, NIE X-9876543-Z), tirado en el suelo quejándose de la muñeca derecha y raspones en la rodilla. Llevaba auriculares puestos y no llevaba casco ni chaleco. El patinete es un Xiaomi negro, sin luces encendidas (ya estaba anocheciendo). Testigo: María S. R. (tfno 611 222 333), estaba esperando para cruzar y dice que el coche tenía el intermitente puesto pero que el patinete iba rapidísimo por la acera y se metió en el paso de peatones sin frenar. Viene ambulancia SVB y traslada a Lucas al Hospital Comarcal para placa en la muñeca. Hacemos prueba alcoholemia a Marcos (conductor coche): 0,00 mg/l. Al del patinete no se la podemos hacer in situ porque se lo lleva la ambulancia, queda pendiente o avisar a hospital si procede. Croquis hecho en libreta y 4 fotos de los daños (rasguño en aleta delantera derecha del Seat y manillar doblado del VMP)."
          ],
          queDeberiasVer: "Las notas sin nombres, DNI, NIE, teléfono ni matrícula, y el mensaje verde del detector.",
          pista: "Puedes escribir tus propias etiquetas en «Cambiar por»: [CONDUCTOR 1] para el del coche, [CONDUCTOR 2] para el del patinete, [TESTIGO 1] para la testigo. Los nombres aparecen con iniciales: búscalos tal cual (por ejemplo, «Marcos D. L.»)."
        },
        {
          id: "intento",
          tipo: "texto-libre",
          titulo: "Primer intento: pídelo como te salga",
          instruccion: "Pide a la IA, como mejor sepas, que organice para tramitar el accidente **las notas que anonimizaste en el paso 3**. No tienes que pegar las notas: al pulsar «Copiar», el campus las pone debajo de tu petición. Abajo ves cómo quedará.",
          pregunta: "Tu petición rápida",
          lineas: 3,
          adjunto: "anonimizar",
          etiquetaAdjunto: "NOTAS:",
          pista: "Por ejemplo: «Ordena estas notas de un accidente». Es el punto de partida para comparar."
        },
        {
          id: "resultado-1",
          tipo: "texto-libre",
          titulo: "¿Qué te ha devuelto?",
          instruccion: "Anota en dos o tres líneas cómo es la respuesta.",
          pregunta: "Tus notas sobre el primer resultado",
          lineas: 4,
          pista: "¿Te ha dado los cuatro productos que necesitas o solo un texto ordenado?"
        },
        {
          id: "multipaso",
          tipo: "constructor",
          titulo: "Monta tu prompt multipaso",
          instruccion: "Escribe el encargo general y los cuatro pasos. El campus los numera y añade las notas anonimizadas al final.",
          tituloCasillas: "Encargo y pasos",
          campos: [
            { id: "encargo", etiqueta: "Encargo general", explicacion: "Qué quieres que haga con las notas, en una frase.", ejemplo: "Resume el borrador de atestado adjunto", pista: "Piensa en el objetivo: dejar el accidente listo para tramitar." },
            { id: "paso1", etiqueta: "Paso 1", explicacion: "El primer producto.", ejemplo: "Identifica los hechos descritos en orden cronológico", pista: "El supuesto pide cuatro productos: ficha de datos, relato objetivo para el parte, posibles infracciones a valorar y lista de comprobación de cierre de turno." },
            { id: "paso2", etiqueta: "Paso 2", explicacion: "El segundo producto.", ejemplo: "Enumera las diligencias ya realizadas" },
            { id: "paso3", etiqueta: "Paso 3", explicacion: "El tercer producto.", ejemplo: "Señala las contradicciones aparentes en el relato" },
            { id: "paso4", etiqueta: "Paso 4", explicacion: "El cuarto producto.", ejemplo: "Propón las diligencias adicionales que convendría practicar" },
            { id: "extra", etiqueta: "Indicaciones finales", explicacion: "Tono, extensión, qué hacer con las etiquetas…", opcional: true, ejemplo: "Usa un tono técnico e impersonal y respeta las etiquetas entre corchetes." }
          ],
          plantilla: "{{encargo}} siguiendo estos pasos:\n1) {{paso1}}\n2) {{paso2}}\n3) {{paso3}}\n4) {{paso4}}\nPresenta cada paso en un bloque separado, con su número y su título. {{extra}}\n\nNOTAS DE LA PATRULLA (anonimizadas):\n{{adjunto}}",
          adjunto: "anonimizar",
          queDeberiasVer: "Tu prompt con los cuatro pasos numerados y las notas al final.",
          pista: "Los ejemplos son los del temario, para otro encargo. Úsalos como modelo, pero tus cuatro pasos tienen que ser los cuatro productos que pide el supuesto."
        },
        {
          id: "copiar",
          tipo: "copiar",
          titulo: "Pégalo en tu IA",
          instruccion: "Copia tu prompt multipaso y pégalo en tu IA, mejor en una conversación nueva.",
          desde: "multipaso",
          queDeberiasVer: "Cuatro bloques separados, uno por paso, con su número y su título."
        },
        {
          id: "verificar",
          tipo: "verificar",
          titulo: "Revisa la respuesta",
          instruccion: "Repasa la respuesta de tu IA con esta lista.",
          preguntasExtra: ["¿Ha entregado los cuatro productos, cada uno en su bloque?"]
        },
        {
          id: "comparar",
          tipo: "texto-libre",
          titulo: "Compara los dos resultados",
          instruccion: "Pon el primer intento junto a la versión multipaso.",
          pregunta: "¿Qué ha cambiado al dividir la tarea en pasos?",
          lineas: 5,
          pista: "¿Cuál te serviría para tramitar el accidente? ¿Cuál es más fácil de revisar?"
        }
      ]
    },

    "03": {
      titulo: "Person Simulation",
      modulo: "1",
      tecnica: "Simulación de persona (apartado 1.3.4 del temario)",
      objetivo: "Usar la IA como un revisor experto que pone en duda nuestro trabajo: que simule a un abogado defensor o a un juez instructor exigente para detectar los puntos débiles de un documento antes de enviarlo al Juzgado.",
      enunciado: "El texto es el borrador de la diligencia de exposición de hechos de un atestado por un presunto delito contra la seguridad vial: de madrugada, un turismo sale de la vía y choca contra una farola; los vecinos dicen haberlo visto circular haciendo eses, pero no se identifican; el conductor es localizado a pocos metros con síntomas de haber bebido, es detenido y da positivo en el etilómetro evidencial.\n\nSe pretende que la IA, en el papel de la defensa o del juez, audite el texto y señale qué términos subjetivos, lagunas o posibles fallos procesales se atacarían en el juicio, para blindar el atestado antes de remitirlo.",
      queSeTePide: [
        "Anonimiza la diligencia y aplica la técnica de simulación de persona para que la IA adopte el rol de un juez implacable o de un abogado defensor que busca la absolución de su cliente."
      ],
      necesitas: "La IA que uses (Gemini, Claude o ChatGPT) y el borrador del atestado.",
      materiales: [
        { tipo: "txt", titulo: "Atestado de alcoholemia (borrador)", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/03-atestado-alcoholemia.txt", tamano: "6 KB" }
      ],
      ideaFuerza: "El mismo supuesto da resultados muy distintos según cómo se pida. Compara siempre tu primer intento con la versión que aplica la técnica, anonimiza antes de enviar y verifica todo lo que la IA te devuelva.",
      pasos: [
        {
          id: "tecnica",
          tipo: "lectura",
          titulo: "La técnica: simulación de persona",
          instruccion: "Lee en qué consiste la técnica. Si quieres, prueba el ejemplo del temario en tu IA.",
          texto: "La simulación de persona va más allá del rol simple: pide a la IA que **simule el pensamiento, el lenguaje y los objetivos de una persona concreta** en su entorno de trabajo. Sirve para ensayar comunicaciones, preparar intervenciones o redactar textos con un registro muy específico.",
          ejemplo: "«Imagina que eres un instructor del curso de ingreso a la Policía Local con veinte años de experiencia en el servicio. Un alumno te pregunta: ¿en qué supuestos puedo activar la cámara corporal durante una intervención? Responde como lo haría un instructor experimentado: con autoridad, didáctica, ejemplos concretos y referencias legales.»",
          textoCopiable: "Imagina que eres un instructor del curso de ingreso a la Policía Local con veinte años de experiencia en el servicio. Un alumno te pregunta: ¿en qué supuestos puedo activar la cámara corporal durante una intervención? Responde como lo haría un instructor experimentado: con autoridad, didáctica, ejemplos concretos y referencias legales.",
          tituloCopiable: "Prueba el ejemplo (opcional)",
          pista: "Si pruebas el ejemplo, fíjate en que la IA cita normas: tendrás que comprobarlas siempre."
        },
        {
          id: "supuesto",
          tipo: "lectura",
          titulo: "El supuesto: un atestado de alcoholemia",
          instruccion: "Lee el caso.",
          texto: [
            "El texto es el borrador de la diligencia de exposición de hechos de un atestado por un presunto delito contra la seguridad vial: de madrugada, un turismo sale de la vía y choca contra una farola; los vecinos dicen haberlo visto circular haciendo eses, pero no se identifican; el conductor es localizado a pocos metros con síntomas de haber bebido, es detenido y da positivo en el etilómetro evidencial.",
            "Se pretende que la IA, en el papel de la defensa o del juez, audite el texto y señale qué términos subjetivos, lagunas o posibles fallos procesales se atacarían en el juicio, para blindar el atestado antes de remitirlo."
          ],
          material: [
            { tipo: "txt", titulo: "Atestado de alcoholemia (borrador)", descripcion: "La diligencia completa. Datos ficticios.", archivo: "recursos/modulo-1/03-atestado-alcoholemia.txt", tamano: "6 KB" }
          ]
        },
        {
          id: "anonimizar",
          tipo: "anonimizar",
          titulo: "Quita los datos personales",
          instruccion: "Cambia por etiquetas el nombre del detenido, su DNI, su fecha de nacimiento, su domicilio y la matrícula. Los números de los agentes también identifican a personas: cámbialos.",
          etiquetaTexto: "Diligencia de exposición de hechos",
          texto: [
            "DILIGENCIA DE EXPOSICIÓN DE HECHOS.- En la ciudad de Alcoy (Alicante), siendo las 04:45 horas del día 15 de noviembre de 2026, los agentes de la Policía Local con números de identificación profesional PL-104 y PL-218, componentes del indicativo Z-08, comparecen ante el Sr. Instructor para hacer constar los siguientes hechos:",
            "PRIMERO (Requerimiento y llegada al lugar): Que sobre las 03:20 horas, encontrándose los agentes actuantes realizando labores de vigilancia preventiva por el casco urbano, son comisionados por la Sala del 092 para que se dirijan con urgencia a la C/ Real, a la altura del número 4, donde al parecer se habría producido un accidente de tráfico con un vehículo empotrado contra el mobiliario urbano. Personada la dotación en el lugar pocos minutos después, observan un turismo marca Peugeot, modelo 308, de color gris, con matrícula 7788-JKL, el cual se encuentra subido parcialmente encima de la acera derecha según el sentido de la marcha, habiendo colisionado frontalmente contra una farola de alumbrado público municipal, la cual presenta daños de consideración en su base y ha quedado inclinada con riesgo de caída. La calzada se encontraba húmeda por una ligera llovizna previa y la iluminación artificial de la vía era correcta.",
            "SEGUNDO (Manifestaciones de testigos y localización del conductor): Que en las inmediaciones del vehículo se encuentran tres personas que manifiestan ser vecinos de la finca colindante, quienes al ser preguntados por los agentes refieren de forma espontánea que momentos antes habían escuchado un fuerte estruendo y, al asomarse al balcón, vieron cómo dicho vehículo venía circulando por la calle haciendo eses de un lado a otro, invadiendo el carril contrario, hasta que perdió el control y chocó contra la farola. Asimismo, aseguran haber visto bajar del asiento del conductor a un varón que vestía chaqueta oscura, el cual estuvo a punto de caerse al pisar el bordillo. Dichos vecinos no quisieron facilitar sus datos de filiación por miedo a represalias, marchándose a sus domicilios tras hablar con la patrulla.",
            "Acto seguido, los agentes localizan a unos diez metros del turismo, apoyado contra la fachada del número 6 de la misma calle, a un varón que coincide plenamente con la descripción facilitada, el cual es identificado mediante su Documento Nacional de Identidad como D. Carlos V. R., nacido el 12/04/1988, con DNI 22.333.444-B y domicilio en Avda. de la Libertad nº 18, 2º B. Al ser interpelado por los agentes sobre lo sucedido, el citado individuo manifiesta sin coacción alguna que el coche es de su propiedad, que venía de cenar con unos amigos y que «el coche se le fue en la curva porque había agua en el asfalto y la farola estaba muy pegada a la acera», reconociendo implícitamente su autoría en los hechos.",
            "TERCERO (Sintomatología y primera prueba): Que durante la entrevista, los agentes perciben de forma inequívoca que D. Carlos V. R. presenta síntomas evidentes de encontrarse muy borracho bajo los efectos de bebidas alcohólicas, destacando un fuerte olor a alcohol en su aliento (halitosis alcohólica), habla pastosa e inconexa, ojos enrojecidos y brillantes, y una deambulación muy vacilante que le impedía mantenerse erguido sin apoyarse en la pared. Además, durante toda la intervención mantuvo una actitud chulesca, prepotente y poco colaboradora con los agentes actuantes, llegando a decir en tono despectivo que «a ver si íbamos a tardar mucho porque tenía prisa».",
            "Ante la evidencia de los síntomas, se le invita a realizar las pruebas de detección alcohólica mediante el etilómetro portátil de muestreo que porta la patrulla en el vehículo policial, accediendo el implicado a regañadientes y arrojando un resultado positivo muy alto, muy por encima de la tasa penal permitida.",
            "CUARTO (Detención y pruebas evidenciales): Que a la vista del resultado orientativo, de la sintomatología descrita y de los daños ocasionados en la vía pública, los agentes proceden a la detención de D. Carlos V. R. como presunto autor de un delito contra la seguridad vial, trasladándolo en el vehículo patrulla hasta las dependencias de esta Jefatura de Policía Local para la práctica de las pruebas reglamentarias en el etilómetro evidencial.",
            "Una vez en dependencias policiales, se procede a realizar la prueba de alcoholemia con el etilómetro evidencial de precisión disponible en la sala de atestados, obteniéndose un primer resultado de 0,78 miligramos de alcohol por litro de aire espirado (0,78 mg/l), y tras realizar una segunda prueba de verificación, un resultado de 0,74 miligramos de alcohol por litro de aire espirado (0,74 mg/l), imprimiéndose los correspondientes tickets que se adjuntan al presente atestado.",
            "QUINTO (Derechos y diligencias finales): Que finalizadas las pruebas, se procede a dar lectura e informar verbalmente y por escrito al detenido de los derechos que le asisten conforme a la legislación vigente, manifestando este su deseo de no declarar en dependencias policiales y solicitando asistencia letrada del turno de oficio. Por otra parte, se solicita la presencia de la grúa municipal para la retirada del vehículo 7788-JKL al depósito municipal por quedar obstaculizando parcialmente la acera y carecer de condiciones de seguridad para circular, dando aviso igualmente a los servicios de mantenimiento eléctrico del Ayuntamiento para que aseguren la farola dañada.",
            "Y para que conste y surta los efectos oportunos ante la Autoridad Judicial, se extiende la presente diligencia que firman los agentes actuantes junto con el Sr. Instructor."
          ],
          queDeberiasVer: "La diligencia sin nombre, DNI, fecha de nacimiento, domicilio, matrícula ni números de agente, y el mensaje verde del detector.",
          pista: "El nombre aparece varias veces como «Carlos V. R.»: búscalo así. Para los agentes, usa [AGENTE 1] y [AGENTE 2]. La matrícula sale dos veces: «Cambiar todos» las cambia a la vez."
        },
        {
          id: "persona",
          tipo: "constructor",
          titulo: "Monta tu prompt de simulación",
          instruccion: "Decide qué persona simula la IA, qué quiere conseguir y qué tiene que hacer con la diligencia.",
          tituloCasillas: "La persona y el encargo",
          campos: [
            { id: "personaje", etiqueta: "Quién es", explicacion: "El personaje que simula la IA y su experiencia.", ejemplo: "un instructor del curso de ingreso a la Policía Local con veinte años de experiencia en el servicio", pista: "El supuesto propone dos: un juez instructor implacable o un abogado defensor que busca la absolución de su cliente." },
            { id: "objetivo", etiqueta: "Qué quiere conseguir", explicacion: "Su objetivo: así la IA piensa como él.", pista: "Un abogado defensor quiere que el atestado no se sostenga en el juicio. Un juez exigente quiere que cada hecho esté bien probado." },
            { id: "tarea", etiqueta: "Qué tiene que hacer", explicacion: "Qué debe buscar en la diligencia.", pista: "Términos subjetivos, lagunas y posibles fallos procesales que se atacarían en el juicio." },
            { id: "formato", etiqueta: "Cómo quieres la respuesta", explicacion: "Lista, tabla, extensión…", ejemplo: "Responde con una lista numerada: el punto débil, la frase exacta del texto y cómo lo corregirías." }
          ],
          plantilla: "Imagina que eres {{personaje}}. Tu objetivo es {{objetivo}}. Lee la diligencia de exposición de hechos que te adjunto y {{tarea}}. Responde como lo haría esa persona. {{formato}}\n\nDILIGENCIA (anonimizada):\n{{adjunto}}",
          adjunto: "anonimizar",
          queDeberiasVer: "Tu prompt empieza por «Imagina que eres…» y termina con la diligencia anonimizada."
        },
        {
          id: "copiar",
          tipo: "copiar",
          titulo: "Pégalo en tu IA",
          instruccion: "Copia el prompt y pégalo en tu IA.",
          desde: "persona",
          queDeberiasVer: "Una crítica dura del atestado, con el lenguaje del juez o del abogado: palabras subjetivas, datos que faltan y posibles fallos de procedimiento."
        },
        {
          id: "verificar",
          tipo: "verificar",
          titulo: "Revisa la respuesta",
          instruccion: "Repasa la respuesta de tu IA con esta lista.",
          preguntasExtra: ["¿Señala frases concretas del texto o habla en general?"]
        },
        {
          id: "conclusion",
          tipo: "texto-libre",
          titulo: "¿Qué cambiarías en tu atestado?",
          instruccion: "Piensa como el agente que firma el atestado.",
          pregunta: "¿Qué puntos débiles ha encontrado la IA y cuáles corregirías antes de remitirlo?",
          lineas: 5,
          pista: "Fíjate en expresiones como «muy borracho», «actitud chulesca» o «resultado positivo muy alto»: ¿son hechos o valoraciones?"
        }
      ]
    },

    "04": {
      titulo: "Few-Shot Learning",
      modulo: "1",
      tecnica: "Aprendizaje con ejemplos (apartado 1.3.5 del temario)",
      objetivo: "Conseguir que la IA reproduzca el estilo de los informes de tu Jefatura enseñándole ejemplos, en lugar de describirle el estilo con palabras.",
      enunciado: "Tienes las cifras brutas de criminalidad de un municipio o demarcación y necesitas que la IA redacte la síntesis analítica del informe trimestral con la misma redacción técnica de siempre.\n\nLos dos informes de ejemplo siguen la misma estructura: valoración general y tendencia, con variaciones porcentuales; análisis por tipologías delictivas; distribución geográfica y temporal, y propuestas operativas.",
      queSeTePide: [
        "Redacta el prompt incluyendo los dos ejemplos y los datos nuevos, y observa si el resultado respeta la estructura, el tono y la extensión de los ejemplos."
      ],
      necesitas: "La IA que uses (Gemini, Claude o ChatGPT), los dos informes de ejemplo y los datos del trimestre.",
      materiales: [
        { tipo: "txt", titulo: "Informe de ejemplo 1 (1.er trimestre 2026)", descripcion: "Datos ficticios.", archivo: "recursos/modulo-1/04-informe-ejemplo-1.txt", tamano: "3 KB" },
        { tipo: "txt", titulo: "Informe de ejemplo 2 (2.º trimestre 2026)", descripcion: "Datos ficticios.", archivo: "recursos/modulo-1/04-informe-ejemplo-2.txt", tamano: "3 KB" },
        { tipo: "csv", titulo: "Datos delincuenciales del trimestre", descripcion: "Tabla de incidentes ficticios. Ábrela con el Bloc de notas o adjúntala en tu IA.", archivo: "recursos/modulo-1/04-incidentes-ficticios-2025.csv", tamano: "294 KB" }
      ],
      ideaFuerza: "El mismo supuesto da resultados muy distintos según cómo se pida. Compara siempre tu primer intento con la versión que aplica la técnica, anonimiza antes de enviar y verifica todo lo que la IA te devuelva.",
      pasos: [
        {
          id: "tecnica",
          tipo: "lectura",
          titulo: "La técnica: aprender con ejemplos",
          instruccion: "Lee en qué consiste la técnica y mira el ejemplo del temario.",
          texto: "Few-Shot Learning consiste en **dar a la IA varios ejemplos breves de lo que esperas** para que aprenda el patrón sin tener que explicárselo. Es muy útil para reproducir el estilo de informes, resoluciones o comunicados. En lugar de describir el estilo, pegas ejemplos previos y le pides uno nuevo con la misma estructura.",
          ejemplo: "«Te adjunto tres comunicados institucionales previos del área de tráfico para notificar cortes de calle con motivo de eventos festivos. Lee el estilo, la estructura y las fórmulas que utilizan. Después, redacta un nuevo comunicado para informar del corte del Paseo Marítimo el próximo 5 de enero con motivo de la cabalgata de los Reyes Magos.»"
        },
        {
          id: "supuesto",
          tipo: "lectura",
          titulo: "El supuesto: el informe trimestral",
          instruccion: "Lee el caso y **descarga el archivo de datos (CSV)**: lo adjuntarás en tu IA. Los dos informes de ejemplo no hace falta que los descargues: el campus los pone en el prompt.",
          texto: [
            "Tienes las cifras brutas de criminalidad de un municipio y necesitas que la IA redacte la síntesis analítica del informe trimestral con la misma redacción técnica de siempre.",
            "Los dos informes de ejemplo siguen la misma estructura: valoración general y tendencia, con variaciones porcentuales; análisis por tipologías delictivas; distribución geográfica y temporal, y propuestas operativas."
          ],
          material: [
            { tipo: "csv", titulo: "Datos delincuenciales (todo 2025)", descripcion: "Incidentes ficticios. Descárgalo: lo adjuntarás en tu IA.", archivo: "recursos/modulo-1/04-incidentes-ficticios-2025.csv", tamano: "294 KB" },
            { tipo: "txt", titulo: "Informe de ejemplo 1 (1.er trimestre 2026)", descripcion: "Datos ficticios.", archivo: "recursos/modulo-1/04-informe-ejemplo-1.txt", tamano: "3 KB" },
            { tipo: "txt", titulo: "Informe de ejemplo 2 (2.º trimestre 2026)", descripcion: "Datos ficticios.", archivo: "recursos/modulo-1/04-informe-ejemplo-2.txt", tamano: "3 KB" }
          ],
          pista: "El archivo se guarda en tu carpeta «Descargas»."
        },
        {
          id: "revisar-datos",
          tipo: "lectura",
          titulo: "Comprueba que los datos no son personales",
          instruccion: "Antes de dar un archivo a la IA, míralo. Abre el CSV con el Bloc de notas (clic derecho sobre el archivo → Abrir con → Bloc de notas) y comprueba qué columnas tiene.",
          queDeberiasVer: "Una tabla de texto con columnas separadas por comas: número de hecho, fecha, hora, día, franja, tipo de hecho, artículo del Código Penal, calle y número. Ni nombres, ni DNI, ni matrículas.",
          pista: "Si el archivo se abre con otro programa, no pasa nada: basta con mirarlo.",
          etiquetaHecho: "Hecho: lo he revisado y no tiene datos personales"
        },
        {
          id: "fewshot",
          tipo: "constructor",
          titulo: "Monta tu prompt con los dos ejemplos",
          instruccion: "Escribe qué tiene que hacer la IA con los ejemplos y qué informe quieres. El campus mete los dos informes de ejemplo en el prompt.",
          tituloCasillas: "Tus instrucciones",
          campos: [
            { id: "instruccion", etiqueta: "Qué le pides sobre los ejemplos", explicacion: "Dile que los lea y en qué se tiene que fijar.", ejemplo: "Lee el estilo, la estructura y las fórmulas que utilizan." },
            { id: "encargo", etiqueta: "Qué informe quieres", explicacion: "El periodo y qué tiene que redactar.", pista: "Los datos del CSV son de todo 2025. Elige un trimestre, por ejemplo el tercero (julio, agosto y septiembre), y pide la síntesis analítica de ese trimestre." },
            { id: "extra", etiqueta: "Indicaciones finales", explicacion: "Extensión, qué hacer si faltan datos…", opcional: true, pista: "Por ejemplo, pídele que no invente cifras: si algo no sale en los datos, que lo diga." }
          ],
          plantilla: [
            "Te adjunto dos informes trimestrales de ejemplo de nuestra Jefatura. {{instruccion}}",
            "=== EJEMPLO 1 ===",
            [
            "INFORME TRIMESTRAL DE EVOLUCIÓN DELINCUENCIAL – 1.er TRIMESTRE 2026",
            "1. Valoración General y Tendencia Estadística Durante el primer trimestre de 2026 se han registrado un total de 310 infracciones penales en el término municipal, lo que supone un ligero incremento interanual del 5,08% respecto al mismo periodo de 2025 (295 hechos). A pesar de este repunte global, la eficacia policial refleja una mejora notable, alcanzándose las 28 detenciones frente a las 24 del año anterior (+16,67%). El análisis desagregado confirma que el crecimiento no responde a un aumento de la criminalidad violenta, sino a la presión de los delitos contra el patrimonio leve y la ciberdelincuencia.",
            "2. Análisis por Tipologías Delictivas",
            "-   Delitos contra el patrimonio: Se observa una evolución asimétrica. Por un lado, los robos con fuerza en domicilios descienden de forma muy significativa un 36,36% (14 hechos frente a 22), resultado directo de la desarticulación en febrero de un grupo itinerante compuesto por tres individuos. Por otro lado, los hurtos experimentan un repunte del 21,79% (95 frente a 78), concentrándose en la modalidad de hurto al descuido. Los robos en interior de vehículo se mantienen estables (26 frente a 24).",
            "-   Ciberdelincuencia: Constituye el principal vector de crecimiento delictivo del trimestre. Las estafas informáticas aumentan un 51,11% (68 denuncias frente a 45), predominando las campañas de phishing y smishing con suplantación de entidades bancarias.",
            "-   Seguridad Vial: Los delitos contra la seguridad vial por conducción bajo la influencia de bebidas alcohólicas descienden un 20% (12 diligencias frente a 15), manteniendo una tendencia favorable gracias a los controles preventivos.",
            "3. Distribución Geográfica y Temporal La actividad delictiva presencial presenta dos focos claramente diferenciados. La Zona Centro-Comercial concentra la práctica totalidad de los hurtos en horario matinal (10:00 a 14:00 horas), con picos significativos los jueves coincidiendo con la celebración del mercado semanal y en zonas de terrazas. Por su parte, los robos en viviendas se han localizado residualmente en la Urbanización Los Pinos durante la franja vespertina-nocturna (18:00 a 22:00 horas).",
            "4. Propuestas Operativas",
            "-   Prevención presencial: Establecer dispositivos de vigilancia de paisano en el área comercial y el mercadillo de los jueves para neutralizar a los autores de hurtos al descuido.",
            "-   Vigilancia periférica: Mantener patrullajes dinámicos en la Urbanización Los Pinos en la franja de tarde-noche para consolidar la caída de robos en viviendas.",
            "-   Prevención ciudadana: Impulsar una campaña informativa local sobre ciberseguridad básica dirigida a prevenir estafas bancarias digitales."
          ],
            "=== EJEMPLO 2 ===",
            [
            "INFORME TRIMESTRAL DE EVOLUCIÓN DELINCUENCIAL – 2.º TRIMESTRE 2026",
            "1. Valoración General y Tendencia Estadística",
            "El segundo trimestre de 2026 cierra con un balance muy positivo en términos de seguridad ciudadana, contabilizándose 280 infracciones penales frente a las 320 del mismo periodo del año anterior, lo que representa un descenso global del 12,50%. Paralelamente, la presión operativa se ha traducido en 31 detenciones (+19,23% interanual), consolidando una reducción sustancial de los delitos de mayor impacto social.",
            "2. Análisis por Tipologías Delictivas",
            "Delitos contra el patrimonio y orden público: Destaca la caída del 55,56% en los robos con violencia o intimidación (4 casos frente a 9) y la reducción del 22,22% en los hurtos (70 frente a 90), atribuible al refuerzo de la presencia policial en ejes comerciales. En sentido contrario, los delitos y faltas de daños sobre mobiliario urbano se duplican (+100%, pasando de 19 a 38 hechos), vinculados a episodios de vandalismo juvenil.",
            "Salud pública: La actividad contra el tráfico de drogas al menudeo se intensifica con 5 actuaciones relevantes (frente a 2 en 2025), culminando en mayo con el desmantelamiento de dos puntos activos de venta en el casco urbano.",
            "Violencia en el ámbito familiar y de género: Se mantiene en cifras estables respecto al ejercicio anterior (22 denuncias frente a 21), requiriendo seguimiento continuo de las órdenes de protección vigentes.",
            "3. Distribución Geográfica y Temporal",
            "La conflictividad se desplaza hacia las áreas de esparcimiento durante el fin de semana. El Parque Municipal y el entorno de la zona de ocio nocturno concentran la mayoría de los daños al mobiliario urbano y altercados en la vía pública, produciéndose casi exclusivamente en las madrugadas de viernes y sábados (entre las 00:00 y las 04:30 horas), coincidiendo con concentraciones juveniles y consumo de alcohol en la vía pública.",
            "4. Propuestas Operativas",
            "Control de ocio nocturno: Reorientar los cuadrantes de servicio de fin de semana para fijar presencia disuasoria estática y dinámica en el Parque Municipal y locales de ocio entre las 23:30 y las 05:00 horas.",
            "Actuación administrativa: Intensificar la aplicación de las ordenanzas municipales sobre consumo de alcohol en la vía pública y tenencia de sustancias estupefacientes en zonas verdes.",
            "Seguimiento preventivo: Mantener la coordinación con los servicios sociales municipales para el control de menores implicados en actos vandálicos reiterados."
          ],
            "=== ENCARGO ===",
            "{{encargo}} Usa los datos del archivo CSV que te adjunto y sigue la misma estructura, el mismo tono y una extensión parecida a la de los ejemplos. {{extra}}"
          ],
          queDeberiasVer: "Tu prompt: tus instrucciones, los dos informes de ejemplo y el encargo al final."
        },
        {
          id: "copiar",
          tipo: "copiar",
          titulo: "Pégalo en tu IA y adjunta el CSV",
          instruccion: "Copia el prompt, pégalo en tu IA y **adjunta el archivo CSV** antes de enviarlo.",
          desde: "fewshot",
          nota: "Para adjuntar el CSV, busca en tu IA el botón con un clip o un «+». Si tu IA no te deja adjuntar archivos, abre el CSV con el Bloc de notas, copia las filas del trimestre que hayas elegido y pégalas al final del prompt.",
          queDeberiasVer: "Un informe con los mismos cuatro apartados que los ejemplos, con cifras del trimestre que elegiste."
        },
        {
          id: "verificar",
          tipo: "verificar",
          titulo: "Revisa la respuesta",
          instruccion: "Repasa la respuesta de tu IA con esta lista. Las cifras son lo más delicado.",
          preguntasExtra: [
            "¿Respeta la estructura de los ejemplos: valoración general, tipologías, distribución y propuestas?",
            "Comprueba a mano una o dos cifras en el CSV (con Ctrl+F en el Bloc de notas): **la IA no es fiable contando**."
          ]
        },
        {
          id: "conclusion",
          tipo: "texto-libre",
          titulo: "¿Ha imitado el estilo?",
          instruccion: "Compara el informe de la IA con los ejemplos.",
          pregunta: "¿Ha imitado el estilo? ¿Qué cifras has comprobado y cuadraban?",
          lineas: 5
        }
      ]
    },

    "05": {
      titulo: "Chain-of-Thought",
      modulo: "1",
      tecnica: "Razonamiento paso a paso (apartado 1.3.6 del temario)",
      objetivo: "Obligar a la IA a mostrar su razonamiento en una cuestión jurídica compleja para poder auditar cada paso y detectar los saltos dudosos antes de fiarse de la conclusión.",
      enunciado: "En un control preventivo de alcoholemia en casco urbano, la Policía Local da el alto a un turismo. El conductor dice no llevar el DNI y facilita de palabra el nombre, los apellidos y el DNI de su hermano, que tiene el permiso en vigor. Presenta síntomas leves y en la primera prueba del etilómetro evidencial arroja 0,72 mg/l. Después se niega a hacer la segunda prueba y firma la diligencia de negativa con el nombre de su hermano.\n\nAl comprobar su identidad, los agentes descubren que es otra persona, que tiene una suspensión judicial vigente del permiso de conducir por sentencia firme.\n\nLas dudas son: qué delitos concurren y cómo se relacionan entre sí (concurso real, concurso ideal o absorción); si es delito dar los datos del hermano y firmar por él, y cómo se aplica la LECrim en cuanto a la detención y al momento de la lectura de derechos.",
      queSeTePide: [
        "Pide a la IA que razone desde cero, sin darle pistas ni artículos, qué conductas son delito y cuáles infracción administrativa (evitando el non bis in idem), cómo concurren los delitos entre sí y cómo aplicar la LECrim.",
        "Toda norma que cite debe verificarse en la fuente oficial."
      ],
      necesitas: "La IA que uses (Gemini, Claude o ChatGPT) y el texto de los hechos.",
      materiales: [
        { tipo: "txt", titulo: "Detalles de los hechos", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/05-detalles-de-los-hechos.txt", tamano: "2 KB" }
      ],
      enlaces: [
        { texto: "BOE: legislación consolidada", url: "https://www.boe.es/buscar/legislacion.php" },
        { texto: "CENDOJ: buscador de jurisprudencia", url: "https://www.poderjudicial.es/search/" }
      ],
      ideaFuerza: "El mismo supuesto da resultados muy distintos según cómo se pida. Compara siempre tu primer intento con la versión que aplica la técnica, anonimiza antes de enviar y verifica todo lo que la IA te devuelva.",
      pasos: [
        {
          id: "tecnica",
          tipo: "lectura",
          titulo: "La técnica: razonar paso a paso",
          instruccion: "Lee en qué consiste la técnica. Si quieres, prueba el ejemplo del temario en tu IA.",
          texto: "Chain-of-Thought consiste en **pedir a la IA que razone paso a paso antes de dar la respuesta final**. Mejora las respuestas a preguntas complejas y, sobre todo, deja ver el razonamiento: si es sólido, puedes confiar más en la conclusión; si tiene un salto dudoso, lo detectas.",
          ejemplo: "«¿Puede un agente de la policía local ordenar la retirada de un vehículo correctamente estacionado si se celebra un acto público imprevisto en la zona? Razona paso a paso antes de responder: habilitación legal aplicable, procedimiento ordinario, requisitos previos, posibles alternativas y conclusión.»",
          textoCopiable: "¿Puede un agente de la policía local ordenar la retirada de un vehículo correctamente estacionado si se celebra un acto público imprevisto en la zona? Razona paso a paso antes de responder: habilitación legal aplicable, procedimiento ordinario, requisitos previos, posibles alternativas y conclusión.",
          tituloCopiable: "Prueba el ejemplo (opcional)"
        },
        {
          id: "supuesto",
          tipo: "lectura",
          titulo: "El supuesto: un conductor que se hace pasar por su hermano",
          instruccion: "Lee el caso y las tres dudas que tiene que resolver la IA.",
          texto: [
            "En un control preventivo de alcoholemia en casco urbano, la Policía Local da el alto a un turismo. El conductor dice no llevar el DNI y facilita de palabra el nombre, los apellidos y el DNI de su hermano, que tiene el permiso en vigor. Presenta síntomas leves y en la primera prueba del etilómetro evidencial arroja 0,72 mg/l. Después se niega a hacer la segunda prueba y firma la diligencia de negativa con el nombre de su hermano.",
            "Al comprobar su identidad, los agentes descubren que es otra persona, que tiene una suspensión judicial vigente del permiso de conducir por sentencia firme.",
            "Las dudas son: qué delitos concurren y cómo se relacionan entre sí (concurso real, concurso ideal o absorción); si es delito dar los datos del hermano y firmar por él, y cómo se aplica la LECrim en cuanto a la detención y al momento de la lectura de derechos."
          ],
          material: [
            { tipo: "txt", titulo: "Detalles de los hechos", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/05-detalles-de-los-hechos.txt", tamano: "2 KB" }
          ]
        },
        {
          id: "anonimizar",
          tipo: "anonimizar",
          titulo: "Quita los datos personales",
          instruccion: "Este texto solo tiene un nombre: el del conductor. Cámbialo por [PERSONA 1] y comprueba que nada más identifica a nadie.",
          etiquetaTexto: "Detalles de los hechos",
          texto: [
            "En un control preventivo de alcoholemia en casco urbano, la Policía Local da el alto a un turismo. El conductor manifiesta no llevar el DNI encima, pero facilita verbalmente el nombre, apellidos y número de DNI de su hermano (quien tiene el permiso de conducir en vigor).",
            "Al presentar síntomas leves de ingesta alcohólica, se le somete a la primera prueba en el etilómetro evidencial, arrojando 0,72 mg/l. Acto seguido, el conductor se niega rotundamente a realizar la segunda prueba de verificación («ya he soplado una vez y no voy a soplar más»), y firma la diligencia de negativa con el nombre de su hermano.",
            "Al trasladarlo a dependencias policiales (o comprobar su fotografía en las bases de datos policiales/DGT para verificar su identidad), los agentes descubren que no es quien dice ser: es D. Carlos R., quien tiene una suspensión judicial vigente del permiso de conducir por sentencia firme.",
            "La duda: ¿Qué delitos concurren exactamente y cómo se relacionan entre sí (concurso real, ideal o delito absorbido)? ¿Es delito dar los datos del hermano y firmar por él? ¿Cómo debe aplicarse la LECrim respecto a la detención y el momento de la lectura de derechos?"
          ],
          queDeberiasVer: "El texto sin el nombre del conductor. El detector saldrá en verde desde el principio porque no hay DNI ni teléfonos: el nombre lo tienes que buscar tú.",
          pista: "Busca «Carlos R.» y cámbialo por [PERSONA 1]."
        },
        {
          id: "razonamiento",
          tipo: "constructor",
          titulo: "Monta tu prompt de razonamiento",
          instruccion: "Escribe la pregunta y el orden en que quieres que razone. **No le des artículos ni pistas**: que razone desde cero, y así podrás comprobar cada paso.",
          tituloCasillas: "La pregunta y los pasos",
          campos: [
            { id: "pregunta", etiqueta: "La pregunta", explicacion: "Lo que quieres que resuelva, sin darle la respuesta.", lineas: 3, pista: "El supuesto plantea tres dudas: qué delitos concurren y cómo se relacionan, si es delito dar los datos del hermano y firmar por él, y cómo aplicar la LECrim en la detención y la lectura de derechos." },
            { id: "pasos", etiqueta: "Los pasos del razonamiento", explicacion: "En qué orden tiene que pensar.", ejemplo: "habilitación legal aplicable, procedimiento ordinario, requisitos previos, posibles alternativas y conclusión", lineas: 3, pista: "El ejemplo es del temario, para otro caso. Aquí puedes ordenar así: qué conductas hay, cuáles son delito y cuáles infracción administrativa (sin caer en el non bis in idem), cómo concurren los delitos y qué dice la LECrim." },
            { id: "conclusion", etiqueta: "Cómo quieres la conclusión", explicacion: "Qué tiene que darte al final.", ejemplo: "una conclusión final de cinco líneas como máximo" }
          ],
          plantilla: "{{pregunta}}\n\nRazona paso a paso antes de responder, en este orden: {{pasos}}. Muestra tu razonamiento en cada paso y termina con {{conclusion}}. Cita la norma y el artículo exactos en los que te basas, para que pueda comprobarlos.\n\nHECHOS (anonimizados):\n{{adjunto}}",
          adjunto: "anonimizar",
          queDeberiasVer: "Tu pregunta, el orden del razonamiento y los hechos anonimizados al final."
        },
        {
          id: "copiar",
          tipo: "copiar",
          titulo: "Pégalo en tu IA",
          instruccion: "Copia el prompt y pégalo en tu IA.",
          desde: "razonamiento",
          queDeberiasVer: "Una respuesta organizada por pasos, con el razonamiento de cada uno y una conclusión al final."
        },
        {
          id: "verificar",
          tipo: "verificar",
          titulo: "Audita el razonamiento",
          instruccion: "Esta es la parte importante de la técnica: revisar cada paso. **Toda norma que cite debe verificarse en la fuente oficial.**",
          preguntas: [
            "¿Muestra el razonamiento paso a paso o salta directamente a la conclusión?",
            "¿Hay algún paso en el que dé un salto sin justificar?",
            "Abre en el BOE cada artículo que cite y comprueba que **existe y dice lo que la IA afirma**.",
            "¿Ha inventado algún hecho que no estaba en el texto?"
          ]
        },
        {
          id: "conclusion",
          tipo: "texto-libre",
          titulo: "¿Dónde has encontrado un fallo?",
          instruccion: "Anota lo que has encontrado al auditar el razonamiento.",
          pregunta: "¿En qué paso has visto un salto dudoso o un artículo que no cuadraba?",
          lineas: 5,
          pista: "Si no has encontrado ningún fallo, explica cómo has comprobado los artículos."
        }
      ]
    },

    "06": {
      titulo: "Reflective Loop",
      modulo: "1",
      tecnica: "Bucle reflexivo (apartado 1.3.7 del temario)",
      objetivo: "Aplicar el ciclo de generar, evaluar y reescribir para obtener un texto cuya calidad final es crítica, dejando constancia del proceso de revisión.",
      enunciado: "Una patrulla de Policía Local hace una inspección rutinaria en un pub del casco urbano a las 02:15 horas. Observa que hay demasiada gente, que la salida de emergencia trasera está cerrada con un candado y que dos jóvenes con aspecto de ser menores consumen combinados en la barra.\n\nHay que redactar los hechos constatados del acta de inspección o denuncia de forma que no puedan anularse en un recurso contencioso-administrativo por falta de concreción o defectos de forma.",
      queSeTePide: [
        "Utiliza el bucle reflexivo (generación, autocrítica y refinamiento) en un único prompt para que la IA redacte los hechos constatados del acta sin defectos de forma."
      ],
      necesitas: "La IA que uses (Gemini, Claude o ChatGPT) y las notas de la inspección.",
      materiales: [
        { tipo: "txt", titulo: "Inspección en un pub", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/06-inspeccion-pub.txt", tamano: "1 KB" }
      ],
      ideaFuerza: "El mismo supuesto da resultados muy distintos según cómo se pida. Compara siempre tu primer intento con la versión que aplica la técnica, anonimiza antes de enviar y verifica todo lo que la IA te devuelva.",
      pasos: [
        {
          id: "tecnica",
          tipo: "lectura",
          titulo: "La técnica: el bucle reflexivo",
          instruccion: "Lee en qué consiste la técnica y sus tres fases.",
          texto: "El bucle reflexivo es un **ciclo en tres fases donde la IA genera, evalúa y reescribe su propia respuesta**. Es muy útil para documentos importantes donde la calidad final es crítica. El resultado suele ser mucho mejor que el de una sola pasada, y además queda constancia del proceso de revisión.",
          tituloEjemplo: "Ejemplo del temario, en tres fases",
          ejemplo: [
            "**Fase 1.** «Redacta un borrador de informe para el Jefe de Servicio justificando la necesidad de incorporar un agente adicional al equipo de educación vial.»",
            "**Fase 2.** «Evalúa tu propio borrador según tres criterios: solidez argumental, claridad expositiva y tono institucional.»",
            "**Fase 3.** «Reescribe el informe mejorando los aspectos señalados en la evaluación.»"
          ]
        },
        {
          id: "supuesto",
          tipo: "lectura",
          titulo: "El supuesto: inspección en un pub",
          instruccion: "Lee el caso. Este texto **no tiene datos personales**: el campus lo pondrá tal cual en el prompt.",
          texto: [
            "Una patrulla de Policía Local hace una inspección rutinaria en un pub del casco urbano a las 02:15 horas. Observa que hay demasiada gente, que la salida de emergencia trasera está cerrada con un candado y que dos jóvenes con aspecto de ser menores consumen combinados en la barra.",
            "Hay que redactar los hechos constatados del acta de inspección o denuncia de forma que no puedan anularse en un recurso contencioso-administrativo por falta de concreción o defectos de forma."
          ],
          material: [
            { tipo: "txt", titulo: "Inspección en un pub", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/06-inspeccion-pub.txt", tamano: "1 KB" }
          ]
        },
        {
          id: "bucle",
          tipo: "constructor",
          titulo: "Monta tu prompt en tres fases",
          instruccion: "Escribe qué tiene que hacer la IA en cada fase. El campus las junta en un único prompt y añade los hechos del pub.",
          tituloCasillas: "Las tres fases",
          campos: [
            { id: "fase1", etiqueta: "Fase 1 · Borrador", explicacion: "Qué tiene que redactar.", ejemplo: "Redacta un borrador de informe para el Jefe de Servicio justificando la necesidad de incorporar un agente adicional al equipo de educación vial.", lineas: 3, pista: "Aquí: los hechos constatados del acta de inspección del pub." },
            { id: "fase2", etiqueta: "Fase 2 · Evaluación", explicacion: "Con qué criterios revisa su propio borrador.", ejemplo: "Evalúa tu propio borrador según tres criterios: solidez argumental, claridad expositiva y tono institucional.", lineas: 3, pista: "Piensa en lo que haría caer el acta en un recurso: falta de concreción (hora, lugar, cuánta gente, cómo se comprobó la edad…) y defectos de forma." },
            { id: "fase3", etiqueta: "Fase 3 · Reescritura", explicacion: "Qué tiene que hacer con su evaluación.", ejemplo: "Reescribe el informe mejorando los aspectos señalados en la evaluación.", lineas: 2 }
          ],
          plantilla: [
            "Vamos a trabajar en tres fases. Hazlas en orden en esta misma respuesta y pon un título a cada una.",
            "FASE 1 · BORRADOR: {{fase1}}",
            "FASE 2 · EVALUACIÓN: {{fase2}}",
            "FASE 3 · VERSIÓN FINAL: {{fase3}}",
            "HECHOS OBSERVADOS POR LA PATRULLA:",
            [
            "Una patrulla de Policía Local realiza una inspección rutinaria en un pub del casco urbano a las 02:15 horas. Observan que hay demasiada gente, la salida de emergencia trasera está cerrada con un candado y hay dos jóvenes con aspecto de ser menores consumiendo combinados en la barra.",
            "Necesitas redactar los hechos constatados del acta de inspección/denuncia de forma que no puedan ser tumbados en un recurso contencioso-administrativo por falta de concreción o defectos de forma."
          ],
            "No inventes datos que no estén en los hechos: si falta alguno, déjalo indicado entre corchetes."
          ],
          queDeberiasVer: "Tu prompt con las tres fases y los hechos del pub al final.",
          pista: "Los ejemplos son los del temario, para otro documento. Adáptalos al acta del pub."
        },
        {
          id: "copiar",
          tipo: "copiar",
          titulo: "Pégalo en tu IA",
          instruccion: "Copia el prompt y pégalo en tu IA.",
          desde: "bucle",
          queDeberiasVer: "Tres partes con su título: un borrador, una evaluación de ese borrador y una versión final mejorada."
        },
        {
          id: "verificar",
          tipo: "verificar",
          titulo: "Revisa la respuesta",
          instruccion: "Repasa la respuesta de tu IA con esta lista.",
          preguntas: [
            "¿Ha hecho las tres fases, cada una con su título?",
            "¿La evaluación de la fase 2 señala fallos concretos o es genérica?",
            "¿La versión final corrige lo que señaló la evaluación?",
            "¿Ha inventado datos (aforo exacto, nombres, edades, número de personas) que no estaban en los hechos?"
          ]
        },
        {
          id: "conclusion",
          tipo: "texto-libre",
          titulo: "¿Qué ha mejorado?",
          instruccion: "Compara la fase 1 con la fase 3.",
          pregunta: "¿Qué ha mejorado del borrador a la versión final? ¿Lo firmarías tal cual?",
          lineas: 5
        }
      ]
    },

    "07": {
      titulo: "Skills de uso policial",
      modulo: "1",
      tecnica: "Skills (apartado 1.3.10 del temario)",
      formato: "Se hace en clase",
      objetivo: "Aprender a cargar y usar skills, procedimientos guardados que la IA reutiliza, y comprobar cómo unifican el resultado de tareas que se repiten en el servicio. La práctica incluye crear una skill propia.",
      enunciado: "Cada alumno carga las skills y las prueba, en el orden indicado, con un texto anonimizado. Puedes reutilizar los supuestos de las Prácticas 01 a 06.",
      lista: {
        titulo: "Skills de la práctica, por orden",
        elementos: [
          "**redactor-comparecencias.** Ordena el relato desordenado o la transcripción de un ciudadano en un borrador de comparecencia cronológico, en estilo indirecto.",
          "**creador-maestro-skills.** Entrevista al usuario paso a paso, con ejemplos de respuesta, para definir el objetivo, el disparador, el rol, los pasos, las restricciones y el formato de una skill.",
          "**abogado-del-diablo.** Hace de abogado defensor implacable e intenta tumbar el borrador del atestado o del acta buscando contradicciones, lagunas y vulneraciones de garantías.",
          "**redactor-informes-policia-local.** Convierte las notas sueltas de una intervención en un informe o atestado formal: asunto, hechos, actuaciones y datos pendientes.",
          "**asesor-legal-policial.** Resuelve dudas legales de intervención (delitos, infracciones administrativas y convivencia) empezando por la conclusión operativa.",
          "**el-dia-de-juicio.** Analiza los puntos débiles de un atestado anonimizado y prepara las preguntas de Juez, Fiscal, Acusación y Defensa."
        ]
      },
      queSeTePide: [
        "Crea cada skill, cárgala y pruébala en el orden indicado.",
        "Con creador-maestro-skills, diseña una skill para una tarea repetitiva de tu servicio.",
        "Revisa siempre el resultado: la skill no verifica por ti y las cinco reglas de oro siguen vigentes."
      ],
      necesitas: "Las seis skills, que facilita el profesorado en clase, y una IA que admita skills.",
      ideaFuerza: "El mismo supuesto da resultados muy distintos según cómo se pida. Compara siempre tu primer intento con la versión que aplica la técnica, anonimiza antes de enviar y verifica todo lo que la IA te devuelva.",
      pasos: []
    },

    /* ===== Módulo 2 ===== */
    "08": {
      titulo: "Cazadores de alucinaciones",
      modulo: "2",
      duracion: "20 min",
      formato: "Parejas + plenario",
      objetivo: "Al finalizar la práctica serás capaz de detectar, con tu propio criterio y sin herramientas automáticas, cuándo una referencia legal, una sentencia o un dato estadístico aportado por un LLM es verdadero y cuándo es una alucinación. Es la contrapartida natural del aprendizaje del Módulo 1: una vez sabes pedir bien a la IA, debes saber verificar lo que te responde.",
      enunciado: "Se reparten 6 tarjetas con supuestas referencias generadas por un LLM: artículos de normas vigentes, sentencias del Tribunal Supremo, datos estadísticos de fuentes aparentemente oficiales y extractos de documentos de la AEPD. Algunas son correctas y verificables; otras son alucinaciones (artículos inexistentes, sentencias inventadas, cifras alteradas). Las parejas deben clasificar cada tarjeta y, después, verificar su clasificación contra las fuentes primarias oficiales.",
      fases: [
        { titulo: "Fase 1 · Clasificación sin fuentes (5 minutos)", texto: "Cada pareja recibe las 6 tarjetas y, sin consultar ninguna fuente, las clasifica como VERDADERA o INVENTADA. Para cada clasificación, anotan en el margen qué indicio concreto les ha hecho sospechar o les ha dado confianza: la precisión del número, la plausibilidad del tribunal mencionado, el tono del extracto textual, cualquier elemento que haya pesado en la decisión." },
        { titulo: "Fase 2 · Verificación en fuentes oficiales (10 minutos)", texto: "Con acceso a BOE, al buscador CENDOJ del Consejo General del Poder Judicial y al portal de la AEPD, cada pareja verifica una a una sus clasificaciones iniciales. Los aciertos y errores se anotan por separado. Se presta especial atención a los casos en los que la pareja dio por buena una referencia que resultó inventada: ahí está la lección más valiosa." },
        { titulo: "Fase 3 · Puesta en común (5 minutos)", texto: "En plenario se recogen las clasificaciones correctas y los patrones que resultaron más engañosos. ¿Qué indicios de sospecha funcionaron mejor? ¿Cuáles fallaron? ¿En qué tipo de documento oficial nunca aceptaríais una cita sin verificar? Se cierra con un mini decálogo conjunto sobre cómo detectar que la IA te está mintiendo." }
      ],
      necesitas: "Las 6 tarjetas con referencias, que reparte el profesorado en clase, y acceso a internet para consultar las fuentes oficiales.",
      enlaces: [
        { texto: "BOE: legislación consolidada", url: "https://www.boe.es/buscar/legislacion.php" },
        { texto: "CENDOJ: buscador de jurisprudencia", url: "https://www.poderjudicial.es/search/" },
        { texto: "AEPD: Agencia Española de Protección de Datos", url: "https://www.aepd.es" }
      ],
      ideaFuerza: "La verificación no es una opción, es tu obligación profesional. Lo que firma la IA no cuenta. Lo que firmas tú, sí. Por eso cada cita legal, cada referencia jurisprudencial, cada dato estadístico que vayas a incorporar a un documento con efectos externos debe verificarse en la fuente primaria. Es un hábito que, una vez adquirido, te blinda profesionalmente.",
      pasos: []
    },

    /* ===== Módulo 3 ===== */
    "09": {
      titulo: "Clasifica los sistemas por nivel de riesgo",
      modulo: "3",
      duracion: "30 min",
      formato: "Grupos de 4 + plenario",
      objetivo: "Al finalizar la práctica serás capaz de calificar cualquier sistema de IA según el nivel de riesgo que le atribuye el Reglamento (UE) 2024/1689 y de justificar la calificación con la referencia normativa pertinente. Es la práctica que consolida el marco jurídico del Módulo 3.",
      enunciado: "Cada grupo recibe una hoja con 12 descripciones breves de sistemas de IA. Algunos han aparecido ya en el bloque de aplicaciones operativas (LPR, BWC, VeriPol), otros son hipotéticos pero realistas (chatbot municipal, reconocimiento facial en pabellón deportivo, scoring de riesgo delictivo por perfil de personalidad, filtro antispam, cámara BWC con detección de agresión, puntuación social para subvenciones, cinemómetro con IA, drones policiales con reconocimiento visual).\n\nEl grupo debe clasificar cada uno de los 12 sistemas en uno de los cuatro niveles del Reglamento: PROHIBIDO, ALTO RIESGO, LIMITADO o MÍNIMO. Para cada clasificación, debe aportar el artículo o anexo del Reglamento que la justifica.",
      fases: [
        { titulo: "Fase 1 · Clasificación en grupo (15 minutos)", texto: "Cada grupo trabaja los 12 sistemas con el Reglamento abierto. Para cada uno, acuerda la clasificación y anota la referencia normativa (artículo 5, Anexo III punto 6, artículo 50, etc.). Los casos obvios se despachan rápido; los dudosos se debaten y se buscan con lupa." },
        { titulo: "Fase 2 · Plenario con los dudosos (10 minutos)", texto: "Cada grupo presenta su calificación sólo para los casos sobre los que haya habido discrepancia interna o dudas razonables. Se debate en común y se razona la clasificación correcta. El objetivo no es acertar: es afinar el criterio." },
        { titulo: "Fase 3 · Tabla oficial y comentarios (5 minutos)", texto: "El profesorado entrega la tabla oficial con las 12 clasificaciones y comentarios breves. Los grupos comparan con sus resultados y se cierra el ejercicio." }
      ],
      necesitas: "La hoja con las 12 descripciones, que reparte el profesorado en clase, y el texto del Reglamento.",
      enlaces: [
        { texto: "Reglamento (UE) 2024/1689 en EUR-Lex", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024R1689" }
      ],
      ideaFuerza: "Clasificar es anticipar. Saber en qué nivel de riesgo cae un sistema te permite anticipar qué obligaciones generará su despliegue, qué autoridades estarán implicadas y qué cautelas tendrás que aplicar en tu trabajo. Cuando te llegue una propuesta de implantación en tu municipio, el primer reflejo debe ser: ¿qué nivel de riesgo tiene esto?",
      pasos: []
    },

    /* ===== Módulo 4 ===== */
    "10": {
      titulo: "Cazadores de deepfakes",
      modulo: "4",
      duracion: "30 min",
      formato: "Individual + grupos de 3 + plenario",
      objetivo: "Al finalizar la práctica serás capaz de aplicar un primer vistazo crítico sobre un contenido audiovisual para detectar indicios de síntesis. No se trata de hacer peritaje forense: se trata de desarrollar la intuición profesional que te permite sospechar y derivar correctamente.",
      enunciado: "Se proyectan 10 imágenes y 5 fragmentos de audio de calidad variable. La mitad son auténticos y la otra mitad son generados o manipulados con IA. Primero individualmente, después en grupos pequeños, clasificarás los 15 elementos como AUTÉNTICOS o SINTÉTICOS, anotando el indicio concreto que te ha hecho sospechar en cada caso.",
      fases: [
        { titulo: "Fase 1 · Individual (10 minutos)", texto: "Cada participante observa los 15 elementos por turnos y marca su clasificación en la hoja: AUTÉNTICO o SINTÉTICO. Para cada clasificación como SINTÉTICO, anota el indicio concreto que ha percibido (ojos asimétricos, voz plana, fondo con proporciones raras, texto ilegible al fondo, etc.). Esta fase se hace en silencio, para que cada uno forme su propio criterio sin influencia de los demás." },
        { titulo: "Fase 2 · Grupos de 3 (10 minutos)", texto: "En grupos de tres personas, se ponen en común las clasificaciones y, sobre todo, los indicios detectados. El objetivo no es alcanzar consenso de clasificación (eso lo dará la fase 3), sino identificar los indicios que han resultado más útiles y los que han llevado a errores. Un buen indicio es aquel que se repite en varios elementos sintéticos y falta en los auténticos." },
        { titulo: "Fase 3 · Plenario y checklist (10 minutos)", texto: "Se revelan las respuestas correctas y se analizan en común los aciertos y los errores sistemáticos del grupo: qué elementos engañaron a casi todos y qué indicios funcionaron mejor. Se cierra el ejercicio con la elaboración conjunta de un mini-checklist «indicios de sospecha para el primer vistazo del agente», que cada participante se lleva." }
      ],
      necesitas: "Las imágenes y los audios, que proyecta el profesorado en clase, y la hoja de clasificación.",
      ideaFuerza: "Sospecha y deriva. Tu papel no es certificar forensemente que algo es sintético: es sospecharlo con fundamento y derivar al nivel competente. El checklist que te llevas de esta práctica es tu primer filtro profesional ante un denunciante que te muestra un contenido sospechoso.",
      pasos: []
    },

    /* ===== Módulo 6 ===== */
    "11": {
      titulo: "Tokeniza a mano",
      modulo: "6",
      duracion: "40 min",
      formato: "Parejas",
      objetivo: "Al finalizar la práctica serás capaz de tokenizar manualmente un borrador de atestado, enviarlo tokenizado a tu IA, procesar la respuesta y destokenizarla para producir un documento final con todos los datos originales restituidos.",
      enunciado: "Cada pareja recibe un borrador ficticio de atestado por una denuncia de robo con fuerza en vehículo estacionado, con unos quince datos personales distribuidos en el texto: nombre del denunciante, DNI, dirección, matrícula del vehículo afectado, nombres de testigos, fechas y horas específicas. La tarea tiene cuatro fases secuenciales.",
      fases: [
        { titulo: "Fase 1 · Identificación y tabla de equivalencias (10 minutos)", texto: "La pareja localiza todos los datos personales del borrador y los anota en una tabla de dos columnas: TOKEN y DATO ORIGINAL. Los tokens siguen la pauta {{NOMBRE_1}}, {{DNI_1}}, {{MATRICULA_1}}, etc. La tabla auxiliar se queda en tu equipo: nunca se envía a la IA." },
        { titulo: "Fase 2 · Sustituir cada dato por su token (10 minutos)", texto: "La pareja sustituye en el borrador cada dato original por su token correspondiente. Al final de esta fase, el borrador no contiene ya ningún dato personal: sólo tokens opacos." },
        { titulo: "Fase 3 · Envío a la IA y procesamiento (10 minutos)", texto: "La pareja copia el texto tokenizado y se lo da a su IA con una instrucción clara: «Revisa la redacción de este atestado manteniendo los tokens tal cual aparecen y mejorando el estilo profesional». La respuesta vendrá con los tokens respetados." },
        { titulo: "Fase 4 · Destokenización y revisión final (10 minutos)", texto: "Con la tabla auxiliar, se restituye cada token de la respuesta por su dato original. Se revisa que ningún token haya quedado sin restituir (si la IA ha añadido tokens inventados, se corrigen a mano). El documento final queda listo para su uso." }
      ],
      necesitas: "Este campus y tu IA. No necesitas Word: la versión guiada te deja hacer todo en el navegador.",
      materiales: [
        { tipo: "txt", titulo: "Borrador de atestado (robo en vehículo)", descripcion: "Para practicar. Todos los datos son ficticios.", archivo: "recursos/modulo-6/11-borrador-atestado-ficticio.txt", tamano: "2 KB" }
      ],
      ideaFuerza: "La tokenización es un procedimiento, no una tecnología. Con una tabla auxiliar, cualquiera puede tokenizar un documento en minutos. No necesitas herramientas especiales (aunque existan y faciliten el trabajo). El procedimiento es lo esencial; las herramientas son útiles pero no imprescindibles.",
      pasos: [
        {
          id: "procedimiento",
          tipo: "lectura",
          titulo: "El procedimiento en cuatro pasos",
          instruccion: "Lee cómo se tokeniza un documento. Es lo que vas a hacer en esta práctica, sin Word: todo dentro del campus.",
          lista: [
            "**1. Identificar los datos.** En el borrador original, que se queda en tu equipo, localiza todos los datos personales y sensibles: nombres, DNI, NIE, matrículas, direcciones, teléfonos, correos, fechas de nacimiento… Ante la duda, tokeniza.",
            "**2. Sustituir por tokens opacos.** Cada dato se cambia por una etiqueta numerada con su categoría: {{NOMBRE_1}}, {{DNI_1}}, {{MATRICULA_1}}… El mismo dato lleva siempre la misma etiqueta. La correspondencia se apunta en una tabla que se queda en tu equipo.",
            "**3. Enviar solo el texto tokenizado.** La IA trabaja con las etiquetas sin saber qué dato hay detrás.",
            "**4. Destokenizar la respuesta.** Con la tabla, devuelves cada etiqueta a su dato original."
          ],
          texto: "La tokenización es una **seudonimización, no una anonimización**: el texto con etiquetas puede seguir siendo dato personal si el contexto permite identificar a alguien. Por eso no exime de usar herramientas corporativas ni de trabajar con el mínimo de datos.",
          pista: "Opaco quiere decir que la etiqueta no da pistas del dato: {{NOMBRE_1}} vale; {{NOMBRE_ANDRES}} no."
        },
        {
          id: "supuesto",
          tipo: "lectura",
          titulo: "El supuesto: robo con fuerza en un vehículo",
          instruccion: "Lee el caso. En el paso siguiente tokenizarás el borrador dentro del campus.",
          texto: "Tienes el borrador ficticio de un atestado por una denuncia de robo con fuerza en un vehículo estacionado. Tiene unos quince datos personales repartidos por el texto: nombre del denunciante, DNI, dirección, matrícula del vehículo, nombres de testigos, fechas y horas.",
          material: [
            { tipo: "txt", titulo: "Borrador de atestado (robo en vehículo)", descripcion: "Para practicar. Todos los datos son ficticios.", archivo: "recursos/modulo-6/11-borrador-atestado-ficticio.txt", tamano: "2 KB" }
          ]
        },
        {
          id: "tokenizar",
          tipo: "tokenizar",
          titulo: "Tokeniza el borrador",
          instruccion: "Busca todos los datos personales y cámbialos por etiquetas. Hay unos quince: nombres, DNI, NIE, domicilio, teléfonos, matrícula, correo, fechas y horas.",
          etiquetaTexto: "Borrador de atestado",
          texto: [
            "BORRADOR DE ATESTADO PARA PRÁCTICAS. TODOS LOS DATOS SON FICTICIOS.",
            "DILIGENCIA DE COMPARECENCIA Y DENUNCIA.- En la Jefatura de Policía Local, siendo las 09:40 horas del día 14 de octubre de 2026, comparece ante el agente instructor D. Andrés Pastor Ribelles, con DNI 12345678Z, nacido el 03/05/1979, con domicilio en la calle de los Almendros, 15, 3.º B, y teléfono de contacto 600 111 222, quien manifiesta que desea formular denuncia por los siguientes hechos:",
            "Que es propietario del turismo marca Seat, modelo León, de color azul, con matrícula 5678-FGH, el cual dejó estacionado a las 22:15 horas del día 13 de octubre de 2026 en la avenida del Puerto, a la altura del número 42.",
            "Que sobre las 07:30 horas del día de hoy, al acudir a recoger el vehículo, ha observado que la ventanilla trasera izquierda estaba rota y que del interior faltaban una mochila negra con un ordenador portátil, unas gafas graduadas y la documentación del vehículo. Valora lo sustraído en unos 1.200 euros.",
            "Que una vecina de la zona, Dña. Lucía Ferrer Molins, con NIE X1234567L y teléfono 611 333 444, le ha contado que sobre las 03:00 horas oyó un fuerte golpe y vio a dos jóvenes alejarse corriendo hacia la calle Mayor.",
            "Que otro testigo, D. Hugo Sanchis Ortega, con DNI 87654321X, empleado de la panadería situada en la avenida del Puerto, 40, le ha dicho que a primera hora de la mañana vio cristales en el suelo junto al coche.",
            "Que para cualquier comunicación facilita también su correo electrónico, a.pastor@example.com.",
            "Que aporta tres fotografías de los daños, que se unen a la presente. Y no teniendo nada más que manifestar, firma la presente en prueba de conformidad."
          ],
          minimoDatos: 10,
          queDeberiasVer: "El texto sin nada en rojo, los nombres y las direcciones cambiados por etiquetas y una tabla con unos quince datos.",
          pista: "Empieza por lo que sale en rojo: púlsalo y elige su categoría. Después busca tú los nombres (Andrés Pastor Ribelles, Lucía Ferrer Molins, Hugo Sanchis Ortega), las direcciones, las fechas y las horas. Si te equivocas, pulsa «Deshacer» o «Quitar» en la tabla."
        },
        {
          id: "copiar",
          tipo: "copiar",
          titulo: "Copia el texto tokenizado y pégalo en tu IA",
          instruccion: "Copia el texto con etiquetas y pégalo en tu IA. El campus pone delante la instrucción del temario.",
          desde: "tokenizar",
          textoAntes: "Revisa la redacción de este atestado manteniendo los tokens tal cual aparecen y mejorando el estilo profesional.",
          etiquetaBoton: "Copiar texto tokenizado",
          queDeberiasVer: "El atestado mejor redactado y con las mismas etiquetas entre llaves: {{NOMBRE_1}}, {{DNI_1}}…",
          pista: "Si la IA cambia las etiquetas por palabras, escríbele: «Mantén las etiquetas entre llaves exactamente como están»."
        },
        {
          id: "destokenizar",
          tipo: "destokenizar",
          titulo: "Destokeniza la respuesta",
          instruccion: "Copia la respuesta de tu IA, pégala aquí y pulsa «Destokenizar». El campus devuelve cada etiqueta a su dato con tu tabla.",
          desde: "tokenizar",
          queDeberiasVer: "El documento final con los datos originales y, si hace falta, un aviso de las etiquetas que la IA ha inventado o quitado.",
          pista: "Para copiar toda la respuesta, busca el botón de copiar que hay debajo de la respuesta de tu IA."
        },
        {
          id: "verificar",
          tipo: "verificar",
          titulo: "Revisa el documento final",
          instruccion: "Compara el documento final con el borrador original.",
          enlaces: [],
          notaLista: "Marca cada punto cuando lo hayas comprobado en el documento final.",
          preguntas: [
            "¿Han vuelto todos los datos a su sitio?",
            "¿La IA ha cambiado alguna etiqueta por otras palabras (por ejemplo, {{NOMBRE_1}} por «el denunciante»)?",
            "¿Ha inventado etiquetas o datos nuevos? Si es así, corrígelos a mano.",
            "¿Ha mejorado el estilo sin cambiar los hechos (horas, lugares, objetos sustraídos)?"
          ]
        },
        {
          id: "conclusion",
          tipo: "texto-libre",
          titulo: "¿Qué te ha costado más?",
          instruccion: "Piensa en los datos que no salían en rojo.",
          pregunta: "¿Qué datos te ha costado más encontrar y por qué crees que el detector no los veía?",
          lineas: 4
        }
      ]
    },

    "12": {
      titulo: "Crea un tokenizador con tu IA",
      modulo: "6",
      duracion: "50 min",
      formato: "Parejas con portátil",
      objetivo: "Al finalizar la práctica habrás experimentado de primera mano la capacidad de los LLMs modernos para generar código funcional a partir de instrucciones en lenguaje natural. Tendrás tu propia versión de un tokenizador y un destokenizador en formato HTML, que podrás guardar en tu escritorio y abrir con doble clic.",
      enunciado: "Con la ayuda del prompt maestro, pedirás a tu IA que genere el código de una aplicación HTML que tokeniza (detecta DNI, matrículas, teléfonos y correos, permite seleccionar a mano otros datos y produce un texto tokenizado con su tabla de equivalencias) y destokeniza (toma la respuesta de la IA y restituye los datos originales). Experimentarás con el flujo completo y verás cómo refinar prompts para mejorar el resultado.",
      fases: [
        { titulo: "Fase 1 · Primer prompt y generación inicial (20 minutos)", texto: "Cada pareja copia el prompt maestro en su IA y recibe una primera versión funcional del tokenizador. La prueba con un texto breve ficticio. Observa qué detecta automáticamente y qué no. Identifica qué ajustes le gustaría incorporar." },
        { titulo: "Fase 2 · Iteración de mejora (20 minutos)", texto: "Con nuevos prompts afinados (por ejemplo: «añade detección automática de NIE», «cambia el botón a color azul», «que exporte la tabla auxiliar en formato CSV»), la pareja pide a su IA mejoras sucesivas. En cada iteración, la versión del tokenizador mejora. Aquí la pareja experimenta en vivo la metodología iterativa de los prompts." },
        { titulo: "Fase 3 · Validación final y guardado (10 minutos)", texto: "La pareja copia el código final en el Bloc de notas, lo guarda como archivo .html en el escritorio (Guardar como → Tipo: Todos los archivos) y lo abre con doble clic para comprobar el flujo completo: tokenizar, copiar, pegar la respuesta y destokenizar." }
      ],
      necesitas: "Un portátil con navegador, tu IA (Gemini, Claude o ChatGPT) y el prompt maestro.",
      materiales: [
        { tipo: "txt", titulo: "Prompt maestro del tokenizador", descripcion: "Cópialo y pégalo en tu IA.", archivo: "recursos/modulo-6/12-prompt-tokenizador.txt", tamano: "4 KB" }
      ],
      ideaFuerza: "La IA no sustituye al programador: lo multiplica. Lo que has hecho en 50 minutos habría sido impensable hace cinco años para alguien sin conocimientos de programación. La IA generativa permite que cualquier profesional se construya sus propias herramientas simples, adaptadas a sus necesidades.",
      pasos: [
        {
          id: "objetivo",
          tipo: "lectura",
          titulo: "Qué vas a construir",
          instruccion: "Lee qué vas a conseguir en esta práctica.",
          texto: [
            "Vas a pedir a tu IA que te escriba **una pequeña aplicación que funciona en el navegador, sin internet**: tokeniza un texto, guarda la tabla de equivalencias y destokeniza la respuesta de la IA. Es lo mismo que hiciste a mano en la Práctica 11, pero con una herramienta hecha por ti.",
            "No hace falta saber programar: la IA escribe el código y tú lo guardas en un archivo con el Bloc de notas."
          ],
          lista: [
            "Pruébala siempre con textos ficticios.",
            "Antes de usar una herramienta así en el servicio, consúltalo con tu organización."
          ]
        },
        {
          id: "pedir",
          tipo: "copiar",
          titulo: "Pide el programa a tu IA",
          instruccion: "Copia este prompt y pégalo en tu IA. Es una versión sencilla, pensada para que la respuesta quepa entera.",
          textoCopiable: [
            "Actúa como programador web. Crea UN ÚNICO archivo HTML, con el CSS y el JavaScript dentro, que funcione con doble clic en Chrome o Edge, sin internet, sin servidor y sin librerías externas. Todo se procesa en el navegador: ningún dato sale del equipo.",
            "La aplicación sirve para tokenizar textos policiales antes de pegarlos en una IA y para destokenizar la respuesta. Tiene que hacer esto:\n1. Un recuadro grande para pegar el texto original.\n2. Un botón «Detectar» que busque y sustituya automáticamente DNI y NIE (con su letra), matrículas españolas (cuatro números y tres letras), teléfonos españoles de 9 cifras y correos electrónicos por etiquetas numeradas: {{DNI_1}}, {{NIE_1}}, {{MATRICULA_1}}, {{TELEFONO_1}}, {{CORREO_1}}…\n3. Una forma de marcar a mano otros datos (nombres, direcciones, fechas): seleccionar el texto con el ratón, elegir la categoría (NOMBRE, DIRECCION, FECHA u OTRO) y pulsar «Tokenizar». Se sustituye todas las veces que aparezca.\n4. El mismo dato lleva siempre la misma etiqueta.\n5. Una tabla de equivalencias (etiqueta y dato original) que se pueda copiar.\n6. Un botón «Copiar texto tokenizado».\n7. Un segundo recuadro para pegar la respuesta de la IA y un botón «Destokenizar» que devuelva los datos originales usando la tabla. Que avise si en la respuesta aparece una etiqueta que no está en la tabla.\n8. Diseño sencillo y claro, en español, con botones grandes.",
            "Dame el código completo en un solo bloque, sin explicaciones largas."
          ],
          nota: "Si la respuesta se corta a mitad, escribe a tu IA: «Continúa exactamente donde lo dejaste».",
          queDeberiasVer: "Un bloque largo de código que empieza por <!DOCTYPE html> y termina en </html>.",
          pista: "Si tu IA te da varios archivos, pídele: «Ponlo todo en un único archivo HTML»."
        },
        {
          id: "guardar",
          tipo: "lectura",
          titulo: "Guarda el código y ábrelo",
          instruccion: "Convierte la respuesta de tu IA en un archivo que se abre con doble clic.",
          lista: [
            "En la respuesta de tu IA, pulsa el botón de copiar del bloque de código (suele estar arriba a la derecha del código).",
            "Abre el Bloc de notas: pulsa la tecla Windows, escribe «Bloc de notas» y pulsa Intro.",
            "Pega el código (Ctrl+V).",
            "Pulsa Archivo → Guardar como. En «Tipo», elige «Todos los archivos». Como nombre, escribe **tokenizador.html**. En «Codificación», elige UTF-8. Guárdalo en el escritorio.",
            "Haz doble clic en el archivo: se abrirá en tu navegador."
          ],
          queDeberiasVer: "Tu tokenizador abierto en el navegador: un recuadro para pegar texto y varios botones.",
          pista: "Si ves el código en vez de la aplicación, se ha guardado como .txt: vuelve a guardarlo con Tipo «Todos los archivos».\n\nSi sale en blanco o algo no funciona, pulsa F12, abre la pestaña «Consola», copia el error en rojo y pégaselo a tu IA: «Me da este error: …, corrígelo».",
          etiquetaHecho: "Hecho: mi tokenizador se abre"
        },
        {
          id: "probar",
          tipo: "copiar",
          titulo: "Pruébalo con un texto ficticio",
          instruccion: "Copia este texto de prueba y pégalo **en tu tokenizador**, no en la IA. El campus te avisará de que lleva datos personales: son inventados, así que confírmalo.",
          textoCopiable: "TEXTO DE PRUEBA, TODOS LOS DATOS SON INVENTADOS. El día 2 de marzo de 2026, a las 18:30 horas, D. Tomás Benlloch Puig, con DNI 11111111H y teléfono 622 000 111, denuncia que su furgoneta con matrícula 4321-JKL ha sido golpeada en la calle de las Flores, 8. Para avisarle, facilita el correo t.benlloch@example.com. Tomás Benlloch Puig añade que el golpe ya estaba cuando volvió a las 20:00 horas.",
          textoPegar: "Pégalo en tu tokenizador y pulsa «Detectar». Después marca a mano el nombre y la dirección.",
          etiquetaHecho: "Hecho: lo he probado en mi tokenizador",
          queDeberiasVer: "El DNI, el teléfono, la matrícula y el correo cambiados por etiquetas. El nombre aparece dos veces: al marcarlo, deben cambiar las dos con la misma etiqueta."
        },
        {
          id: "comprobar",
          tipo: "verificar",
          titulo: "Comprueba tu tokenizador",
          instruccion: "Repasa tu aplicación con esta lista. Si algo falla, pídele a tu IA que lo corrija.",
          notaLista: "Marca cada punto cuando lo hayas comprobado en tu tokenizador.",
          enlaces: [],
          preguntas: [
            "¿Se abre con doble clic, sin instalar nada?",
            "¿Ha cambiado por etiquetas el DNI, el teléfono, la matrícula y el correo del texto de prueba?",
            "¿Puedes marcar a mano el nombre y la dirección?",
            "¿El mismo dato lleva siempre la misma etiqueta?",
            "¿La tabla de equivalencias recoge todos los datos?",
            "Pega el texto con etiquetas en el recuadro de destokenizar: ¿vuelven los datos originales?",
            "Desconecta el wifi y vuelve a probar: ¿sigue funcionando sin internet?"
          ]
        },
        {
          id: "mejorar",
          tipo: "texto-libre",
          titulo: "Pide una mejora",
          instruccion: "Pide a tu IA una mejora para tu tokenizador. Antes, guarda una copia de la versión que funciona (por ejemplo, tokenizador_v1.html), para no perderla.",
          lista: [
            "«Añade detección automática de NIE».",
            "«Cambia el botón a color azul».",
            "«Que exporte la tabla auxiliar en formato CSV»."
          ],
          tituloTexto: "Ideas de mejora del temario",
          pregunta: "¿Qué mejora has pedido y ha funcionado a la primera?",
          lineas: 4,
          material: [
            { tipo: "txt", titulo: "Para ir más allá: el prompt maestro del curso", descripcion: "Pide una aplicación mucho más completa (lee Word, PDF y Excel, detecta direcciones y delitos…). Necesita una IA que dé respuestas largas.", archivo: "recursos/modulo-6/12-prompt-tokenizador.txt", tamano: "4 KB" }
          ]
        },
        {
          id: "conclusion",
          tipo: "texto-libre",
          titulo: "¿Qué más le pedirías?",
          instruccion: "La IA no sustituye al programador: lo multiplica. Piensa en tu trabajo diario.",
          pregunta: "¿Para qué tarea de tu servicio te gustaría pedir a la IA una herramienta sencilla como esta?",
          lineas: 4
        }
      ]
    },

    "13": {
      titulo: "Mapa de calor",
      modulo: "6",
      duracion: "45 min",
      formato: "Parejas + plenario",
      objetivo: "Al finalizar la práctica serás capaz de elaborar con ayuda de la IA un mapa de calor por zonas, de comprobar sus cifras y de interpretarlo con las cautelas del apartado 6.1: orientar el despliegue de recursos sin cruzar la línea del perfilado individual.",
      enunciado: "Cada pareja recibe un archivo con incidencias ficticias del último trimestre, ya agregadas: para cada barrio y franja horaria, el número de incidencias de cada tipo (hurtos, robos en vehículo, alteraciones del orden y accidentes de tráfico). El archivo no contiene ningún dato personal. Con ayuda de la IA, la pareja construye un mapa de calor, comprueba sus cifras y propone un despliegue de patrullas razonado.",
      fases: [
        { titulo: "Fase 1 · Revisión de los datos (10 minutos)", texto: "Antes de usar la IA, la pareja revisa el archivo. Comprueba que solo contiene cifras por zona y periodo, sin nombres, direcciones exactas ni matrículas, y decide qué tipos de incidencia incluye en el análisis y cómo los cuenta. Anota esos criterios: son la trazabilidad metodológica que pide la buena práctica 3 del apartado 6.1.4." },
        { titulo: "Fase 2 · Mapa de calor con la IA (20 minutos)", texto: "Con un prompt ROCOTAFOTO, la pareja pide a su IA una tabla de barrios por franjas horarias con formato de mapa de calor (del azul frío al rojo caliente) y un resumen de los tres patrones más claros. Después comprueba a mano dos o tres cifras del resultado con los datos originales: la IA no es fiable contando por sí sola." },
        { titulo: "Fase 3 · Puesta en común y debate (15 minutos)", texto: "Cada pareja presenta su mapa y su propuesta de despliegue. El debate gira sobre tres trampas: la estigmatización de barrios al comunicar el resultado; el círculo vicioso de los datos (donde más se patrulla, más incidencias se registran, y el mapa acaba mostrando dónde mira la policía más que dónde ocurre el delito); y la línea roja del artículo 5.1.d) del Reglamento (UE) 2024/1689: pasar de las zonas a las personas." }
      ],
      necesitas: "Un portátil, tu IA y el archivo de incidencias ficticias, que facilita el profesorado en clase.",
      materiales: [
        { tipo: "txt", titulo: "Para ir más allá: prompt para crear una herramienta de mapa de calor", descripcion: "Pide a tu IA una aplicación completa. Necesita internet para cargar el mapa.", archivo: "recursos/modulo-6/13-prompt-mapa-de-calor.txt", tamano: "7 KB" }
      ],
      ideaFuerza: "El mapa orienta recursos, no señala personas. Un mapa de calor bien hecho trabaja con datos agregados, explica sus criterios y se completa con el conocimiento del agente que patrulla cada día esas calles. En cuanto el análisis baja de la zona a la persona, deja de ser una herramienta de planificación y se convierte en un perfilado prohibido.",
      pasos: []
    },

    "14": {
      titulo: "Día a día del policía con IA",
      modulo: "6",
      duracion: "45 min",
      formato: "Grupos de 5 + plenario",
      objetivo: "Al finalizar la práctica serás capaz de resolver con confianza los tres tipos de encargos más frecuentes en el trabajo administrativo del policía local, aplicando todo lo aprendido en el curso: prompts ROCOTAFOTO, tokenización cuando procede, verificación de outputs, respeto a las garantías normativas.",
      enunciado: "Cada grupo de 5 personas recibe tres encargos de dificultad creciente y se reparte el trabajo. Los tres encargos son: elaboración de un informe delincuencial trimestral de la zona asignada, preparación de un cuadrante de turnos y redacción de un comunicado ciudadano para informar de una modificación temporal de tráfico por obras en una avenida céntrica.",
      fases: [
        { titulo: "Fase 1 · Planificación conjunta y reparto (10 minutos)", texto: "El grupo analiza los tres encargos. Decide qué datos de los facilitados son sensibles y requieren tokenización, cuáles no, qué fuentes primarias serán necesarias para verificar afirmaciones y qué herramienta usará para cada tarea. Asigna responsabilidades." },
        { titulo: "Fase 2 · Trabajo paralelo (25 minutos)", texto: "Cada subgrupo trabaja su encargo asignado. Aplica las técnicas del Módulo 1 (prompts ROCOTAFOTO), las cautelas del Módulo 2 (verificación), el marco del Módulo 3 (jurídico aplicable), la prudencia del Módulo 4 (contenido potencialmente sensible) y la metodología del Módulo 6 (tokenización cuando procede)." },
        { titulo: "Fase 3 · Puesta en común y debate (10 minutos)", texto: "Cada subgrupo presenta brevemente su resultado y, sobre todo, las decisiones metodológicas que ha tomado: ¿tokenizó los datos del informe? ¿Aplicó plantilla propia o generada por IA? El debate final cierra el curso con la síntesis de todo lo aprendido." }
      ],
      necesitas: "Un portátil, tu IA y los encargos simulados, que reparte el profesorado en clase.",
      ideaFuerza: "Todo el curso se demuestra en el día a día. Lo que has aprendido no son conceptos abstractos: son herramientas para resolver mejor lo que ya haces cada día. Cuando vuelvas al servicio, los tres encargos de esta práctica (informes, cuadrantes, comunicados) seguirán ahí. La diferencia es que ahora puedes resolverlos con ayuda de IA, bien hecha.",
      pasos: []
    }
  }
};
