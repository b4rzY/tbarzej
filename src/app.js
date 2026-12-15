'use strict';
const copy = {
  es: {
    securityTitle:'Seguridad en la práctica.',securityIntro:'Mi trabajo en seguridad parte de los sistemas que mantengo: dominios de empresas, repositorios de código y aplicaciones de Windows.',securityMail:'Autenticación de correo',securityMailBody:'Configuré SPF, DKIM y DMARC en dominios de empresas para que los servidores que reciben correo puedan verificar si un mensaje está autorizado a usar el dominio del remitente.',securityCredentials:'Cuidado de credenciales',securityCredentialsBody:'Durante la migración de un sitio web, mantuve los archivos de credenciales fuera del repositorio de código.',securityWindows:'Protección de software en Windows',securityWindowsBody:'He usado Themida, una herramienta comercial de Oreans Technologies, para proteger software de Windows.',
    cosmosHint:'Mueve el cursor. Curva el espacio.',cosmosPause:'Pausar galaxia',
    navContact:'Contacto',currentRole:'Desarrollador de software y web en GOZO AI',contactTitle:'Hablemos de tu<br>próximo proyecto.',contactBody:'Si tienes una oportunidad de trabajo o un proyecto que quieras conversar, escríbeme directamente.',emailMe:'Escríbeme',contactNote:'Abre tu app de correo. También puedes copiar la dirección de arriba.',cityProjectTitle:'Ciudad interactiva del portafolio',cityProjectKind:'Experiencia en el navegador · Simulación',cityProjectLede:'Explora una ciudad desde cualquier ángulo.',cityProjectBody:'Una ciudad nocturna renderizada en el navegador, con controles para orbitar, desplazar y acercar, edificios seleccionables y tráfico simulado. Los controles de teclado y la exploración táctil permiten usarla sin depender del mouse. Las escenas visibles se animan automáticamente.',cityProjectContribution:'Definí la dirección visual, los requisitos de interacción y los comentarios iterativos. La implementación y la preparación de pruebas cuentan con asistencia de IA.',cityProjectTests:'Las pruebas automatizadas cubren los límites de la cámara, los controles de teclado, los gestos táctiles, los ciclos automáticos y las pausas cuando la escena queda oculta. Los roles del flujo son ilustrativos, no telemetría de agentes en vivo.',cityProjectExplore:'Explorar la ciudad',cityProjectSource:'Leer la implementación',cityProjectTestLink:'Inspeccionar las pruebas',
    namiKind:'Planificación de comidas para Chile · App web',namiTagPlan:'Planificación semanal',namiTagRecipes:'Recetas',namiTagList:'Listas de compras',namiLede:'Una semana de comidas pensada para la vida diaria.',namiBody:'Una app web de planificación de comidas para Chile que reúne menús semanales, recetas y listas de compras organizadas en una experiencia diseñada primero para teléfonos.',namiContribution:'Desarrollada con asistencia de IA, con mi aporte centrado en la dirección del producto, los requisitos y la mejora iterativa de la experiencia.',namiVisit:'Explorar Ñami',namiDecision:'Unir ideas de comidas, planificación semanal y lista de compras en un solo flujo, cuidando las porciones, preferencias, básicos de despensa y navegación desde el teléfono.',namiBoundary:'El proyecto enlazado es una app web. Su app nativa para iPhone figura como próximamente. No se presentan el escaneo del refrigerador ni las compras como integraciones verificadas; los precios son estimaciones.',namiCaption:'App web pública · Interfaz en español',

    cityTitle:'Una ciudad para mi<br>flujo de trabajo con IA.',cityIntro:'Una mirada opcional a mi proceso. Cada edificio representa un rol, desde investigar hasta revisar, en un flujo de ejemplo con dots y agentes de GPT.',citySimulation:'Render interactivo · Actividad simulada',cityInstructions:'Elige Explorar ciudad y arrastra para orbitar, o usa Mayús y arrastra para desplazar. Acércate para ver el tráfico. Termina la exploración para volver a los gestos de la página.',citySelectionTitle:'De una pregunta al siguiente paso.',citySelectionCopy:'Selecciona un edificio para explorar su rol en el flujo de ejemplo.',cityBoundary:'La ciudad, la cámara y los autos en movimiento funcionan en el navegador. Los roles y traspasos entre agentes ilustran un flujo de trabajo; no muestran telemetría de agentes en vivo ni actividad de proyectos privados.',

    developerTitle:'Desarrollador de software y web',developerDates:'Jul 2026 – Actualidad',navBackground:'Perfil',backgroundTitle:'La trayectoria<br>detrás del trabajo.',backgroundIntro:'Profesional de las ciencias de la computación con experiencia en gestión de empresas y operaciones de inventario. Gran Santiago, Chile.',viewLinkedIn:'Ver perfil de LinkedIn',experienceTitle:'Experiencia',managerTitle:'Gerente general',managerDates:'Sep 2023 – Jul 2025',inventoryTitle:'Especialista en inventario',inventoryDates:'Dic 2019 – Dic 2023',educationTitle:'Educación y reconocimientos',educationContext:'Estudios universitarios',honorTitle:'Dean’s Honor Roll',honorContext:'Reconocimiento al rendimiento académico de la primavera de 2019.',honorDate:'Jun 2019',communityTitle:'Comunidad',communityContext:'Miembro activo iniciado',communityDates:'Ene 2017 – Ago 2019',engineStarting:'Preparando estudio interactivo',engineInteract:'Activar controles 3D',engineHint:'Arrastra para orbitar. Elige una capa.',layerSystems:'Sistemas',layerInterfaces:'Interfaces',layerProducts:'Productos',engineAssemble:'Ensamblar',enginePause:'Pausar movimiento',engineInspectorTitle:'Un sistema para explorar.',engineInspectorCopy:'Tres capas conectan sistemas, interfaces y desarrollo de productos. Es un estudio visual en tiempo real, no un producto de hardware.',engineExploreLayer:'Explorar esta capa',focusTitle:'Cómo trabajo.<br>De la idea a la interfaz.',focusIntro:'Tres partes conectadas de mi trabajo.',focusReverseTitle:'Ingeniería inversa',focusReverse:'Estudio independiente del comportamiento del software, sus estructuras internas y datos en tiempo real. La investigación y el código privados permanecen privados.',focusProgrammingTitle:'Programación',focusProgramming:'Interfaces web, visualizaciones, experimentos de audio y herramientas prácticas, con énfasis en un comportamiento comprensible y controles útiles.',focusProductTitle:'Desarrollo de productos',focusProduct:'Definir requisitos, dar forma a la experiencia, evaluar resultados e iterar con desarrollo asistido por IA.',toolkitLanguages:'Lenguajes de programación',skip:'Ir a los proyectos',navWork:'Proyectos',navApproach:'Enfoque',navToolkit:'Tecnologías',role:'Ingeniería inversa · Programación · Producto',headline:'Entender <br>el sistema. <br><em>Crear la <br>experiencia.</em>',intro:'Exploro cómo funciona el software y convierto ideas complejas en interfaces útiles. Guío la dirección del producto, los requisitos y la mejora de la experiencia, con implementación asistida por IA.',explore:'Explorar proyectos',tabWorkspace:'Espacio de trabajo',tabLocation:'Interfaz de búsqueda',actualCapture:'Vista del proyecto',workspaceCapture:'Diagrama conceptual. Sin integraciones activas.',locationCapture:'Posiciones simuladas. Sin seguimiento real.',workspaceExhibit:'Una forma espacial de explorar proyectos, horas registradas y borradores de informes.',locationExhibit:'Una exploración de distancia y dirección con posiciones completamente simuladas.',readCase:'Ver el proyecto',workTitle:'Proyectos seleccionados.<br>Ideas concretas.',workIntro:'Empieza por una app web pública y un proyecto interactivo con código que puedes inspeccionar, y luego explora los prototipos. Cada caso describe mi aporte y sus límites actuales.',spatialTitle:'Panel de trabajo espacial',spatialKind:'Espacio interactivo · Prototipo',tagLocal:'Estado local',spatialLede:'¿Y si organizar el trabajo se sintiera como recorrer un lugar?',spatialBody:'Una ciudad isométrica reúne plantillas de proyectos, registro manual de horas y borradores de informes. El canvas permite orbitar, acercar y restablecer la vista, mientras las listas mantienen el trabajo accesible.',decisions:'Decisiones y límites',decisionTitle:'La decisión de producto',currentTitle:'El límite actual',contributionTitle:'Mi aporte',spatialDecision:'Usar la ciudad como otra forma de acceder al trabajo, conservando listas y controles directos. Registrar el tiempo manualmente en lugar de presentar estimaciones como trabajo realizado.',spatialBoundary:'Los proyectos y la actividad visibles son ejemplos. El prototipo no muestra agentes en vivo ni actividad laboral conectada.',spatialContribution:'Dirección del producto, selección de referencias visuales, requisitos y comentarios iterativos; implementación desarrollada con asistencia de IA.',learningTitle:'Laboratorio de aprendizaje',learningKind:'Práctica de idiomas · Prototipo',learningLede:'Partir de la curiosidad. Hacer del idioma una parte de la conversación.',learningBody:'Un concepto de aprendizaje combina elección de temas, estilos de corrección y resúmenes de sesión con una melodía original y una actividad de ritmo.',excerptSubject:'Elige un tema',excerptTopic:'Matemáticas',excerptStyle:'Estilo de corrección',excerptCoach:'Corregir durante la charla',excerptQuote:'“I am agree.”',excerptCorrection:'Prueba con “I agree.”',excerptCaption:'Ejemplo de una regla de corrección determinista, no una respuesta de IA en vivo.',learningDecision:'Dejar que cada persona elija el tema y la frecuencia de las correcciones. Unir conversación, aprendizaje y música en un producto coherente.',learningBoundary:'Las conversaciones usan guiones y reglas de corrección limitadas. No hay modelo de IA, micrófono, reconocimiento de voz ni evaluación de pronunciación o afinación conectados. La actividad rítmica mide solamente pulsaciones.',learningContribution:'Concepto original, requisitos de la experiencia y prioridades de iteración; interfaz, implementación y preparación de pruebas asistidas por IA.',findingTitle:'Interfaz para encontrar gatos',findingKind:'Orientación espacial · Simulación',tagGeometry:'Geometría',tagCamera:'Ciclo de la cámara',findingLede:'Explorar la experiencia de búsqueda antes de conectar el hardware.',findingBody:'Un prototipo de distancia y dirección usa un objetivo virtual y orientación manual para explorar situaciones cercanas, lejanas y detrás del usuario. Un fondo opcional de cámara permite evaluar la interfaz en contexto.',findingDecision:'Separar el diseño de interacción del acceso aún incierto al hardware. Identificar los valores simulados y mantener controles útiles cuando la cámara no esté disponible.',findingBoundary:'No hay conexión en vivo con AirTag, GPS, Bluetooth ni Ultra Wideband. El marcador no está anclado al espacio. Es una simulación de interfaz, no un rastreador ni un dispositivo de seguridad.',findingContribution:'Definición del problema, experiencia de búsqueda deseada y preguntas sobre hardware; simulación, interfaz y planificación de pruebas asistidas por IA.',furtherTitle:'Más allá de los prototipos',venueTitle:'Planificación de espacios',venueBody:'Modelado de negocio mediante calendarios, comparación de escenarios y vistas por rol. El proyecto utiliza TypeScript, Vite y Supabase. Se omiten datos de negocio y código privados.',clientTitle:'Webs y herramientas de operación',clientBody:'Sitios de empresas y espacios de eventos, presentación bilingüe y administración de eventos. Los requisitos y las iteraciones de experiencia se centran en facilitar tareas cotidianas.',approachTitle:'Una idea clara.<br>Un siguiente paso comprobable.',approachIntro:'Trabajo con IA durante el desarrollo. Mi aporte incluye ideas de producto, requisitos, dirección de diseño, comentarios e iteración. La implementación y la preparación de pruebas cuentan con asistencia de IA.',approach1Title:'Definir algo útil',approach1:'Convertir una idea en interacciones, restricciones y ejemplos concretos que se puedan evaluar.',approach2Title:'Construir, revisar, mejorar',approach2:'Trabajar con IA en la implementación y usar comentarios y comportamiento observable para orientar la siguiente iteración.',approach3Title:'Dejar claros los límites',approach3:'Distinguir datos de ejemplo, simulaciones y capacidades futuras de lo que un prototipo realmente hace hoy.',toolkitTitle:'Tecnologías detrás del trabajo.',toolkitIntro:'Lenguajes y herramientas presentes en mis proyectos y mi perfil profesional público.',toolkitWeb:'Fundamentos web',toolkitInteraction:'Sistemas interactivos',toolkitState:'Estado de interfaz y eventos del navegador',toolkitDelivery:'Desarrollo y entrega',toolkitData:'Datos y persistencia',toolkitDataDetail:'Estado local y en la nube',toolkitNote:'Estos proyectos incluyen desarrollo asistido por IA. La propiedad de un repositorio no se presenta como prueba de que cada línea se escribió de forma independiente.',closingTitle:'El buen software empieza<br>con una buena pregunta.',closingBody:'Explora el trabajo, las decisiones detrás de cada proyecto y las tecnologías que les dan vida.',backTop:'Volver arriba',footerDraft:'Trabajo independiente · Desarrollo asistido por IA',footerPrivacy:'Sin analíticas. Sin rastreo.',footerSource:'Código del portafolio'
  }
};
Object.assign(copy.es,{"recentHeading":"Proyectos recientes.","recentIntro":"Una selección de productos independientes, prototipos y trabajos profesionales. El desarrollo cuenta con asistencia de IA; cada descripción distingue capacidades verificadas y límites actuales.","workIntro":"Proyectos recientes, experiencias interactivas y prototipos; cada caso distingue mi aporte y sus límites actuales.","recent0Kind":"Producto independiente · Prototipo privado","recent0Body":"Interfaz de exchange con investigación de mercados, administración protegida, descubrimiento y trading simulado. Sin operaciones reales, custodia ni banca.","recent1Kind":"Producto independiente · Prototipo privado","recent1Body":"Estudio de flujos omnicanal con llamadas y seguimientos de WhatsApp simulados, calificación, agenda e historial del lead. Sin mensajería real ni LLM.","recent2Kind":"Concepto de producto · Demo interactiva","recent2Body":"Experiencia visual de taller con inspección 3D, explicaciones de diagnóstico y flujos de cotización. Datos sintéticos; integración con escáner no verificada.","recent3Kind":"Concepto independiente · Prototipo","recent3Body":"Flujo de construcción para identificar revisiones vigentes, navegación por QR y vista 3D conceptual de etapas. Sin sistema BIM de producción integrado.","recent4Kind":"Trabajo profesional · Sitio público","recent4Body":"Experiencia de club de beneficios y embajadores con presentación web bilingüe. Aporte en software, requisitos e integraciones; no implica propiedad.","recent5Kind":"Trabajo profesional · Integración","recent5Body":"Flujo de WhatsApp asistido por IA para información y operaciones de negocio. Enfocado en datos empresariales autorizados y soporte; se excluyen registros privados.","recent6Kind":"Trabajo para cliente · Web y herramientas internas","recent6Body":"Sitio de venue y cotizador guiado por fechas, espacios, servicios y requisitos de asistentes. Los precios dependen de la información configurada.","recent7Kind":"Colaboración · Sitio público","recent7Body":"Presentación de una propuesta de reforestación y biología del suelo, con exploración visual de incendios y medioambiente. No es un sistema predictivo validado.","recent8Kind":"Trabajo para cliente · Experiencia web","recent8Body":"Sitio de eventos con administración independiente de recursos audiovisuales y selección de eventos futuros y pasados.","recent9Kind":"Trabajo para cliente · Experiencia web","recent9Body":"Presentación adaptable de un venue de playa con galería organizada e información de eventos.","recent10Kind":"Trabajo para cliente · Experiencia web","recent10Body":"Rediseño visual de una presentación de activación de marcas, con mejoras de movimiento e interacción móvil.","recent11Kind":"Trabajo para cliente · Sitio de productos","recent11Body":"Presentación bilingüe de productos, imágenes adaptables y flujo de calculadora.","recent12Kind":"Colaboración profesional · Infraestructura","recent12Body":"Configuración de dominio y ruta de documentación de un servicio de identidad. No se exponen sistemas privados de autenticación.","formerName":"(antes Ñami)","namiVisit":"Explorar Listaylor","namiCaption":"Diseño anterior de Ñami · Interfaz en español"});
Object.assign(copy.es,{"page0": "Caso bancario", "page1": "En GOZO AI conecté Gozito con dos fuentes. El dashboard bancario permite consultar datos. En Odoo, los permisos determinan qué puede hacer el asistente.", "page2": "01 / WhatsApp", "page3": "«¿Cuándo se actualizaron los movimientos?» Gozito consulta el dashboard financiero independiente y responde por WhatsApp. El acceso bancario es de solo lectura.", "page4": "02 / API de Odoo", "page5": "Preparé la documentación de API que usa Gozito para consultar Odoo. Por ejemplo, puede buscar si ya existe una tarea de revisión.", "page6": "03 / Permisos", "page7": "«Crea una tarea para revisar la actualización». Solo con autorización, Gozito crea la tarea en Odoo. El dashboard permanece intacto.", "page8": "04 / Piloto propuesto", "page9": "Con Trama propongo probar el seguimiento de un caso con datos ficticios, revisión humana y registro de decisiones. No hay una integración bancaria activa de Trama.", "page10": "Experiencia en GOZO AI", "page11": "Experiencia en GOZO AI", "page12": "Desde julio de 2026 trabajo como desarrollador de software y web en GOZO AI. Mi trabajo abarca la interfaz, las integraciones y la documentación que conecta ambas.", "page13": "Gozito por WhatsApp", "page14": "Conecté las preguntas del equipo con datos operativos y documenté las consultas y acciones de Odoo que Gozito puede usar según los permisos disponibles.", "page15": "Dashboard financiero", "page16": "Desarrollé una aplicación independiente de Gozito Box para revisar movimientos de varias empresas en una sola vista. También se puede consultar desde WhatsApp.", "page17": "Producto web", "page18": "Trabajé en la experiencia bilingüe del club de beneficios y embajadores, desde los requisitos del producto hasta la planificación de integraciones.", "page19": "Caso bancario", "page20": "Capacidades", "page21": "Trabajo en software, integración de sistemas y revisión defensiva. Documento qué puede leer cada servicio y qué acciones requieren autorización.", "page22": "Criptografía", "page23": "Reviso cómo una aplicación cifra y descifra datos, qué claves utiliza y cómo verifica la integridad de los mensajes. Distingo la confidencialidad del contenido de la autenticación de su origen.", "page24": "Ingeniería inversa autorizada", "page25": "Con autorización, comparo el código y el comportamiento del programa para identificar transformaciones de datos y documentar su propósito.", "page26": "Revisión de ofuscación", "page27": "XOR combina bits y las rotaciones desplazan sus posiciones de forma circular. Pueden dificultar la lectura de un programa. Por sí solas, estas operaciones no ofrecen cifrado seguro.", "page28": "Integraciones y APIs", "page29": "Diseño conectores, documento las operaciones disponibles y separo las consultas de las acciones que modifican datos.", "page30": "Contacto", "page31": "Ver experiencia", "page32": "Implementado en GOZO AI", "page33": "Asistente de WhatsApp que consulta el dashboard financiero y Odoo. Puede crear tareas en Odoo con autorización.", "page34": "Dashboard financiero", "page35": "Ver caso bancario", "page36": "Implementado en GOZO AI", "page37": "Aplicación independiente de Gozito Box que reúne movimientos de varias empresas. El acceso bancario es de solo lectura.", "page38": "Explorar piloto", "page39": "Prototipo · Piloto propuesto", "page40": "Organiza conversaciones por caso, prepara seguimientos y registra la revisión humana. La propuesta para banca usa datos ficticios.", "page41": "Prototipo de taller", "page42": "Inspección 3D, diagnóstico, selección de repuestos y cotización con validación del mecánico. Usa datos simulados.", "page43": "Prototipo de hackathon", "page44": "Un QR identifica la revisión aprobada del plano. El prototipo propone avisar a la obra y registrar quién revisó el cambio.", "page45": "Otros sitios web", "page46": "Proyectos web", "page47": "Belly Village, Eventure y Super Logistics forman parte de mi trabajo en sitios para empresas y eventos.", "page48": "Recientes", "page49": "Ciudad 3D", "page50": "Estudio QR", "page51": "Vidrio", "page52": "Movimiento", "page53": "Diseño 1", "page54": "Diseño 2", "page55": "Proyectos", "page56": "Caso bancario", "page57": "Experiencia en GOZO AI", "page58": "Capacidades", "page59": "Contacto", "page60": "Diseño 1", "page61": "Diseño 2", "page62": "Proyectos", "page63": "Caso bancario", "page64": "Experiencia en GOZO AI", "page65": "Capacidades", "page66": "Contacto", "page67": "Diseño 1", "page68": "Diseño 2", "page69": "Proyectos", "page70": "Caso bancario", "page71": "Experiencia en GOZO AI", "page72": "Capacidades", "page73": "Contacto", "page74": "Diseño 1", "page75": "Diseño 2", "page76": "Proyectos", "page77": "Caso bancario", "page78": "Experiencia en GOZO AI", "page79": "Capacidades", "page80": "Contacto", "page81": "Diseño 1", "page82": "Diseño 2", "page83": "Proyectos", "page84": "Caso bancario", "page85": "Experiencia en GOZO AI", "page86": "Capacidades", "page87": "Contacto", "page88": "Diseño 1", "page89": "Diseño 2", "page90": "Proyectos", "page91": "Caso bancario", "page92": "Experiencia en GOZO AI", "page93": "Capacidades", "page94": "Contacto", "page95": "Diseño 1", "page96": "Diseño 2", "page97": "Proyectos", "page98": "Caso bancario", "page99": "Experiencia en GOZO AI", "page100": "Capacidades", "page101": "Contacto"});
Object.assign(copy.es,{"gallery0": "Diseño interactivo · Experimentos 3D originales", "gallery1": "Un pequeño código.<br>Todo un mundo.", "gallery2": "Un árbol vivo, una degustación de chocolate, una fragancia y un estudio de entrenamiento. Cuatro formas de dar identidad visual a un enlace.", "gallery3": "Botánica", "gallery4": "Restaurante", "gallery5": "Belleza", "gallery6": "Deporte", "gallery7": "Abrir el estudio QR en 3D ↗", "gallery8": "Esculturas interactivas, destinos editables y una vista QR alineada con la cámara.", "gallery9": "Vidrio armado.<span>Un jardín vivo.</span>", "gallery10": "Arrastra dentro de la ventana para ver cómo cambian la luz, la textura y la perspectiva a través de una fina malla.", "gallery11": "Otra mirada al exterior.", "gallery12": "Arrastra o usa las flechas · Inicio restablece la vista", "gallery13": "Three.js · Refracción en tiempo real · Estudio original", "gallery14": "Textura del vidrio", "gallery15": "Restablecer vista", "gallery16": "Cómo funciona.", "glassNote": "Un shader reproduce la refracción del jardín a través de una superficie rugosa. La malla queda fija mientras los reflejos cambian según el punto de vista."});
Object.assign(copy.es,{
  "visitCase": "Ver caso →",
  "wk0Name": "Gozito",
  "sample": "Recreación",
  "wk0Status": "GOZO AI · Implementado",
  "wk0Summary": "Consulta información por WhatsApp y crea tareas en Odoo cuando tiene autorización.",
  "seeHow": "Cómo funciona",
  "wkLogic": "Cómo funciona",
  "wk0Method": "Una pregunta sobre movimientos se resuelve en el dashboard. Una solicitud de tarea sigue la API de Odoo y requiere permiso de escritura.",
  "wkProgress": "Avance y alcance",
  "wk0Progress": "Documenté la API y conecté las dos fuentes. El acceso bancario sigue siendo de solo lectura.",
  "wk1Name": "Dashboard financiero",
  "wk1Status": "GOZO AI · Implementado",
  "wk1Summary": "Reúne movimientos de varias empresas en una aplicación independiente de Gozito Box.",
  "wk1Method": "La vista agrupa los movimientos por empresa. Al cambiar la selección se acota el conjunto de registros que se muestra.",
  "wk1Progress": "Desarrollé el dashboard y habilité la consulta desde Gozito sin agregar operaciones bancarias de escritura.",
  "wk2Name": "Trama",
  "wk2Status": "Prototipo · Piloto propuesto",
  "wk2Summary": "Organiza conversaciones, decisiones y próximos pasos en un historial por caso.",
  "wk2Method": "Cada solicitud pasa por reglas de permiso. Una acción pendiente espera revisión y el historial conserva la decisión.",
  "wk2Progress": "Probé el flujo con datos ficticios. Propongo evaluar la continuidad entre equipos en un piloto sin conexión bancaria.",
  "wk3Name": "HBTX",
  "wk3Status": "Prototipo privado",
  "wk3Summary": "Explora mercados de criptoactivos y permite ensayar operaciones con datos simulados.",
  "wk3Method": "La vista identifica el activo por red y contrato. La antigüedad de la muestra permite distinguir una referencia reciente de una desactualizada.",
  "wk3Progress": "El prototipo reúne exploración de mercados y simulación. No ejecuta órdenes reales ni custodia fondos.",
  "wk4Name": "Plano Vigente",
  "wk4Status": "Prototipo de hackathon",
  "wk4Summary": "Ayuda al equipo de obra a identificar qué revisión de un plano está aprobada.",
  "wk4Method": "Un QR identifica el plano. La revisión aprobada tiene prioridad sobre un borrador más reciente.",
  "wk4Progress": "El prototipo explora navegación QR y etapas en 3D. Los avisos de cambios y el registro de lectura forman parte de la propuesta.",
  "wk5Name": "AutoYa",
  "wk5Status": "Prototipo de taller",
  "wk5Summary": "Conecta inspección 3D, diagnóstico, repuestos y cotización en una sola revisión.",
  "wk5Method": "La zona seleccionada da contexto al diagnóstico y a los repuestos sugeridos. El mecánico valida la propuesta antes de confirmar la cotización.",
  "wk5Progress": "La demo usa datos ficticios para probar la interacción. La conexión a un escáner real queda por validar.",
  "visitSite": "Visitar sitio ↗",
  "wk6Name": "GOZO AI",
  "wk6Status": "Sitio web bilingüe",
  "wk6Summary": "Presenta los beneficios del club y el programa de embajadores en español e inglés.",
  "wk6Method": "La navegación separa los recorridos de socios y embajadores. Un selector permite leer la misma propuesta en otro idioma.",
  "wk6Progress": "Participé en desarrollo web, definición de requisitos y planificación de integraciones.",
  "wk7Name": "CORA Venue",
  "wk7Status": "Sitio y cotizador",
  "wk7Summary": "Permite explorar el recinto y preparar una cotización con fecha, espacio, asistentes y servicios.",
  "wk7Method": "El configurador reúne las selecciones y aplica la información de precios definida por el recinto. El equipo recibe una solicitud estructurada.",
  "wk7Progress": "El trabajo abarca la presentación audiovisual, el calendario y las herramientas de gestión de solicitudes.",
  "wk8Name": "Biogeotechnics",
  "wk8Status": "Colaboración web",
  "wk8Summary": "Presenta una propuesta de recuperación de suelos con recursos visuales sobre territorios afectados por incendios.",
  "wk8Method": "El recorrido conecta ubicación, contexto ambiental y aplicaciones. La visualización permite explorar el territorio sin generar predicciones.",
  "wk8Progress": "Colaboré en la presentación digital de la iniciativa. El sitio explica la propuesta y sus aplicaciones.",
  "wk9Name": "Basel Venue",
  "wk9Status": "Web de eventos",
  "wk9Summary": "Reúne arriendo del recinto, programación y archivo audiovisual de eventos.",
  "wk9Method": "La fecha del evento permite distinguir la agenda del archivo. Cada ficha mantiene sus recursos de imagen y video.",
  "wk9Progress": "La presentación del espacio se complementa con gestión independiente del contenido audiovisual.",
  "wk10Name": "Sector5",
  "wk10Status": "Propuesta web",
  "wk10Summary": "Reúne experiencias de playa, surf, galería y ubicación en una navegación adaptable.",
  "wk10Method": "El contenido se organiza por experiencia. La composición de la galería se adapta al ancho disponible para mantener el foco de cada imagen.",
  "wk10Progress": "Desarrollé la experiencia para escritorio y móvil. La programación de la propuesta queda sujeta a confirmación.",
  "wk11Name": "FIRA Brands",
  "wk11Status": "Rediseño web",
  "wk11Summary": "Muestra activaciones de marca y proyectos mediante imagen, movimiento y sonido opcional.",
  "wk11Method": "El recorrido coordina la aparición de texto y material audiovisual. El sonido y la navegación se controlan por separado.",
  "wk11Progress": "Ajusté las transiciones y la interacción táctil para los recorridos en pantalla pequeña.",
  "wk12Name": "Hexagon Floor",
  "wk12Status": "Web de producto",
  "wk12Summary": "Explica pisos modulares con una calculadora y un diseñador visual de superficies.",
  "wk12Method": "La cuadrícula representa módulos. La selección de piezas cambia la superficie ilustrada y el diseño se puede exportar como gráfico vectorial.",
  "wk12Progress": "El proyecto combina fichas bilingües, navegación por teclado y una herramienta de planificación ilustrativa.",
  "wk13Name": "SalgoID",
  "wk13Status": "Infraestructura web",
  "wk13Summary": "Organiza el acceso al registro de identidad y a la documentación del servicio.",
  "wk13Method": "El dominio dirige cada solicitud a su destino según la ruta. Registro y documentación mantienen recorridos separados.",
  "wk13Progress": "Mi aporte fue configurar el dominio y las rutas de documentación. La autenticación queda fuera del alcance mostrado.",
  "wk14Name": "Belly Village",
  "wk14Status": "Propuesta web",
  "wk14Summary": "Presenta alojamientos en Mantagua con galería, ubicación y consulta de disponibilidad.",
  "wk14Method": "El visitante compara alojamientos y elige fechas para consultar disponibilidad. La consulta queda separada de la confirmación de una reserva.",
  "wk14Progress": "Preparé una propuesta visual que reúne el complejo y las opciones de alojamiento en un mismo recorrido.",
  "wk15Name": "Eventure",
  "wk15Status": "Sitio corporativo",
  "wk15Summary": "Explica la operación de locales, fiestas y festivales, desde la distribución hasta la producción.",
  "wk15Method": "El menú agrupa servicios por área y permite pasar de una descripción general al detalle de cada actividad.",
  "wk15Progress": "Organicé el contenido del dossier corporativo en una experiencia web adaptable.",
  "wk16Name": "Super Logistics",
  "wk16Status": "Sitio corporativo",
  "wk16Summary": "Muestra soluciones de logística para espectáculos y eventos masivos bajo la marca Superlogistic.",
  "wk16Method": "Cada sección tiene una dirección propia. El visitante puede compartir un servicio concreto y volver a él directamente.",
  "wk16Progress": "La presentación se distribuye en siete páginas con navegación común y acceso a cotizaciones.",
  "wk17Name": "Planificación de espacios",
  "wk17Status": "Herramienta de operación",
  "wk17Summary": "Compara escenarios de uso de un recinto con un calendario y vistas por rol.",
  "wk17Method": "Las fechas agrupan los eventos de cada escenario. La vista cambia según el rol para facilitar la comparación de la programación.",
  "wk17Progress": "El modelo integra calendario y escenarios. La vista previa usa una agenda ficticia.",
  "wk18Name": "Listaylor",
  "wk18Status": "Aplicación web · Antes Ñami",
  "wk18Summary": "Conecta el menú semanal, las recetas y la lista de compras para el hogar.",
  "wk18Method": "La selección de recetas determina los ingredientes de la lista. Las porciones y preferencias orientan la planificación.",
  "wk18Progress": "La web está disponible. La captura corresponde al diseño anterior de Ñami. El escaneo del refrigerador queda por validar.",
  "wk19Name": "Espacio de trabajo",
  "wk19Status": "Prototipo interactivo",
  "wk19Summary": "Organiza proyectos, tiempo manual y borradores de informes en una ciudad isométrica.",
  "wk19Method": "La proyección convierte la posición de cada edificio en coordenadas de pantalla. Al mover la cámara se recalcula la vista.",
  "wk19Progress": "Exploré dos maneras de llegar al mismo proyecto, desde el mapa y desde una lista.",
  "wk20Name": "Práctica de idiomas",
  "wk20Status": "Prototipo guiado",
  "wk20Summary": "Combina conversaciones por tema, correcciones y una actividad de ritmo.",
  "wk20Method": "Una regla reconoce una frase prevista y propone una corrección. El modo elegido decide cuándo mostrarla.",
  "wk20Progress": "La prueba usa diálogos preparados y audio en el navegador. No requiere un modelo de IA en vivo.",
  "wk21Name": "Búsqueda de mascotas",
  "wk21Status": "Simulación de interfaz",
  "wk21Summary": "Representa la distancia y dirección hacia un objetivo virtual.",
  "wk21Method": "La diferencia entre el rumbo elegido y el ángulo al objetivo determina el giro de la flecha. La distancia cambia el mensaje de proximidad.",
  "wk21Progress": "Probé los estados de cerca, lejos y detrás con datos simulados. No hay rastreo real.",
  "wk22Name": "Ciudad 3D",
  "wk22Status": "Simulación interactiva",
  "wk22Summary": "Recorre nueve roles de trabajo en una ciudad con tráfico simulado y edificios seleccionables.",
  "wk22Method": "La cámara proyecta cada edificio en pantalla. La selección usa la posición del puntero para identificar qué edificio queda bajo el cursor.",
  "wk22Progress": "La escena admite teclado, zoom y gestos táctiles. La simulación se pausa cuando se oculta.",
  "wk23Name": "Estudio QR",
  "wk23Status": "Estudio interactivo",
  "wk23Summary": "Convierte un enlace editable en una escultura visual con una vista que se puede escanear.",
  "wk23Method": "La matriz del QR determina la distribución de los módulos. La vista alineada con la cámara recupera la cuadrícula legible.",
  "wk23Progress": "Desarrollé cuatro experiencias para explorar la relación entre identidad visual y lectura desde el teléfono.",
  "wk24Name": "Vidrio armado",
  "wk24Status": "Material interactivo",
  "wk24Summary": "Explora un jardín a través de un vidrio texturizado con perspectiva y rugosidad ajustables.",
  "wk24Method": "La textura desplaza los puntos de lectura de la imagen para simular refracción. La malla queda fija mientras los reflejos cambian con la cámara.",
  "wk24Progress": "Ajusté el arrastre y el trabajo por fotograma. Hay una vista estática cuando no se puede iniciar WebGL.",
  "wk25Name": "Arte ASCII",
  "wk25Status": "Gráficos en tiempo real",
  "wk25Summary": "Da forma a un agujero negro, ondas y otras escenas con caracteres animados.",
  "wk25Method": "El algoritmo calcula la intensidad de cada celda y elige un carácter según su densidad visual. El tiempo modifica el patrón.",
  "wk25Progress": "La galería permite comparar seis estudios. El horizonte de eventos también anima la portada.",
  "wk26Name": "Estudios de movimiento",
  "wk26Status": "Diseño interactivo",
  "wk26Summary": "Explora tres conceptos web de arquitectura, producto y espectáculos.",
  "wk26Method": "La posición del puntero modifica el punto de vista. Las capas se desplazan de forma distinta según la profundidad para producir paralaje.",
  "wk26Progress": "Los tres estudios se pueden recorrer en el navegador y ajustar con controles directos.",
  "fltall": "Todos",
  "fltapps": "Aplicaciones",
  "fltweb": "Sitios web",
  "fltdemos": "Prototipos",
  "fltvisual": "Interactivos",
  "wkClose": "Cerrar ×",
  "workTitle": "Proyectos.",
  "page48": "Galería",
  "recentHeading": "Proyectos y avances.",
  "recentIntro": "Abre una vista previa para conocer las funciones, la lógica y el avance de cada proyecto.",
  "workIntro": "Explora las aplicaciones, sitios y prototipos en los que he trabajado, desde los primeros ensayos hasta las herramientas que ya usan los equipos."
});
const english = Object.fromEntries([...document.querySelectorAll('[data-i18n],[data-i18n-html]')].map(el=>[el.dataset.i18n||el.dataset.i18nHtml,el.innerHTML]));
english.locationCapture='Simulated positions. No live tracking.';
english.locationExhibit='An exploration of distance and direction using entirely simulated positions.';
let language='en';let activeProject='workspace';
const projects={workspace:{src:'assets/workspace-study.svg',width:1400,height:900,alt:{en:'Concept diagram of projects, time logs and report drafts in a spatial workspace.',es:'Diagrama conceptual de proyectos, registros de tiempo y borradores de informes en un espacio de trabajo.'},anchor:'#spatial-workspace'},location:{src:'assets/location-prototype.png',width:1165,height:1198,alt:{en:'Cat-finding interface prototype with synthetic distance, bearing and manual heading.',es:'Prototipo de búsqueda de gatos con distancia, dirección y orientación manual simuladas.'},anchor:'#finding-interface'}};
function updateProject(id){
  if(!document.querySelector('#featured-panel')||!Object.hasOwn(projects,id))return;activeProject=id;const item=projects[id];
  document.querySelectorAll('[data-project]').forEach(button=>{const active=button.dataset.project===id;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;});
  const panel=document.querySelector('#featured-panel');panel.setAttribute('aria-labelledby','tab-'+id);panel.classList.toggle('location',id==='location');
  const img=document.querySelector('#featured-image');img.src=document.documentElement.dataset.base+item.src;img.width=item.width;img.height=item.height;img.alt=item.alt[language];
  document.querySelector('#exhibit-link').href=item.anchor;
  for(const [selector,suffix] of [['#capture-caption','Capture'],['#exhibit-description','Exhibit']]){const el=document.querySelector(selector);el.dataset.i18n=id+suffix;el.textContent=(language==='es'?copy.es:english)[id+suffix];}
}
function setLanguage(next){
  if(!['en','es'].includes(next))return;language=next;const dictionary=next==='es'?copy.es:english;
  document.documentElement.lang=next;document.title=next==='es'?'Tomas Barzelatto | Desarrollador de software y web':'Tomas Barzelatto | Software and Web Developer';
  document.querySelectorAll('[data-i18n],[data-i18n-html]').forEach(el=>{const key=el.dataset.i18n||el.dataset.i18nHtml;if(dictionary[key]!==undefined){el.innerHTML=dictionary[key];}});
  document.querySelectorAll('[data-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.language===next)));
  document.querySelector('.wordmark')?.setAttribute('aria-label',next==='es'?'Tomas Barzelatto, inicio':'Tomas Barzelatto home');
  document.querySelector('.exhibit')?.setAttribute('aria-label',next==='es'?'Vista de un proyecto destacado':'Featured project preview');
  document.querySelector('.learning-excerpt')?.setAttribute('aria-label',next==='es'?'Concepto del prototipo de aprendizaje':'Learning prototype concept');
  document.querySelector('nav')?.setAttribute('aria-label',next==='es'?'Navegación principal':'Main navigation');
  document.querySelector('.languages')?.setAttribute('aria-label',next==='es'?'Idioma':'Language');
  document.querySelector('.project-switch')?.setAttribute('aria-label',next==='es'?'Proyectos destacados':'Featured projects');
  updateProject(activeProject);
  syncLinks(next);
  renderCoreControls();
  workflowCity?.setLanguage(next);
  window.portfolioSoundtrack?.setLanguage(next);
  document.querySelector('.nami-visual a')?.setAttribute('aria-label',next==='es'?'Abrir la app web de planificación de comidas Listaylor':'Open the Listaylor meal-planning web app');
  if(document.querySelector('.nami-visual img'))document.querySelector('.nami-visual img').alt=next==='es'?'Diseño anterior de Ñami con descubrimiento de recetas, planificación semanal y un plato preparado.':'Earlier Ñami design with recipe discovery, weekly planning navigation and a prepared meal.';
  document.querySelector('.city-camera-controls')?.setAttribute('aria-label',next==='es'?'Controles de cámara de la ciudad':'City camera controls');
  document.querySelector('[data-city-roles]')?.setAttribute('aria-label',next==='es'?'Roles del flujo de ejemplo':'Example workflow roles');
}
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
document.querySelectorAll('[data-project]').forEach(button=>{
  button.addEventListener('click',()=>updateProject(button.dataset.project));
  button.addEventListener('keydown',event=>{const tabs=[...document.querySelectorAll('[data-project]')];const current=tabs.indexOf(button);let index;if(event.key==='ArrowRight')index=(current+1)%tabs.length;if(event.key==='ArrowLeft')index=(current+tabs.length-1)%tabs.length;if(event.key==='Home')index=0;if(event.key==='End')index=tabs.length-1;if(index!==undefined){event.preventDefault();tabs[index].focus();updateProject(tabs[index].dataset.project);}});
});

// The scene is a live conceptual study. Its text remains usable without WebGL.
let coreState={ready:false,available:false,exploded:true,selectedLayer:-1,motion:false,zoom:1};
const coreText={
 en:{live:'Live WebGL · Interactive study',software:'Live 3D · Canvas renderer',static:'Static preview · 3D unavailable',starting:'Preparing interactive study',restored:'Live WebGL · Interactive study',pause:'Pause motion',play:'Play motion',assemble:'Assemble',expand:'Separate layers',interact:'Enable 3D controls',stop:'Exit 3D controls',hint:'Drag to orbit. Select a layer to explore.',activeHint:'Orbit mode. Drag or pinch; Escape to exit.',zoomIn:'Zoom in',zoomOut:'Zoom out',reset:'Reset 3D view',canvas:'3D layered core. Use arrow keys to rotate, plus or minus to zoom, Home to reset. Select layers using the buttons below.',stage:'Interactive 3D portfolio study',group:'Explore portfolio layers',tools:'3D view controls',fallback:'Decorative titanium and glass layered concept, shown when live 3D is unavailable.',title:'A system worth exploring.',body:'Three layers connect systems thinking, interface design and product development. This is a real-time visual study, not a hardware product.',layers:[['Understanding systems','Independent reverse engineering and studying software behavior. The interesting part is making complex internal structures understandable.','#focus'],['Designing interfaces','Canvas workspaces, visualizations and clear controls. Exploring how people interact with the information a system produces.','#spatial-workspace'],['Building useful products','From an idea to a testable prototype. Requirements, product direction and iteration, with AI-assisted engineering.','#learning-playground']]},
 es:{live:'WebGL en vivo · Estudio interactivo',software:'3D en vivo · Renderizador Canvas',static:'Vista estática · 3D no disponible',starting:'Preparando estudio interactivo',restored:'WebGL en vivo · Estudio interactivo',pause:'Pausar movimiento',play:'Reproducir movimiento',assemble:'Ensamblar',expand:'Separar capas',interact:'Activar controles 3D',stop:'Salir de controles 3D',hint:'Arrastra para orbitar. Elige una capa.',activeHint:'Modo órbita. Arrastra o pellizca; Escape para salir.',zoomIn:'Acercar',zoomOut:'Alejar',reset:'Restablecer vista 3D',canvas:'Núcleo 3D en capas. Usa flechas para girar, más o menos para acercar y la tecla Inicio para restablecer. Elige capas con los botones de abajo.',stage:'Estudio de portafolio 3D interactivo',group:'Explorar capas del portafolio',tools:'Controles de vista 3D',fallback:'Concepto decorativo de titanio y vidrio en capas, mostrado cuando el 3D no está disponible.',title:'Un sistema para explorar.',body:'Tres capas conectan sistemas, interfaces y desarrollo de productos. Es un estudio visual en tiempo real, no un producto de hardware.',layers:[['Entender sistemas','Ingeniería inversa independiente y estudio del comportamiento del software. Hacer comprensibles las estructuras internas complejas.','#focus'],['Diseñar interfaces','Espacios de trabajo en Canvas, visualizaciones y controles claros. Explorar cómo se interactúa con la información de un sistema.','#spatial-workspace'],['Crear productos útiles','De una idea a un prototipo comprobable. Requisitos, dirección de producto e iteración con desarrollo asistido por IA.','#learning-playground']]}
};
function renderCoreControls(){
 if(!document.querySelector('#core-stage'))return;
 const t=coreText[language];const available=coreState.available&&coreState.ready;
 document.querySelector('#engine-status').textContent=available?(coreState.renderer==='canvas2d'?t.software:t.live):(coreState.reason?t.static:t.starting);
 document.querySelectorAll('#core-tools button').forEach(b=>{b.disabled=!available;});
 for(const id of ['core-zoom-out','core-zoom-in','core-reset','core-explode','core-interact'])document.getElementById(id).disabled=!available;
 const explode=document.getElementById('core-explode');explode.textContent=coreState.exploded?t.assemble:t.expand;explode.setAttribute('aria-pressed',String(coreState.exploded));
 const mode=document.getElementById('core-stage').dataset.interaction==='true';const interaction=document.getElementById('core-interact');interaction.textContent=mode?t.stop:t.interact;interaction.setAttribute('aria-pressed',String(mode));
 document.getElementById('core-hint').textContent=mode?t.activeHint:t.hint;
 document.getElementById('core-stage')?.setAttribute('aria-label',t.stage);document.getElementById('core-canvas')?.setAttribute('aria-label',t.canvas);document.querySelector('.core-layer-buttons')?.setAttribute('aria-label',t.group);document.querySelector('.core-tools')?.setAttribute('aria-label',t.tools);document.querySelector('.core-fallback').alt=t.fallback;
 for(const [id,key] of [['core-zoom-in','zoomIn'],['core-zoom-out','zoomOut'],['core-reset','reset']]){document.getElementById(id)?.setAttribute('aria-label',t[key]);document.getElementById(id).title=t[key];}
 document.querySelectorAll('[data-layer]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.layer)===coreState.selectedLayer)));
 const selection=t.layers[coreState.selectedLayer];document.getElementById('core-inspector-title').textContent=selection?selection[0]:t.title;document.getElementById('core-inspector-copy').textContent=selection?selection[1]:t.body;document.getElementById('core-inspector-link').href=sectionLink(selection?selection[2]:'#focus');
}
if(document.querySelector('#core-stage')){
document.addEventListener('corestatechange',event=>{coreState={...coreState,...event.detail};renderCoreControls();});
if(window.portfolioEngine)coreState={...coreState,...window.portfolioEngine.getState()};
document.querySelectorAll('[data-layer]').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.layer);coreState.selectedLayer=coreState.selectedLayer===i?-1:i;window.portfolioEngine?.selectLayer(coreState.selectedLayer);renderCoreControls();}));
document.getElementById('core-explode').addEventListener('click',()=>window.portfolioEngine?.setExploded(!coreState.exploded));
document.getElementById('core-reset').addEventListener('click',()=>window.portfolioEngine?.reset());
document.getElementById('core-zoom-in').addEventListener('click',()=>window.portfolioEngine?.zoom(.15));
document.getElementById('core-zoom-out').addEventListener('click',()=>window.portfolioEngine?.zoom(-.15));
document.getElementById('core-interact').addEventListener('click',()=>{const stage=document.getElementById('core-stage');stage.dataset.interaction=String(stage.dataset.interaction!=='true');renderCoreControls();if(stage.dataset.interaction==='true')document.getElementById('core-canvas').focus({preventScroll:true});});
document.getElementById('core-canvas').addEventListener('keydown',event=>{if(!coreState.available)return;let handled=true;switch(event.key){case'ArrowLeft':window.portfolioEngine.rotate(-.12,0);break;case'ArrowRight':window.portfolioEngine.rotate(.12,0);break;case'ArrowUp':window.portfolioEngine.rotate(0,-.10);break;case'ArrowDown':window.portfolioEngine.rotate(0,.10);break;case'+':case'=':window.portfolioEngine.zoom(.15);break;case'-':window.portfolioEngine.zoom(-.15);break;case'Home':window.portfolioEngine.reset();break;case'Escape':document.getElementById('core-stage').dataset.interaction='false';renderCoreControls();document.getElementById('core-interact').focus({preventScroll:true});break;default:handled=false;}if(handled)event.preventDefault();});
renderCoreControls();

}
const workflowCity=window.initWorkflowCity?.(document.querySelector('[data-workflow-city]'));

function sectionLink(hash){
 if(document.documentElement.dataset.route==='0')return hash;
 return pretty('../'+(hash==='#focus'?'capacidades/':'proyectos/'))+(language==='en'?'?lang=en':'')+hash;
}
function pretty(path){return location.protocol==='file:'&&path.endsWith('/')?path+'index.html':path}
function syncLinks(lang){
 const current=document.querySelector('nav [aria-current]');
 if(current)document.title=current.textContent+' · Tomás Barzelatto';
 for(const a of document.querySelectorAll('a[href]')){
  const path=a.getAttribute('href');
  if(!path.startsWith('.'))continue;
  const [dir,hash]=path.split('#');
  a.href=pretty(dir.split('?')[0])+(lang==='en'?'?lang=en':'')+(hash?'#'+hash:'');
 }
}
setLanguage(new URLSearchParams(location.search).get('lang')==='en'?'en':'es');
