/* ==========================================================================
   CONTENIDO DEL CAMPUS
   ==========================================================================
   Este es el ÚNICO archivo que hay que tocar para cambiar textos, añadir
   módulos, temario o prácticas. Se abre con el Bloc de notas.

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
  bienvenida: "Te damos la bienvenida al campus del curso. En cada módulo tienes el **temario** y las **prácticas**. Empieza por el **Módulo 0** y avanza a tu ritmo. Debajo de los módulos tienes los **test** para repasar.",

  // Contraseña de acceso: aquí solo va su código (hash SHA-256), nunca la contraseña.
  // Para cambiarla, abre herramientas/cambiar-clave.html y sigue sus instrucciones.
  hashContrasena: "25bd3656838cda304303f33dc9e95cbf59f08e2e62987f594778eec73930aa86",

  // Correo de contacto del profesorado (aparece en el aviso legal y la política de privacidad).
  correoProfesorado: "correo-del-profesorado@example.com",

  // Aviso que aparece en la portada.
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
     Cada módulo tiene dos apartados: «Temario» y «Prácticas».
     Campos de cada módulo:
       id          número del módulo, entre comillas ("1")
       titulo      título corto
       resumen     una o dos frases
       objetivos   lista «En este módulo aprenderás a» (opcional)
       secciones   bloques de texto propios (opcional, ver Módulo 0)
       ideasClave  lista de ideas clave (opcional)
       temario     archivos del apartado «Temario» (el tema y la presentación)
                   { tipo: "docx" | "pptx" | "pdf" | "txt" | "csv" | "enlace",
                     titulo, descripcion (opcional),
                     archivo: ruta dentro de docs/ o dirección web,
                     tamano (opcional, por ejemplo "120 KB" o "8,1 MB"),
                     pendiente: true  → aparece como «Próximamente» }
       practicas   lista de números de práctica, por ejemplo ["01", "02"]
     Un módulo sin «temario» ni «practicas» (como el Módulo 0) se muestra
     como una página de lectura, sin los dos apartados. */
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
            "Cada módulo tiene dos apartados: **Temario**, con el tema (en Word) y la presentación (en PowerPoint), y **Prácticas**.",
            "Cada práctica se abre en una **pestaña nueva** y te guía paso a paso. Lo que escribes se guarda en ese navegador; para empezar de cero, usa el botón «Reiniciar práctica».",
            "El campus **no se conecta a ninguna IA**. Tú copias el texto y lo pegas en la tuya.",
            "Si tu ordenador no tiene Word ni PowerPoint, puedes abrir el tema y la presentación en el móvil o en otro equipo."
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
        "Si te atascas, pregunta al profesorado."
      ]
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
      temario: [
        { tipo: "docx", titulo: "Tema 1 · Hablar con la IA", descripcion: "El tema completo, en Word.", archivo: "recursos/modulo-1/temario/1.- Hablar con la IA.docx", tamano: "103 KB" },
        { tipo: "pptx", titulo: "Presentación del Módulo 1", descripcion: "Las diapositivas del módulo, en PowerPoint.", archivo: "recursos/modulo-1/temario/Modulo_1_Hablar_con_la_IA_con_practicas.pptx", tamano: "8,0 MB" }
      ],
      practicas: ["00", "01", "02", "03", "04", "05", "06"]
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
      temario: [
        { tipo: "docx", titulo: "Tema 2 · Los límites de la IA", descripcion: "El tema completo, en Word.", archivo: "recursos/modulo-2/temario/2.- Los límites de la IA.docx", tamano: "86 KB" },
        { tipo: "pptx", titulo: "Presentación del Módulo 2", descripcion: "Las diapositivas del módulo, en PowerPoint.", archivo: "recursos/modulo-2/temario/Modulo_2_Los_limites_de_la_IA.pptx", tamano: "2,7 MB" }
      ],
      practicas: []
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
      temario: [
        { tipo: "docx", titulo: "Tema 3 · Marco jurídico y aplicaciones operativas", descripcion: "El tema completo, en Word.", archivo: "recursos/modulo-3/temario/3.- Marco jurídico y aplicaciones operativas.docx", tamano: "96 KB" },
        { tipo: "pptx", titulo: "Presentación del Módulo 3", descripcion: "Las diapositivas del módulo, en PowerPoint.", archivo: "recursos/modulo-3/temario/Modulo_3_Marco_juridico_y_aplicaciones.pptx", tamano: "871 KB" }
      ],
      practicas: []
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
      temario: [
        { tipo: "docx", titulo: "Tema 4 · Delitos cometidos con IA", descripcion: "El tema completo, en Word.", archivo: "recursos/modulo-4/temario/4.- Delitos cometidos con IA.docx", tamano: "85 KB" },
        { tipo: "pptx", titulo: "Presentación del Módulo 4", descripcion: "Las diapositivas del módulo, en PowerPoint. Es un archivo grande: puede tardar en descargarse.", archivo: "recursos/modulo-4/temario/Modulo_4_Delitos_cometidos_con_IA.pptx", tamano: "15,2 MB" }
      ],
      practicas: []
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
      temario: [
        { tipo: "docx", titulo: "Tema 5 · La IA por dentro y su ecosistema", descripcion: "El tema completo, en Word.", archivo: "recursos/modulo-5/temario/5.- La IA por dentro y su ecosistema.docx", tamano: "87 KB" },
        { tipo: "pptx", titulo: "Presentación del Módulo 5", descripcion: "Las diapositivas del módulo, en PowerPoint.", archivo: "recursos/modulo-5/temario/Modulo_5_La_IA_por_dentro_y_su_ecosistema_v3.pptx", tamano: "864 KB" }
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
      temario: [
        { tipo: "docx", titulo: "Tema 6 · Datos y día a día del policía", descripcion: "El tema completo, en Word.", archivo: "recursos/modulo-6/temario/6.- Datos y día a día del policía.docx", tamano: "83 KB" },
        { tipo: "pptx", titulo: "Presentación del Módulo 6", descripcion: "Las diapositivas del módulo, en PowerPoint.", archivo: "recursos/modulo-6/temario/Modulo_6_Datos_y_dia_a_dia_del_policia.pptx", tamano: "858 KB" }
      ],
      practicas: ["12", "13"]
    }
  ],

  /* ---------- Otros apartados ----------
     Salen en la portada debajo de los módulos, con el mismo aspecto, pero sin
     número de módulo. Su dirección es #/apartado/ + su id.
     Campos de cada apartado:
       id        nombre corto sin espacios ni tildes ("test-alumnos")
       etiqueta  texto pequeño de la tarjeta, encima del título
       titulo    título
       resumen   una o dos frases
       texto     explicación al entrar (opcional)
       unidad    cómo se cuentan en la tarjeta: "test" → «11 test» (opcional)
       grupos    bloques con su título y su lista de archivos:
                 { titulo, texto (opcional), archivos: [ ... ], enlaces: [ ... ] }
     Cada archivo, con el mismo formato que el temario. Si el mismo documento
     está en varios formatos, van juntos en «formatos»:
       { titulo: "...", descripcion: "...", formatos: [
           { tipo: "docx", archivo: "recursos/...docx", tamano: "7 KB" },
           { tipo: "txt",  archivo: "recursos/...txt",  tamano: "6 KB" }
       ] }
     Cada enlace a una página web: { texto: "Nombre de la página", url: "https://..." }
     Un apartado sin nada dentro muestra «Todavía no hay nada en este apartado». */
  otrosApartados: [
    {
      id: "test-alumnos",
      etiqueta: "Autoevaluación",
      titulo: "Test Alumnos",
      resumen: "Test de cada módulo y un simulacro final para repasar lo aprendido.",
      texto: "Cada test lleva la **respuesta correcta** y, en la mayoría, una explicación. Para sacarle partido, intenta contestar antes de mirarla.\n\nEstán en **Word** y en **texto (.txt)**. En el Word la respuesta correcta va en negrita; en el .txt, en la línea «Respuesta correcta», debajo de las opciones. El .txt se abre en cualquier ordenador o móvil.",
      unidad: "test",
      grupos: [
        {
          titulo: "Módulo 1 · Hablar con la IA",
          archivos: [
            { titulo: "Hablar con la IA", descripcion: "10 preguntas tipo test.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Módulo 1 – Hablar con la IA (10 preguntas).docx", tamano: "7 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Módulo 1 – Hablar con la IA (10 preguntas).txt", tamano: "6 KB" }
            ] },
            { titulo: "ROCOTAFOTO: ¿dónde está cada pieza?", descripcion: "10 preguntas: localiza el rol, el contexto, la tarea, el formato o el tono de cada prompt.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Modulo 1- ROCOTAFOTO - dónde está cada pieza (10 preguntas).docx", tamano: "7 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Modulo 1- ROCOTAFOTO - dónde está cada pieza (10 preguntas).txt", tamano: "9 KB" }
            ] }
          ]
        },
        {
          titulo: "Módulo 2 · Los límites de la IA",
          archivos: [
            { titulo: "Los límites de la IA", descripcion: "10 preguntas tipo test.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Módulo 2 – Los límites de la IA (10 preguntas).docx", tamano: "6 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Módulo 2 – Los límites de la IA (10 preguntas).txt", tamano: "5 KB" }
            ] },
            { titulo: "Artículos policiales: ¿texto literal o manipulado?", descripcion: "10 preguntas de verdadero o falso.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Modulo 2- Artículos policiales - texto literal o manipulado (10 preguntas).docx", tamano: "6 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Modulo 2- Artículos policiales - texto literal o manipulado (10 preguntas).txt", tamano: "5 KB" }
            ] },
            { titulo: "Cazadores de alucinaciones", descripcion: "10 preguntas de verdadero o falso: ¿la resolución judicial es real o es una alucinación?", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Modulo 2- Cazadores de alucinaciones (10 preguntas).docx", tamano: "7 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Modulo 2- Cazadores de alucinaciones (10 preguntas).txt", tamano: "6 KB" }
            ] }
          ]
        },
        {
          titulo: "Módulo 3 · Marco jurídico y aplicaciones operativas",
          archivos: [
            { titulo: "Marco jurídico y aplicaciones operativas", descripcion: "10 preguntas tipo test.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Módulo 3 – Marco jurídico y aplicaciones operativas (10 preguntas).docx", tamano: "6 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Módulo 3 – Marco jurídico y aplicaciones operativas (10 preguntas).txt", tamano: "6 KB" }
            ] },
            { titulo: "Niveles de riesgo del Reglamento europeo de IA", descripcion: "20 preguntas: clasifica cada uso de la IA en su nivel de riesgo.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Modulo 3- Niveles de riesgo del Reglamento europeo de IA (20 preguntas).docx", tamano: "7 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Modulo 3- Niveles de riesgo del Reglamento europeo de IA (20 preguntas).txt", tamano: "10 KB" }
            ] }
          ]
        },
        {
          titulo: "Módulo 4 · Delitos cometidos con IA",
          archivos: [
            { titulo: "Delitos cometidos con IA", descripcion: "10 preguntas tipo test.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Módulo 4 – Delitos cometidos con IA (10 preguntas).docx", tamano: "7 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Módulo 4 – Delitos cometidos con IA (10 preguntas).txt", tamano: "6 KB" }
            ] }
          ]
        },
        {
          titulo: "Módulo 5 · La IA por dentro y su ecosistema",
          archivos: [
            { titulo: "La IA por dentro y su ecosistema", descripcion: "10 preguntas tipo test.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Módulo 5 – La IA por dentro y su ecosistema (10 preguntas).docx", tamano: "6 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Módulo 5 – La IA por dentro y su ecosistema (10 preguntas).txt", tamano: "5 KB" }
            ] }
          ]
        },
        {
          titulo: "Módulo 6 · Datos y día a día del policía",
          archivos: [
            { titulo: "Datos y día a día del policía", descripcion: "10 preguntas tipo test.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/Módulo 6 – Datos y día a día del policía (10 preguntas).docx", tamano: "6 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/Módulo 6 – Datos y día a día del policía (10 preguntas).txt", tamano: "5 KB" }
            ] }
          ]
        },
        {
          titulo: "Simulacro final",
          texto: "Para el final del curso: 50 preguntas de todos los módulos.",
          archivos: [
            { titulo: "Simulacro: IA aplicada a la función policial", descripcion: "50 preguntas tipo test, ordenadas por módulos.", formatos: [
              { tipo: "docx", archivo: "recursos/test-alumnos/EXAMEN Simulacro - IA aplicada a la función policial (50 preguntas).docx", tamano: "25 KB" },
              { tipo: "txt", archivo: "recursos/test-alumnos/EXAMEN Simulacro - IA aplicada a la función policial (50 preguntas).txt", tamano: "21 KB" }
            ] }
          ]
        }
      ]
    },

    {
      id: "otros-datos-de-interes",
      etiqueta: "Información",
      titulo: "Otros datos de interés",
      resumen: "Documentos y enlaces útiles que el profesorado irá añadiendo.",
      grupos: [
        // Ejemplo (quita las dos barras // del principio de cada línea para usarlo):
        // {
        //   titulo: "Documentos",
        //   archivos: [
        //     { tipo: "pdf", titulo: "Nombre del documento", descripcion: "De qué trata.", archivo: "recursos/otros-datos-de-interes/documento.pdf", tamano: "120 KB" }
        //   ],
        //   enlaces: [
        //     { texto: "Nombre de la página", url: "https://www.ejemplo.es" }
        //   ]
        // }
      ]
    }
  ],

  /* ---------- Prácticas ----------
     Campos de cada práctica (todos opcionales salvo titulo y modulo):
       titulo, modulo
       descripcion  de qué va, en una o dos frases
       abrir        la práctica en HTML (ruta dentro de docs/). En el campus
                    sale el botón «Abrir la práctica», que la abre en una
                    pestaña nueva tal como está.
       materiales   archivos para descargar, con el mismo formato que el temario
       pasos        práctica guiada con el motor del propio campus
                    (ver LEEME_PROFESORES.md). Ahora ninguna la usa. */
  practicas: {

    /* ===== Módulo 1 ===== */
    "00": {
      titulo: "Buscador, LLM y Agente",
      modulo: "1",
      descripcion: "La Jefatura necesita un informe sobre la siniestralidad vial en España en 2025 y 2026. La misma tarea, con tres enfoques: un buscador, un modelo de lenguaje y un agente de IA.",
      abrir: "recursos/modulo-1/practicas/00-buscador-llm-agente/Caso_practico_guiado-1.html"
    },

    "01": {
      titulo: "ROCOTAFOTO",
      modulo: "1",
      descripcion: "Se ha recibido en la Jefatura una instancia de una vecina, derivada desde el Registro General del Ayuntamiento. El escrito es extenso y desordenado: mezcla hechos de interés policial y administrativo con información sin utilidad para el servicio. Objetivo: obtener un resumen de los hechos para el apartado de Antecedentes de un informe policial.",
      abrir: "recursos/modulo-1/practicas/01-rocotafoto/Practica_interactiva.html",
      materiales: [
        { tipo: "docx", titulo: "Queja vecinal al Ayuntamiento", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/practicas/01-rocotafoto/Queja vecinal al Ayto.docx", tamano: "20 KB" },
        { tipo: "txt", titulo: "Queja vecinal al Ayuntamiento (texto)", descripcion: "El mismo texto en .txt: se abre en cualquier navegador o móvil.", archivo: "recursos/modulo-1/practicas/01-rocotafoto/Queja vecinal al Ayto.txt", tamano: "8 KB" }
      ]
    },

    "02": {
      titulo: "Multistep Instruction",
      modulo: "1",
      descripcion: "Tienes las notas en bruto de una patrulla tras un accidente entre un turismo y un patinete eléctrico (VMP). Objetivo: que la IA las convierta en cuatro productos: ficha de datos, relato objetivo para el parte, posibles infracciones a valorar y checklist de cierre de turno.",
      abrir: "recursos/modulo-1/practicas/02-multistep-instruction/Practica_interactiva.html",
      materiales: [
        { tipo: "docx", titulo: "Anotaciones de un accidente patinete-turismo", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/practicas/02-multistep-instruction/Anotaciones de un accidente patinete-turismo.docx", tamano: "17 KB" },
        { tipo: "txt", titulo: "Anotaciones de un accidente patinete-turismo (texto)", descripcion: "El mismo texto en .txt: se abre en cualquier navegador o móvil.", archivo: "recursos/modulo-1/practicas/02-multistep-instruction/Anotaciones de un accidente patinete-turismo.txt", tamano: "2 KB" }
      ]
    },

    "03": {
      titulo: "Person Simulation",
      modulo: "1",
      descripcion: "El texto es el borrador de la diligencia de exposición de hechos de un atestado por alcoholemia tras salida de vía. Objetivo: que la IA actúe como abogado defensor (o juez exigente), detecte lo que atacaría en juicio y te ayude a blindar el atestado.",
      abrir: "recursos/modulo-1/practicas/03-person-simulation/Practica_interactiva.html",
      materiales: [
        { tipo: "docx", titulo: "Atestado de alcoholemia", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/practicas/03-person-simulation/Atestado Alcoholemia.docx", tamano: "19 KB" },
        { tipo: "txt", titulo: "Atestado de alcoholemia (texto)", descripcion: "El mismo texto en .txt: se abre en cualquier navegador o móvil.", archivo: "recursos/modulo-1/practicas/03-person-simulation/Atestado Alcoholemia.txt", tamano: "6 KB" }
      ]
    },

    "04": {
      titulo: "Few-Shot Learning",
      modulo: "1",
      descripcion: "Tienes las cifras brutas de criminalidad de un municipio y necesitas la síntesis analítica del informe trimestral, siempre con el mismo estilo: variación porcentual, foco principal y propuesta operativa.",
      abrir: "recursos/modulo-1/practicas/04-few-shot-learning/Practica_interactiva.html",
      materiales: [
        { tipo: "docx", titulo: "Ejemplo 1", descripcion: "Informe de ejemplo. Datos ficticios.", archivo: "recursos/modulo-1/practicas/04-few-shot-learning/Ejemplo 1.docx", tamano: "18 KB" },
        { tipo: "txt", titulo: "Ejemplo 1 (texto)", descripcion: "El mismo texto en .txt: se abre en cualquier navegador o móvil.", archivo: "recursos/modulo-1/practicas/04-few-shot-learning/Ejemplo 1.txt", tamano: "3 KB" },
        { tipo: "docx", titulo: "Ejemplo 2", descripcion: "Informe de ejemplo. Datos ficticios.", archivo: "recursos/modulo-1/practicas/04-few-shot-learning/Ejemplo 2.docx", tamano: "17 KB" },
        { tipo: "txt", titulo: "Ejemplo 2 (texto)", descripcion: "El mismo texto en .txt: se abre en cualquier navegador o móvil.", archivo: "recursos/modulo-1/practicas/04-few-shot-learning/Ejemplo 2.txt", tamano: "3 KB" },
        { tipo: "csv", titulo: "Incidentes del año (datos)", descripcion: "Tabla de incidentes ficticios.", archivo: "recursos/modulo-1/practicas/04-few-shot-learning/incidentes_mislata_2025.csv", tamano: "294 KB" }
      ]
    },

    "05": {
      titulo: "Chain-of-Thought",
      modulo: "1",
      descripcion: "Control de alcoholemia: el conductor da los datos de su hermano, arroja 0,72 mg/l, se niega a la segunda prueba, firma con el nombre del hermano y resulta tener el permiso suspendido judicialmente. Objetivo: que la IA razone qué delitos concurren y cómo, si es delito usar la identidad del hermano y cómo aplicar la LECrim.",
      abrir: "recursos/modulo-1/practicas/05-chain-of-thought/Practica_interactiva.html",
      materiales: [
        { tipo: "docx", titulo: "Detalles de los hechos", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/practicas/05-chain-of-thought/Detalles de los hechos.docx", tamano: "17 KB" },
        { tipo: "txt", titulo: "Detalles de los hechos (texto)", descripcion: "El mismo texto en .txt: se abre en cualquier navegador o móvil.", archivo: "recursos/modulo-1/practicas/05-chain-of-thought/Detalles de los hechos.txt", tamano: "2 KB" }
      ]
    },

    "06": {
      titulo: "Reflective Loop",
      modulo: "1",
      descripcion: "Inspección en un pub a las 02:15 h: exceso de gente, salida de emergencia cerrada con candado y dos jóvenes con aspecto de menores consumiendo alcohol. Objetivo: redactar los hechos constatados del acta para que no puedan ser anulados en un recurso.",
      abrir: "recursos/modulo-1/practicas/06-reflective-loop/Practica_interactiva.html",
      materiales: [
        { tipo: "docx", titulo: "Inspección en un pub", descripcion: "Texto del supuesto. Datos ficticios.", archivo: "recursos/modulo-1/practicas/06-reflective-loop/Inspeccion Pub.docx", tamano: "16 KB" },
        { tipo: "txt", titulo: "Inspección en un pub (texto)", descripcion: "El mismo texto en .txt: se abre en cualquier navegador o móvil.", archivo: "recursos/modulo-1/practicas/06-reflective-loop/Inspeccion Pub.txt", tamano: "1 KB" }
      ]
    },

    /* ===== Módulo 6 ===== */
    "12": {
      titulo: "Prompt de desarrollo del tokenizador",
      modulo: "6",
      descripcion: "Prompt para pedir a una IA que desarrolle una aplicación que tokeniza los datos personales de un texto y los recupera después. Ábrelo, cópialo y pégalo en tu IA.",
      materiales: [
        { tipo: "txt", titulo: "PROMPT_DESARROLLO_tokenizador.txt", descripcion: "Prompt de desarrollo, en texto.", archivo: "recursos/modulo-6/practicas/PROMPT_DESARROLLO_tokenizador.txt", tamano: "4 KB" }
      ]
    },

    "13": {
      titulo: "Prompt de desarrollo del mapa de calor",
      modulo: "6",
      descripcion: "Prompt para pedir a una IA que desarrolle una herramienta de mapa de calor delincuencial. Ábrelo, cópialo y pégalo en tu IA.",
      materiales: [
        { tipo: "txt", titulo: "PROMPT_desarrollo_mapa_calor.txt", descripcion: "Prompt de desarrollo, en texto.", archivo: "recursos/modulo-6/practicas/PROMPT_desarrollo_mapa_calor.txt", tamano: "7 KB" }
      ]
    }
  }
};
