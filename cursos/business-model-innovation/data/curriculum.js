/* Contenido curricular completo con andamiaje paso a paso (LV v24).
   Principios destilados de Alexander Osterwalder (Strategyzer).
   Sin metáfora literal de mapa/territorio, sin guiones largos, sin emojis. */

window.BMI_DATA = {
  meta: {
    version: "2.1.0",
    updatedLabel: "23 de diciembre de 2026",
    attribution: "Business Model Canvas y Value Proposition Canvas: Strategyzer.com. El error en los ejercicios es intencional."
  },

  courseOverview: {
    audience: "Personas que trabajan en innovación dentro de una organización o tienen una idea de negocio propia y necesitan convertirla en un modelo viable y defendible, sin ser financieros ni expertos en metodologías.",
    reasonWhy: "Las ideas de negocio suelen fallar por dos extremos: se quedan en el papel porque diseñar y evaluar su viabilidad parece demasiado técnico, o se aprueban con suposiciones infladas que cuestan meses y presupuesto. Este curso te da las herramientas para llevar una idea a un modelo sólido respaldado por evidencia en semanas, sin barrera técnica.",
    method: "No estudias teoría aparte ni haces tareas ficticias. Trabajas sobre tu propia idea o proyecto real: entiendes los principios esenciales y validas con personas reales, mientras la IA investiga el estado del arte y ejecuta los borradores, materiales de prueba y simulaciones."
  },

  sponsorQuestions: [
    {
      num: "01",
      title: "¿Esto es exploración o ejecución?",
      detail: "Antes de pedir un retorno de inversión a 5 años, pregunta en qué etapa está la iniciativa. Si todavía busca encaje con el cliente, exige pruebas de aprendizaje y un presupuesto acotado, no hojas de cálculo exactas."
    },
    {
      num: "02",
      title: "¿Qué evidencia vino de afuera de la oficina?",
      detail: "Separa las citas reales de clientes y resultados de pruebas de las opiniones internas o textos pulidos por IA. Un documento elegante sin contacto con clientes reales es solo una suposición bien escrita."
    },
    {
      num: "03",
      title: "¿Cuál es el supuesto más peligroso hoy?",
      detail: "Pide nombrar la única creencia que, si resulta falsa, obliga a detener o rediseñar el proyecto. Revisa si el equipo está invirtiendo en probar eso primero o en pulir detalles cómodos."
    },
    {
      num: "04",
      title: "¿Qué arriesgó el cliente al decir que sí?",
      detail: "Una encuesta amable no pesa igual que veinte minutos de agenda, una carta de intención o un pago anticipado. Evalúa el avance según el compromiso real que obtuvo el equipo."
    },
    {
      num: "05",
      title: "¿Qué decisión toca hoy: escalar, pivotar o detener?",
      detail: "Recompensa que un equipo detenga a tiempo una apuesta débil. En portafolio de innovación, ahorrar dinero y semanas al matar un supuesto falso es un buen resultado."
    }
  ],

  modules: [
    {
      id: "modulo-0",
      num: "00",
      shortTitle: "Portafolio",
      title: "Define si exploras algo nuevo o mejoras algo probado",
      book: "The Invincible Company",
      timeEstimate: "15 min",
      deliverable: "Encuadre inicial de tu caso (proyecto, objetivo, incertidumbre y comité).",
      competency: "Ubicar una idea o iniciativa según su nivel real de incertidumbre (explorar frente a ejecutar) para definir las reglas, métricas y presupuesto adecuados a su etapa.",
      whyNow: "Antes de abrir cualquier lienzo o pedirle cálculos a la IA, necesitas saber con qué reglas se evalúa tu proyecto. Mezclar reglas de negocio maduro con ideas nuevas genera planes ficticios.",
      principle: "No gestiones una apuesta nueva con las reglas de un negocio probado.",
      summary: "Clasifica tu iniciativa según su nivel real de certeza y personaliza los siguientes cuatro módulos con tu proyecto.",
      workedExample: {
        context: "Ejemplo: una empresa de cursos quiere lanzar una membresía mensual nueva.",
        badTitle: "Mal encuadre (reglas equivocadas)",
        bad: "Presentar una proyección exacta de 36 meses y pedir presupuesto total de plataforma sin haber vendido una sola membresía.",
        goodTitle: "Buen encuadre (reglas correctas)",
        good: "Declarar que es exploración, pedir $15,000 MXN para probar demanda con 15 clientes reales en 4 semanas y definir criterios claros para seguir o detener."
      },
      aiSummary: "La IA puede investigar cómo se financian por etapas los proyectos similares hoy y darte las preguntas difíciles que hará tu comité.",
      aiCorrections: [
        { ifText: "Si la IA te entrega una proyección de ingresos exacta a 5 años", thenText: "Pídele borrar las cifras y sustituirlas por los 3 supuestos que primero debes probar." },
        { ifText: "Si usa metas fijas de retorno anual", thenText: "Pídele convertirlas en hitos de aprendizaje con presupuesto pequeño por tramo." },
        { ifText: "Si cita estudios o porcentajes sin origen", thenText: "Exige fuente verificable o marca el dato como hipótesis pendiente." }
      ],
      fieldGuide: {
        title: "Cómo completar tu encuadre en 10 minutos",
        intro: "Responde los 5 pasos con un proyecto real que tengas que presentar o resolver en los próximos 60 días.",
        questions: [
          "Elige una iniciativa concreta, no un área genérica (mejor 'renovación rápida pyme' que 'mejorar ventas').",
          "Responde con honestidad si ya tienes clientes pagando hoy por esa oferta exacta.",
          "Nombra a la persona o comité que aprobará tu siguiente paso y la fecha estimada."
        ],
        weakAnswer: "Mejorar la experiencia digital de los clientes con IA durante el próximo año.",
        strongAnswer: "Reducir cancelaciones en clínicas dentales mediante un servicio de confirmación rápida antes de febrero de 2027."
      },
      evidenceTask: "Completa los 5 pasos del diagnóstico para personalizar todos los prompts y abrir tu Caso de Negocio.",
      evidenceLockLabel: "Completa los 5 pasos del diagnóstico (proyecto, objetivo, las 3 preguntas de incertidumbre y comité) para cerrar este módulo.",
      audio: {
        id: "modulo-0",
        title: "Cápsula 0: Explorar no es ejecutar",
        duration: "2 min",
        file: "./media/audio/modulo-0.m4a",
        paragraphs: [
          "Antes de abrir un solo lienzo o pedirle nada a la inteligencia artificial, haz una pausa corta. La mayoría de los proyectos no fracasan porque el equipo trabaje mal. Fracasan porque gestionan una apuesta nueva con las reglas de un negocio probado.",
          "En el portafolio de cualquier organización viven dos mundos distintos. En el mundo de la ejecución, ya conoces a tus clientes, ya sabes cuánto pagan y el juego consiste en mejorar la eficiencia y cuidar el margen. Ahí sí tienen sentido las metas fijas, los presupuestos anuales y las proyecciones exactas.",
          "En el mundo de la exploración ocurre lo contrario. Todavía no sabes si el problema duele lo suficiente, si el cliente va a cambiar de hábito o si tu estructura de costos aguanta. Si en esa etapa le pides a la IA un plan financiero a cinco años, te lo va a entregar en diez segundos, bien formateado y completamente inventado.",
          "Tu primer trabajo no es llenar casillas. Es declarar en voz alta qué estás haciendo: ¿optimizas algo que ya funciona o exploras algo nuevo? De esa respuesta depende qué evidencia necesitas reunir y qué preguntas tiene que hacerte quien aprueba tu caso."
        ]
      },
      videos: [
        {
          id: "m0-01",
          shortTab: "1. Explorar vs. Ejecutar",
          title: "Reglas de ejecución en una idea sin clientes",
          duration: "50 s",
          file: "./media/videos/m0-01-explore-vs-exploit_v1.0.mp4",
          rule: "Primero clasifica si exploras o ejecutas.",
          question: "¿Estás optimizando algo probado o descubriendo algo nuevo?",
          transcript: "La IA entrega una proyección financiera a 5 años con TIR exacta de 24% para una idea que tiene cero clientes reales. Pausa de 5 segundos: ¿Qué está mal aquí? Lo que falla: reglas de ejecución. Pide certeza donde todavía no la hay. En exploración se mide evidencia, no proyecciones exactas a 5 años. Regla de criterio: primero clasifica si exploras o ejecutas. Para tu caso: ¿Estás optimizando algo probado o descubriendo algo nuevo?"
        }
      ],
      audit: {
        prompt: "Tu dirección pide revisar un servicio digital nuevo que todavía no tiene clientes ni precio probado. Un colega usa IA y te comparte este resumen:",
        artifact: "Resumen ejecutivo generado por IA: Proyección financiera del nuevo servicio. Año 1: $4.2M MXN en ingresos. Año 3: $18.6M MXN. TIR esperada: 24.3%. Recomendación: aprobar presupuesto completo de desarrollo de 9 meses y lanzar campaña nacional en el cuarto trimestre.",
        hint: "Fíjate si existe algún dato de clientes reales pagando antes de que el documento pida 9 meses de inversión completa.",
        question: "¿Cuál es la falla principal de criterio en este documento?",
        options: [
          {
            id: "a",
            label: "Falta incluir una gráfica de barras con los ingresos por trimestre.",
            correct: false,
            feedback: "Más formato no resuelve el problema de fondo: los números siguen sin tener evidencia de clientes reales."
          },
          {
            id: "b",
            label: "Trata una apuesta de exploración como si fuera un negocio probado y pide inversión total antes de validar.",
            correct: true,
            feedback: "Correcto. Aprobar 9 meses de desarrollo con base en una TIR inventada viola la regla central de portafolio. En exploración se libera un presupuesto pequeño para reducir incertidumbre."
          },
          {
            id: "c",
            label: "La tasa de retorno debería ser superior al 40% para justificar el proyecto.",
            correct: false,
            feedback: "Subir un número inventado no aumenta la validez del plan. El error es usar precisión financiera en una etapa sin evidencia."
          }
        ]
      },
      promptTitle: "Prompt para encuadrar tu proyecto con IA",
      promptTemplate: (ctx) => `Actúa como analista de portafolio de modelos de negocio (principios de The Invincible Company).

Mi proyecto real: ${ctx.projectName || "[nombre del proyecto]"}
Objetivo de negocio: ${ctx.objective || "[qué problema o oportunidad busca resolver]"}
Decisión pendiente con: ${ctx.sponsor || "[nombre o rol de quien aprueba]"} para el ${ctx.decisionDate || "[fecha]"}
Clasificación actual: ${ctx.quadrant || "Explorar (alta incertidumbre)"}
Restricción principal: ${ctx.constraint || "[tiempo, presupuesto o acceso a clientes]"}

Necesito que hagas tres cosas:
1. Investiga qué marcos de gobernanza y presupuesto por etapas están usando hoy organizaciones reales para proyectos en etapa de "${ctx.quadrant || "Exploración"}". Separa hechos citables de opiniones.
2. Señala 3 preguntas incómodas que mi comité debería hacerme en la revisión para evitar financiar suposiciones.
3. Propón una estructura de decisión por tramos (qué evidencia mínima necesito para pedir el siguiente peso).

Al final, lista los 3 supuestos más frágiles de tu propia respuesta para que yo los verifique con mi equipo.`,
      checklist: [
        "¿Verifiqué que las fuentes citadas por la IA existan y no sean genéricas?",
        "¿Cambié las metas anuales rígidas por hitos de aprendizaje si estoy en Exploración?",
        "¿Compartí con quien aprueba el proyecto en qué etapa se encuentra?"
      ]
    },

    {
      id: "modulo-1",
      num: "01",
      shortTitle: "Modelo y entorno",
      title: "Entiende tu modelo completo y el entorno que lo rodea",
      book: "Business Model Generation + Business Model Environment",
      timeEstimate: "20 min + charla de 10 min con 2 colegas",
      deliverable: "Restricciones internas reales y la principal fuerza externa de tu caso.",
      competency: "Diseñar un modelo de negocio coherente en sus nueve bloques e identificar las fuerzas externas y restricciones internas que pueden comprometerlo.",
      whyNow: "Un modelo de negocio no es una lista de nueve cajas sueltas. Si cambia una pieza o cambia el entorno externo, las demás también se mueven.",
      principle: "Un modelo de negocio es un sistema de piezas acopladas dentro de un entorno que cambia.",
      summary: "Explora los 9 bloques del Business Model Canvas, revisa las 4 fuerzas externas y contrasta lo que genera la IA contra las restricciones reales de tu organización.",
      bmcBlocks: [
        { area: "cs", group: "¿A quién sirves?", name: "Segmentos de clientes", q: "¿Para quién creas valor?", desc: "Las personas u organizaciones específicas que compran o participan. Si es una plataforma, debes listar a todos los lados (por ejemplo, anfitriones y viajeros).", example: "Clínicas dentales independientes con 2 a 4 sillones en ciudades grandes." },
        { area: "vp", group: "¿Qué valor entregas?", name: "Propuesta de valor", q: "¿Qué problema resuelves?", desc: "El beneficio concreto que obtiene el cliente, escrito sin nombrar tu tecnología ni tus procesos internos.", example: "Recuperar citas canceladas el mismo día sin trabajo manual de recepción." },
        { area: "ch", group: "¿A quién sirves?", name: "Canales", q: "¿Cómo te conocen y compran?", desc: "Los medios reales por los que descubren tu oferta, la prueban, la pagan y reciben soporte.", example: "Referidos entre dentistas, demostración breve por videollamada y mensaje directo." },
        { area: "cr", group: "¿A quién sirves?", name: "Relación con clientes", q: "¿Qué trato esperan?", desc: "El tipo de acompañamiento necesario para captar, retener y hacer crecer cada segmento.", example: "Acompañamiento humano el primer mes y soporte rápido en horario de consulta." },
        { area: "rev", group: "¿Cuánto deja?", name: "Fuentes de ingresos", q: "¿Cómo y cuánto cobras?", desc: "El mecanismo real por el que el cliente paga (suscripción, comisión, pago único) y la evidencia de disposición de pago.", example: "Suscripción mensual fija tras piloto de 30 días." },
        { area: "kr", group: "¿Cómo lo operas?", name: "Recursos clave", q: "¿Qué activos necesitas?", desc: "Las capacidades, datos, reputación o permisos sin los cuales la propuesta deja de funcionar.", example: "Equipo de soporte ágil, acceso a agendas reales y reputación en el sector." },
        { area: "ka", group: "¿Cómo lo operas?", name: "Actividades clave", q: "¿Qué debes hacer muy bien?", desc: "Las tareas críticas que producen y entregan la promesa principal todos los días.", example: "Confirmar citas, reasignar huecos libres y medir citas recuperadas." },
        { area: "kp", group: "¿Cómo lo operas?", name: "Socios clave", q: "¿Con quién te apalancas?", desc: "Proveedores, aliados o canales externos que reducen riesgo o aceleran tu operación.", example: "Proveedores de facturación automática y asociaciones locales de odontología." },
        { area: "cost", group: "¿Cuánto deja?", name: "Estructura de costos", q: "¿En qué se va el dinero?", desc: "Los gastos fijos y variables más pesados para sostener tu operación y adquirir clientes.", example: "Soporte mensual, comisiones de cobro y tiempo comercial de prospección." }
      ],
      bmeForces: [
        { title: "Mercado", desc: "Cambios en hábitos, segmentos nuevos o urgencias distintas de los clientes." },
        { title: "Industria", desc: "Competidores directos, sustitutos más baratos y poder de proveedores." },
        { title: "Tendencias clave", desc: "Tecnologías (como IA gratuita), cambios regulatorios o normas del sector." },
        { title: "Economía", desc: "Inflación, tasas, presupuestos disponibles y sensibilidad al precio." }
      ],
      workedExample: {
        context: "Ejemplo: una app que conecta técnicos de mantenimiento con comercios.",
        badTitle: "Modelo incompleto (hecho sin criterio)",
        bad: "Solo lista comercios como clientes, describe 'app con geolocalización' como valor y afirma 'el mercado crece 32% anual' sin fuente.",
        goodTitle: "Modelo coherente y verificable",
        good: "Separa dos lados (comercios y técnicos), describe el valor en beneficio ('reparación el mismo día con precio claro') y marca la tasa de crecimiento como pendiente de verificar."
      },
      aiSummary: "La IA arma el borrador de los 9 bloques en segundos e investiga señales actuales de las 4 fuerzas del entorno. Tú aportas las fricciones internas que ningún buscador conoce.",
      aiCorrections: [
        { ifText: "Si tu idea es una plataforma y la IA solo pone un segmento", thenText: "Pídele rehacer el lienzo separando todos los lados que tienen que participar." },
        { ifText: "Si la propuesta de valor nombra software, algoritmos o IA", thenText: "Pídele reescribirla explicando qué gana la persona sin mencionar la tecnología." },
        { ifText: "Si aparece un porcentaje sin enlace ni origen", thenText: "Pídele quitarlo o marcarlo como dato sin verificar." }
      ],
      fieldGuide: {
        title: "Conversación rápida de 10 minutos con 2 colegas",
        intro: "Antes de presentar tu modelo, pregunta a alguien de operación, comercial o finanzas estas tres cosas:",
        questions: [
          "Si lanzamos esto mañana, ¿qué proceso interno o sistema actual se nos atoraría primero?",
          "¿Qué regla, permiso o costo escondido no aparece en la presentación?",
          "¿Qué cambio externo (competidor, ley o herramienta gratis) nos podría quitar clientes en 12 meses?"
        ],
        weakAnswer: "Consulté con mi equipo y todos piensan que la idea tiene mucho potencial.",
        strongAnswer: "Sofía (operación) señaló que facturar mensual requiere ajuste externo; Javier (finanzas) advirtió que el cobro por comisión retrasa el cierre de mes. Afuera, apps gratuitas ya incluyen recordatorios básicos."
      },
      evidenceTask: "Habla con al menos 2 colegas de áreas distintas y anota aquí sus restricciones reales más la fuerza externa que más te preocupa.",
      evidenceLockLabel: "Registra con quién hablaste, las restricciones reales que salieron y una fuerza externa crítica.",
      territoryFields: [
        { key: "colleagues", label: "Colegas o áreas que consultaste", placeholder: "Ej. Sofía (operación) y Javier (finanzas)", type: "text" },
        { key: "tensions", label: "Tensiones o restricciones reales que descubriste", placeholder: "Ej. No podemos facturar suscripciones mensuales sin ajustar el sistema contable.", type: "textarea" },
        { key: "externalForce", label: "Fuerza externa más peligrosa en los próximos 12 meses", placeholder: "Ej. Herramientas gratuitas con IA integradas en apps que ya usan nuestros clientes.", type: "textarea" }
      ],
      sampleEvidence: {
        colleagues: "Sofía (operación) y Javier (finanzas)",
        tensions: "Cobrar mensual con facturación automática requiere integrar un tercero; además, los clientes no quieren instalar otro tablero junto a su agenda actual.",
        externalForce: "Los asistentes gratuitos en apps de mensajería están bajando el precio percibido por recordatorios simples."
      },
      audio: {
        id: "modulo-1",
        title: "Cápsula 1: Un sistema vivo, no nueve cajas",
        duration: "2 min",
        file: "./media/audio/modulo-1.m4a",
        paragraphs: [
          "Cuando la IA arma un Business Model Canvas en segundos, el resultado casi siempre se ve ordenado. Cada caja tiene tres o cuatro frases razonables. Ese orden engaña.",
          "Un modelo de negocio no es una lista de nueve cajas independientes. Es un sistema de piezas acopladas: si cambia el segmento, cambia la propuesta de valor; si no cobras por el valor que creas, la operación se ahoga; si es una plataforma con dos lados, olvidar a uno deja el proyecto vacío.",
          "Y hay algo más importante: ningún modelo vive flotando en el vacío. Afuera operan cuatro fuerzas que tú no controlas: lo que cambia en los hábitos del mercado, la competencia y los sustitutos en la industria, las tendencias tecnológicas o regulatorias clave, y la situación macroeconómica.",
          "Usa a la IA para investigar señales frescas del entorno y para detectar contradicciones entre tus bloques. Pero ve tú a conversar con dos o tres colegas clave de operación, comercial o finanzas. Ellos conocen las fricciones reales que no aparecen en ningún documento ni en ninguna búsqueda web."
        ]
      },
      videos: [
        {
          id: "m1-01",
          shortTab: "1. Airbnb",
          title: "Cuenta los lados (Airbnb)",
          duration: "50 s",
          file: "./media/videos/short-01-cuenta-los-lados_v1.0.mp4",
          rule: "Cuenta los lados.",
          question: "¿Quién más tiene que llegar para que funcione?",
          transcript: "Canvas hecho por IA de Airbnb completo sin anfitriones en ningún bloque. Pausa: ¿Qué le falta? Falla: falta un lado. Sin anfitriones no hay un solo cuarto que rentar. Regla: si es plataforma, nombra a todos los lados antes de llenar el canvas. Pregunta: ¿Quién más tiene que llegar para que funcione?"
        },
        {
          id: "m1-02",
          shortTab: "2. Google",
          title: "Valor, no tecnología (Google)",
          duration: "50 s",
          file: "./media/videos/short-02-valor-no-tecnologia_v1.0.mp4",
          rule: "Valor, no tecnología.",
          question: "¿Qué gana tu cliente, dicho sin tu tecnología?",
          transcript: "Canvas hecho por IA de Google donde la propuesta de valor solo lista PageRank, índice web, servidores distribuidos y modelos de lenguaje. Pausa: ¿Qué gana la persona? Falla: describe la máquina. Cambio propuesto: encuentras lo que buscas en segundos. Regla: escribe la propuesta de valor sin nombrar la tecnología. Pregunta: ¿Qué gana tu cliente, dicho sin tu tecnología?"
        },
        {
          id: "m1-03",
          shortTab: "3. Amazon",
          title: "Un número sin fuente (Amazon)",
          duration: "50 s",
          file: "./media/videos/short-03-un-numero-sin-fuente_v1.0.mp4",
          rule: "Un número sin fuente se verifica o se borra.",
          question: "¿Qué cifra de tu plan no puedes rastrear hoy?",
          transcript: "Canvas hecho por IA de Amazon con la cifra inventada: Miembros Prime representan el 74% de las ventas. Pausa: ¿Lo pondrías en tu junta? Falla: sin fuente. La cifra es inventada para este ejercicio. Regla: un número sin fuente se verifica o se borra. Pregunta: ¿Qué cifra de tu plan no puedes rastrear hoy?"
        },
        {
          id: "m1-04",
          shortTab: "4. Entorno",
          title: "Modelo en el vacío (Entorno)",
          duration: "50 s",
          file: "./media/videos/m1-04-entorno-ciego_v1.0.mp4",
          rule: "Ningún modelo sobrevive aislado de su entorno.",
          question: "¿Qué fuerza externa puede volver obsoleto tu plan en 12 meses?",
          transcript: "Modelo hecho por IA de plataforma educativa con las cuatro fuerzas externas en blanco: mercado, industria, tendencias clave y macroeconomía. Pausa: ¿Qué dejó fuera la IA? Falla: modelo en el vacío. Ignora hábitos cambiantes, opciones gratuitas con IA, regulación y bolsillo del cliente. Regla: ningún modelo sobrevive aislado de su entorno. Pregunta: ¿Qué fuerza externa puede volver obsoleto tu plan en 12 meses?"
        }
      ],
      audit: {
        prompt: "Le pides a la IA el Business Model Canvas de una plataforma que conecta técnicos independientes de mantenimiento con pequeños comercios. Esto aparece en los bloques clave:",
        artifact: "Segmentos: pequeños comercios que necesitan reparaciones rápidas. Propuesta de valor: aplicación móvil con geolocalización y pagos en línea. Ingresos: comisión del 18% por servicio completado. Tendencia: mercado en crecimiento del 32% anual.",
        hint: "Revisa tres cosas: si están todos los participantes de la plataforma, si la propuesta describe un beneficio o una herramienta, y si el 32% tiene fuente.",
        question: "¿Qué combinación de errores de criterio detectas aquí?",
        options: [
          {
            id: "a",
            label: "Falta el lado de los técnicos, la propuesta describe tecnología y el 32% no tiene fuente.",
            correct: true,
            feedback: "Exacto. Contiene los tres errores clásicos: omite un lado crítico de la plataforma (técnicos), confunde funciones tecnológicas con valor para el usuario y mete una cifra sin origen verificable."
          },
          {
            id: "b",
            label: "La comisión del 18% es muy baja; debería ser 30% desde el primer día.",
            correct: false,
            feedback: "Discutir el porcentaje antes de validar ambos lados del mercado y el origen del dato de crecimiento es afinar un modelo roto."
          },
          {
            id: "c",
            label: "Está bien planteado, solo falta detallar el bloque de socios clave.",
            correct: false,
            feedback: "Si no están los técnicos en Segmentos ni hay propuesta de valor para ellos, la plataforma no arranca."
          }
        ]
      },
      promptTitle: "Prompt para armar tu Business Model Canvas y revisar el entorno",
      promptTemplate: (ctx) => `Actúa como diseñador estratégico siguiendo los principios de Business Model Generation y Business Model Environment.

Proyecto: ${ctx.projectName || "[nombre del proyecto]"}
Objetivo: ${ctx.objective || "[objetivo de negocio]"}
Restricciones reales recogidas en mi organización: ${ctx.m1Tensions || "[pega lo que te dijeron colegas de operación, comercial o finanzas]"}
Fuerza externa que más me preocupa: ${ctx.m1Force || "[pega la fuerza externa identificada]"}

Haz lo siguiente:
1. Construye un primer borrador del Business Model Canvas (9 bloques). Si es una plataforma con dos o más lados, separa cada lado explícitamente. Escribe la propuesta de valor sin jerga tecnológica.
2. Analiza las 4 fuerzas del Business Model Environment con señales recientes y verificables (sin inventar porcentajes; si no tienes fuente, marca "sin dato verificado"): Mercado, Industria, Tendencias clave y Macroeconomía.
3. Señala 3 incoherencias entre los 9 bloques y las restricciones internas que te compartí.

Cierra con una lista de 3 supuestos frágiles de tu análisis que debo confirmar hablando con personas reales.`,
      checklist: [
        "¿Nombré todos los lados si mi modelo funciona como plataforma?",
        "¿Quité nombres de herramientas o tecnologías de la propuesta de valor?",
        "¿Cada cifra numérica tiene fuente verificable o está marcada como hipótesis?"
      ]
    },

    {
      id: "modulo-2",
      num: "02",
      shortTitle: "Propuesta de valor",
      title: "Separa lo que necesita el cliente de las funciones que vendes",
      book: "Value Proposition Design",
      timeEstimate: "15 min + 3 entrevistas breves",
      deliverable: "Perfil real del cliente con citas textuales y el dolor principal.",
      competency: "Construir una propuesta de valor con encaje real, separando los problemas verificados con clientes de las funciones asumidas desde la oficina.",
      whyNow: "Cuando imaginas el problema en una sala de juntas, terminas diseñando funciones que nadie pidió.",
      principle: "Trabajos, dolores y ganancias se descubren escuchando clientes, nunca en una sala de juntas.",
      summary: "Aprende a separar la vida real del cliente de tu catálogo de funciones y sintetiza entrevistas crudas sin sesgos.",
      vpcParts: {
        leftTitle: "Tu propuesta de valor (lo que tú ofreces)",
        left: [
          { name: "Productos y servicios", desc: "La lista concreta de lo que el cliente recibe o contrata." },
          { name: "Aliviadores de dolor", desc: "Exactamente cómo eliminas o reduces los frenos más urgentes." },
          { name: "Creadores de ganancia", desc: "Qué resultado concreto mejora o supera lo que el cliente espera." }
        ],
        rightTitle: "Perfil del cliente (existe aunque tú no existas)",
        right: [
          { name: "Trabajos del cliente", desc: "Qué intenta lograr o resolver en su día a día (en sus propias palabras)." },
          { name: "Dolores", desc: "Qué le frustra, le cuesta tiempo, dinero o riesgo cuando intenta lograrlo." },
          { name: "Ganancias", desc: "Qué resultado o señal le haría sentir que salió bien." }
        ]
      },
      workedExample: {
        context: "Ejemplo: servicio para clínicas dentales.",
        badTitle: "Perfil redactado desde oficina",
        bad: "Trabajo: usar un panel con IA. Dolor: no tener alertas automáticas. Ganancia: reportes en la nube.",
        goodTitle: "Perfil redactado desde entrevistas",
        good: "Trabajo: mantener ocupada la agenda del día. Dolor: 'pierdo tres horas los lunes confirmando y aun así me cancelan dos citas'. Ganancia: llenar huecos cancelados sin trabajo manual."
      },
      aiSummary: "La IA ordena tus notas crudas de entrevistas, separa hechos pasados de opiniones vagas y te avisa qué preguntas olvidaste hacer.",
      aiCorrections: [
        { ifText: "Si la IA llena 'Trabajos del cliente' mencionando tu app o servicio", thenText: "Pídele reescribir el lado derecho sin mencionar tu producto ni ninguna herramienta." },
        { ifText: "Si propone agregar 6 funciones nuevas", thenText: "Pídele conservar solo la que resuelve el dolor número uno y eliminar las demás por ahora." }
      ],
      fieldGuide: {
        title: "Guía de 3 preguntas para entrevistar sin vender tu idea",
        intro: "Habla con 3 a 5 personas que vivan el problema hoy (nunca amigos ni compañeros). No menciones tu solución al inicio:",
        questions: [
          "Cuéntame la última vez que tuviste este problema: ¿qué pasó exactamente?",
          "¿Cómo lo resolviste ese día y qué fue lo más molesto o caro de hacerlo así?",
          "Si pudieras quitar solo un paso de todo ese proceso hoy, ¿cuál sería?"
        ],
        weakAnswer: "Les expliqué la idea a 3 conocidos y todos dijeron que está muy buena y que la usarían.",
        strongAnswer: "Entrevisté a 4 dueños de clínicas. Tres repitieron que las cancelaciones del mismo día les dejan la hora del doctor vacía sin forma rápida de avisar a pacientes en espera."
      },
      evidenceTask: "Anota cuántas personas reales entrevistaste, sus citas textuales sin editar y el dolor más repetido.",
      evidenceLockLabel: "Registra al menos las entrevistas reales, citas textuales y el dolor principal antes de cerrar el módulo.",
      territoryFields: [
        { key: "interviewsCount", label: "Cuántas personas reales entrevistaste y qué perfil tienen", placeholder: "Ej. 4 dueños de clínicas dentales independientes en Monterrey", type: "text" },
        { key: "quotes", label: "Citas textuales exactas (qué dijeron sobre su problema)", placeholder: "Ej. \"Pierdo tres horas los lunes persiguiendo confirmaciones y aun así me cancelan dos citas.\"", type: "textarea" },
        { key: "topPain", label: "El dolor más urgente y frecuente que se repitió", placeholder: "Ej. Inasistencias sin aviso que dejan huecos imposibles de llenar el mismo día.", type: "textarea" }
      ],
      sampleEvidence: {
        interviewsCount: "5 dueños de clínicas dentales independientes (2 a 4 sillones)",
        quotes: "1) \"Pierdo tres horas cada lunes confirmando y aun así me cancelan dos citas.\" 2) \"No quiero otro tablero, quiero que el hueco se llene solo.\"",
        topPain: "Huecos de último momento imposibles de rellenar el mismo día sin trabajo manual de recepción."
      },
      audio: {
        id: "modulo-2",
        title: "Cápsula 2: El dolor se descubre en la calle",
        duration: "2 min",
        file: "./media/audio/modulo-2.m4a",
        paragraphs: [
          "Es muy cómodo diseñar la propuesta de valor en una sala de juntas. Y todavía más cómodo pedírsela a la IA. El problema es que tanto tú como el modelo tienden a confundir el producto que quieren vender con el trabajo real que el cliente intenta resolver.",
          "Cuando redactas el perfil del cliente desde el escritorio, escribes cosas como: necesitan una plataforma más intuitiva o quieren reportes automatizados. Eso no es un trabajo del cliente. Es tu catálogo disfrazado de empatía.",
          "El Value Proposition Canvas sirve para separar dos lados con una línea muy clara. De un lado va lo que ocurre en la vida del cliente, exista o no tu producto: qué intenta lograr, qué le frena o le duele, y qué considera una buena ganancia. Del otro lado va tu respuesta.",
          "Antes de enamorarte de una sola función extra, sal a escuchar a tres o cinco personas reales. Pregúntales por la última vez que tuvieron el problema, no por si les gustaría tu idea. Anota sus palabras exactas y luego pásaselas a la IA para detectar patrones sin maquillarlos."
        ]
      },
      videos: [
        {
          id: "m2-01",
          shortTab: "1. Dolor inventado",
          title: "Dolor de sala de juntas",
          duration: "50 s",
          file: "./media/videos/m2-01-dolor-de-sala-de-juntas_v1.0.mp4",
          rule: "El dolor se descubre en la calle, no en una junta.",
          question: "¿Qué palabra exacta usó un cliente real esta semana para su problema?",
          transcript: "Perfil hecho en oficina: quieren un panel con IA, no tener alertas, reportes en la nube. Escrito sin entrevistar a un solo cliente. Pausa: ¿Eso lo dijo un cliente? Falla: es tu solución. Nadie se despierta deseando un panel nuevo. Regla: el dolor se descubre en la calle, no en una junta. Pregunta: ¿Qué palabra exacta usó un cliente real esta semana para su problema?"
        },
        {
          id: "m2-02",
          shortTab: "2. Encaje falso",
          title: "Funciones sin encaje",
          duration: "50 s",
          file: "./media/videos/m2-02-encaje-falso_v1.0.mp4",
          rule: "Quita un dolor crítico antes de añadir extras.",
          question: "¿Qué función podrías borrar hoy sin que al cliente le importe?",
          transcript: "Propuesta hecha por IA con 6 mejoras nuevas: modo oscuro, chat integrado, plantillas, insignias, exportar colores y alertas sonoras. El dolor principal sigue intacto: tardar 3 semanas en arrancar. Pausa: ¿Dónde está el encaje? Falla: funciones sin encaje. Regla: quita un dolor crítico antes de añadir extras. Pregunta: ¿Qué función podrías borrar hoy sin que al cliente le importe?"
        }
      ],
      audit: {
        prompt: "Le pides a la IA el Perfil del Cliente para un software de planeación de inventarios. Te entrega estas tres líneas:",
        artifact: "Trabajos del cliente: adoptar un tablero predictivo con IA. Dolores: carecer de integraciones automáticas vía API. Ganancias: tener alertas en tiempo real en su teléfono.",
        hint: "Pregúntate si alguien que nunca ha oído hablar de tu software describiría así su problema del lunes por la mañana.",
        question: "¿Por qué este Perfil del Cliente está mal construido?",
        options: [
          {
            id: "a",
            label: "Falta mencionar la frecuencia de actualización de las alertas.",
            correct: false,
            feedback: "Eso sigue hablando de tu software, no de la vida ni las presiones reales del cliente."
          },
          {
            id: "b",
            label: "Describe las funciones del producto en lugar de los trabajos y dolores reales del cliente.",
            correct: true,
            feedback: "Correcto. Un buen perfil se entiende incluso si tu software nunca hubiera existido (por ejemplo: evitar quedarse sin producto estrella en fin de semana o no congelar capital en mercancía parada)."
          },
          {
            id: "c",
            label: "Debería incluir al menos diez puntos en cada sección.",
            correct: false,
            feedback: "Más cantidad inventada solo agrava el sesgo. Valen más tres dolores reales verificados en entrevistas."
          }
        ]
      },
      promptTitle: "Prompt para sintetizar tus entrevistas reales (VPC)",
      promptTemplate: (ctx) => `Actúa como investigador de clientes usando los principios de Value Proposition Design.

Proyecto: ${ctx.projectName || "[nombre del proyecto]"}
Perfil entrevistado: ${ctx.m2Profile || "[cantidad y perfil real de entrevistados]"}
Citas textuales crudas (sin editar):
${ctx.m2Quotes || "[pega aquí tus citas reales de clientes]"}

Dolor principal percibido: ${ctx.m2Pain || "[describe el dolor más repetido]"}

Necesito que hagas tres cosas sin endulzar ni confirmar mis sesgos:
1. Separa lo que son hechos observables del pasado vs. opiniones o deseos vagos en mis citas.
2. Arma el Perfil del Cliente (Trabajos, Dolores, Ganancias) usando únicamente palabras y problemas presentes en las citas. Si falta evidencia para algún punto, déjalo como "vacío por investigar".
3. Propón una versión mínima del Mapa de Valor que ataque solo el dolor más urgente y dime qué funciones comunes de la industria debería eliminar por ahora.

Cierra señalando 3 preguntas que debí hacer en las entrevistas y no hice.`,
      checklist: [
        "¿Hablé con personas que no son amigos ni colegas internos?",
        "¿Pregunté por hechos pasados en vez de preguntar si comprarían mi idea?",
        "¿El perfil del cliente se entiende sin nombrar mi producto?"
      ]
    },

    {
      id: "modulo-3",
      num: "03",
      shortTitle: "Pruebas de negocio",
      title: "Prueba primero el supuesto que puede matar tu idea",
      book: "Testing Business Ideas",
      timeEstimate: "15 min + 1 experimento de 5 a 7 días",
      deliverable: "Supuesto más riesgoso, criterio de descarte previo y resultado real.",
      competency: "Validar los supuestos más riesgosos del modelo mediante experimentos rápidos y de bajo costo que midan compromiso real antes de invertir de más.",
      whyNow: "Construir algo completo antes de comprobar que alguien lo necesita y paga por ello es la forma más cara de descubrir un error.",
      principle: "El objetivo no es probar que tienes razón, sino descubrir barato en qué te equivocas.",
      summary: "Prioriza lo que puede tumbar el proyecto, diseña una prueba que pida compromiso real y fija antes de salir qué resultado te hará ajustar o detenerte.",
      evidenceScale: [
        { level: "Nivel 1 · Muy débil", title: "Opinión", desc: "Encuestas hipotéticas, 'me gusta', aplausos en junta. Decir que sí es gratis.", strength: 20, strong: false },
        { level: "Nivel 2 · Media", title: "Tiempo", desc: "Agendan 20 minutos, comparten datos reales o participan en una prueba.", strength: 48, strong: false },
        { level: "Nivel 3 · Fuerte", title: "Compromiso", desc: "Carta de intención, lista de espera con datos o aprobación interna formal.", strength: 75, strong: false },
        { level: "Nivel 4 · La más fuerte", title: "Pago o recurso", desc: "Anticipo, piloto pagado o reserva con fecha y costo real.", strength: 100, strong: true }
      ],
      riskTypes: [
        { name: "Deseabilidad", desc: "¿Lo quieren de verdad?" },
        { name: "Factibilidad", desc: "¿Lo podemos construir y entregar?" },
        { name: "Viabilidad", desc: "¿Nos deja dinero o valor sostenible?" },
        { name: "Adaptabilidad", desc: "¿Aguanta cambios del entorno?" }
      ],
      workedExample: {
        context: "Ejemplo: validar si empresas medianas pagarán una suscripción mensual.",
        badTitle: "Experimento débil",
        bad: "Mandar encuesta preguntando '¿Comprarías este servicio? (1 al 5)' a 40 conocidos sin costo ni fecha.",
        goodTitle: "Experimento fuerte",
        good: "Ofrecer un piloto asistido de 30 días por $1,500 MXN a 15 clínicas y fijar antes de salir: 'si menos de 3 firman, pivotamos'."
      },
      aiSummary: "La IA investiga los mejores formatos de experimento para tu supuesto, redacta guiones o textos de página de prueba y te ayuda a fijar criterios de descarte claros.",
      aiCorrections: [
        { ifText: "Si la IA sugiere una encuesta de opinión", thenText: "Pídele cambiarla por una prueba donde el cliente tenga que arriesgar tiempo, reputación o dinero." },
        { ifText: "Si propone medir 'clics' o 'visitas' sin compromiso", thenText: "Pídele una acción más fuerte (agendar diagnóstico, firmar piloto o apartar cupo)." }
      ],
      fieldGuide: {
        title: "Plantilla rápida para correr tu prueba en 5 a 7 días",
        intro: "Antes de escribirle a una sola persona, define tres líneas:",
        questions: [
          "¿Qué supuesto único, si sale falso, te obligaría a detener o cambiar el proyecto?",
          "¿Qué número concreto define éxito y cuál te obliga a pivotar o parar?",
          "¿Qué vas a pedir a cambio para medir interés real (tiempo, compromiso o pago)?"
        ],
        weakAnswer: "Hablaré con algunos clientes la próxima semana para ver si les interesa.",
        strongAnswer: "Contactaré a 15 clínicas con una oferta de piloto de 30 días ($1,500 MXN). Si al menos 3 firman con fecha de inicio, seguimos; si menos de 3 firman, cambiamos de segmento."
      },
      evidenceTask: "Documenta el supuesto más riesgoso, el criterio que fijaste antes de salir y el resultado real obtenido.",
      evidenceLockLabel: "Documenta el supuesto letal, el criterio de descarte previo y el resultado real del experimento.",
      territoryFields: [
        { key: "hypothesis", label: "Supuesto más riesgoso que pusiste a prueba", placeholder: "Ej. Al menos 4 de 15 clínicas aceptarán pagar $1,500 MXN/mes por un piloto de 30 días.", type: "textarea" },
        { key: "killCriteria", label: "Criterio de descarte (qué resultado mata o cambia la idea)", placeholder: "Ej. Si menos de 3 clínicas firman compromiso con fecha de inicio, pivotamos el segmento o la oferta.", type: "textarea" },
        { key: "experimentResult", label: "Resultado real obtenido y qué arriesgó el cliente", placeholder: "Ej. 15 contactadas, 7 dieron cita de 20 min, 4 firmaron piloto pagado condicionado a recuperar citas.", type: "textarea" }
      ],
      sampleEvidence: {
        hypothesis: "Al menos 4 de 15 clínicas aceptarán un piloto pagado ($1,500 MXN/mes) usando un flujo asistido de 30 días antes de construir la app.",
        killCriteria: "Si menos de 3 clínicas firman compromiso con lista real de pacientes, detenemos la oferta actual y pivotamos.",
        experimentResult: "15 clínicas contactadas, 7 aceptaron reunión de 20 minutos, 4 firmaron piloto con cargo condicionado a recuperar al menos 2 citas al mes."
      },
      audio: {
        id: "modulo-3",
        title: "Cápsula 3: Matar supuestos barato",
        duration: "2 min",
        file: "./media/audio/modulo-3.m4a",
        paragraphs: [
          "Todo caso de negocio es una colección de suposiciones vestidas de certezas. La diferencia entre un equipo amateur y uno con criterio está en qué hace cuando descubre sus supuestos más frágiles.",
          "El impulso natural es buscar pruebas de que tenemos razón: hacer una encuesta amable entre conocidos, preguntar si les gustaría el servicio, enseñar pantallas bonitas. Eso se siente productivo, pero no reduce el riesgo. La gente dice que sí por cortesía porque decir que sí no cuesta nada.",
          "Un experimento sirve cuando ataca primero el supuesto que podría matar el proyecto: el más importante y el que hoy tiene menos evidencia. Y la evidencia pesa por lo que el cliente arriesga al responderte. Veinte minutos de su agenda valen más que cien me gusta. Una carta de intención o un pago anticipado pesan mucho más que cien opiniones.",
          "Aquí la IA brilla como taller de ejecución: pídele que diseñe los materiales de prueba y fije antes de salir qué resultado te hará seguir, ajustar o detenerte. Pero la prueba no ocurre en el chat. Ocurre afuera, frente a personas reales."
        ]
      },
      videos: [
        {
          id: "m3-01",
          shortTab: "1. Cortesía",
          title: "La opinión no es evidencia",
          duration: "50 s",
          file: "./media/videos/m3-01-opinion-no-es-evidencia_v1.0.mp4",
          rule: "La evidencia pesa por lo que el cliente arriesga.",
          question: "¿Qué arriesgó el cliente: tiempo, dinero o reputación?",
          transcript: "Encuesta hecha por IA: ¿Comprarías este servicio? 88% dijo que sí en una muestra de 25 colegas sin ningún compromiso. Pausa: ¿Te alcanza para invertir? Falla: mide cortesía. Decir que sí es gratis. Regla: la evidencia pesa por lo que el cliente arriesga. Pregunta: ¿Qué arriesgó el cliente: tiempo, dinero o reputación?"
        },
        {
          id: "m3-02",
          shortTab: "2. Lo más letal",
          title: "Prueba lo más letal primero",
          duration: "50 s",
          file: "./media/videos/m3-02-prueba-lo-mas-letal_v1.0.mp4",
          rule: "Ataca primero el supuesto que mata el proyecto.",
          question: "¿Qué tendría que ser falso para que detengas tu proyecto hoy?",
          transcript: "Matriz de Importancia contra Evidencia. El equipo prueba nombre, logo y colores (baja importancia), mientras deja sin probar: pagarán cada mes (alta importancia, sin evidencia). Pausa: ¿Qué pruebas primero? Falla: pruebas lo cómodo. El supuesto letal sigue vivo. Regla: ataca primero el supuesto que mata el proyecto. Pregunta: ¿Qué tendría que ser falso para que detengas tu proyecto hoy?"
        }
      ],
      audit: {
        prompt: "Tu equipo necesita validar si empresas medianas pagarán una suscripción mensual. La IA sugiere este experimento de una semana:",
        artifact: "Experimento propuesto: enviar un correo a 40 contactos preguntando '¿Crees que este servicio sería útil para tu empresa? Califica del 1 al 5'. Si el promedio supera 4.0, iniciar desarrollo del producto.",
        hint: "Revisa si responder un número del 1 al 5 le cuesta algo al cliente o si simplemente puede ser amable.",
        question: "¿Cómo corregirías este experimento antes de correrlo?",
        options: [
          {
            id: "a",
            label: "Aumentar la escala del 1 al 10 para obtener más precisión estadística.",
            correct: false,
            feedback: "Cambiar la escala de una pregunta hipotética sigue midiendo cortesía."
          },
          {
            id: "b",
            label: "Sustituir la pregunta de opinión por un llamado a acción con costo real (agendar diagnóstico con datos reales, firmar piloto o precomprar).",
            correct: true,
            feedback: "Correcto. Cuando el cliente arriesga tiempo, reputación interna o dinero, el resultado sí reduce incertidumbre de negocio."
          },
          {
            id: "c",
            label: "Enviar el mismo correo a 400 contactos en lugar de 40.",
            correct: false,
            feedback: "Multiplicar por diez una mala señal solo te da una falsa sensación de respaldo."
          }
        ]
      },
      promptTitle: "Prompt para diseñar tu experimento y criterio de descarte",
      promptTemplate: (ctx) => `Actúa como especialista en experimentación de negocios (principios de Testing Business Ideas).

Proyecto: ${ctx.projectName || "[nombre del proyecto]"}
Supuesto más riesgoso: ${ctx.m3Hypothesis || "[escribe la hipótesis más frágil de tu modelo]"}
Restricción de tiempo y presupuesto: ${ctx.constraint || "[ej. 7 días y $2,000 MXN]"}

Necesito lo siguiente:
1. Clasifica si este supuesto es de Deseabilidad, Factibilidad o Viabilidad.
2. Propón 2 experimentos rápidos (de menos de 7 días) con evidencia fuerte (que obliguen al cliente a arriesgar tiempo, reputación o dinero, nunca encuestas hipotéticas).
3. Redacta el criterio numérico de éxito y el criterio de descarte previo antes de ejecutar.
4. Entrega el borrador del artefacto mínimo (guión de llamada o texto de página de prueba) listo para salir hoy.

Señala al final qué podría sesgar mi interpretación cuando regrese con los datos.`,
      checklist: [
        "¿El experimento ataca el supuesto de mayor importancia y menor evidencia?",
        "¿Escribí el criterio de descarte antes de mirar los resultados?",
        "¿El cliente arriesgó tiempo, reputación o dinero real (no solo opinión)?"
      ]
    },

    {
      id: "modulo-4",
      num: "04",
      shortTitle: "Escenarios y decisión",
      title: "Usa simulaciones honestas y defiende tu decisión",
      book: "The Invincible Company + Innovation Accounting",
      timeEstimate: "20 min",
      deliverable: "Simulación de escenarios, tablero de aprendizaje y recomendación final.",
      competency: "Evaluar la viabilidad del proyecto con contabilidad de innovación y escenarios acotados por evidencia para defender una decisión clara ante comité, socios o inversionistas: escalar, pivotar o detener.",
      whyNow: "Hoy la IA corre miles de simulaciones en segundos. Saber cuándo esa gráfica sirve y cuándo solo maquilla adivinanzas protege la reputación de tu caso.",
      principle: "En exploración, el progreso se mide por reducción de incertidumbre por peso invertido.",
      summary: "Compara simulaciones con datos supuestos contra datos probados, registra tu aprendizaje real y recomienda escalar, pivotar o matar.",
      simGuide: [
        { num: "P10 (pesimista)", desc: "De cada 10 escenarios posibles, 9 salieron mejores que este número. Úsalo para ver si el peor caso es sobrevivible." },
        { num: "P50 (mediana)", desc: "El punto medio real entre todos los escenarios simulados." },
        { num: "P90 (optimista)", desc: "Solo 1 de cada 10 escenarios superó este valor. Nunca presupuestes asumiendo el P90." }
      ],
      workedExample: {
        context: "Ejemplo: cierre de evaluación antes de pedir el siguiente tramo de inversión.",
        badTitle: "Presentación con falsa precisión",
        bad: "'Según nuestra simulación Monte Carlo de 10,000 corridas, tenemos 84% de probabilidad de éxito', usando rangos tomados de un blog.",
        goodTitle: "Presentación con rigor y honestidad",
        good: "'Invertimos $10,500 MXN en pruebas reales: ya acotamos precio y demanda en 4 pilotos pagados. La retención al mes 3 sigue abierta; pedimos 60 días antes de escalar.'"
      },
      aiSummary: "La IA corre cálculos complejos de sensibilidad y Monte Carlo por ti y estructura el resumen ejecutivo. Tú decides qué datos merecen entrar y cuál es la recomendación.",
      aiCorrections: [
        { ifText: "Si la IA devuelve un único porcentaje de éxito sin mostrar los rangos", thenText: "Pídele listar de dónde salió el mínimo y el máximo de cada variable." },
        { ifText: "Si no hay datos reales para una variable clave", thenText: "Pídele no simularla todavía o mostrar qué tanto cambia el resultado al moverla." }
      ],
      fieldGuide: {
        title: "Cómo redactar tu decisión en 3 líneas",
        intro: "Tu comité solo necesita claridad en tres puntos antes de votar:",
        questions: [
          "¿Qué aprendimos con pruebas reales y cuánto nos costó aprenderlo?",
          "¿Qué riesgo importante sigue abierto todavía?",
          "¿Qué decisión exacta recomiendas hoy: escalar el siguiente tramo, pivotar o detener?"
        ],
        weakAnswer: "El proyecto va muy bien y recomendamos seguir avanzando con el plan.",
        strongAnswer: "Con 4 pilotos pagados reducimos el riesgo de precio y demanda ($10,500 MXN invertidos). La retención al mes 3 sigue incierta; recomendamos un tramo de 60 días antes de desarrollo total."
      },
      evidenceTask: "Elige tu recomendación ejecutiva final (escalar, pivotar o matar) y justifícala usando la evidencia acumulada.",
      evidenceLockLabel: "Registra tu decisión ejecutiva final y su justificación basada en evidencia.",
      territoryFields: [
        { key: "decision", label: "Decisión que recomiendas al comité", placeholder: "", type: "select", options: ["", "Escalar (siguiente tramo de inversión)", "Pivotar (ajustar segmento, oferta o modelo)", "Matar (detener y reasignar recursos)"] },
        { key: "rationale", label: "Por qué esta decisión se sostiene en evidencia real", placeholder: "Ej. Con 4 pilotos firmados y costo acotado en pruebas reales, justificamos un tramo de 60 días antes de escalar.", type: "textarea" }
      ],
      sampleEvidence: {
        decision: "Escalar (siguiente tramo de inversión)",
        rationale: "El piloto de 30 días confirmó demanda real con compromiso económico y acotó el rango de ticket inicial. Se solicita un tramo de 60 días para validar retención al mes 3 antes de invertir en desarrollo completo."
      },
      audio: {
        id: "modulo-4",
        title: "Cápsula 4: Cuándo sí sirve simular",
        duration: "2 min",
        file: "./media/audio/modulo-4.m4a",
        paragraphs: [
          "Hoy puedes pedirle a la IA una simulación Monte Carlo con diez mil iteraciones, curvas de sensibilidad y escenarios optimista, base y pesimista en menos de un minuto. Técnicamente es facilísimo. Estratégicamente es un peligro si no entiendes el principio que hay detrás.",
          "Una simulación calcula qué puede pasar dentro de un rango de variables conocido. Funciona bien cuando tienes datos reales que acotan ese rango. Cuando no tienes evidencia y metes rangos inventados en oficina, la computadora no descubre la verdad: solo multiplica tu adivinanza diez mil veces y la dibuja en una gráfica elegante.",
          "A eso se le llama falsa precisión. En innovación temprana no medimos el éxito con un retorno de inversión fantástico a cinco años. Lo medimos con contabilidad de innovación: cuánto riesgo logramos reducir por cada peso y cada semana que invertimos en aprender.",
          "Usa el simulador de este módulo para ver la diferencia con tus propios ojos: primero con datos supuestos y luego con datos probados. Tu trabajo al llegar al comité es defender con calma una de tres decisiones: escalar, pivotar o matar a tiempo."
        ]
      },
      videos: [
        {
          id: "m4-01",
          shortTab: "1. Falsa precisión",
          title: "Falsa precisión (Monte Carlo)",
          duration: "50 s",
          file: "./media/videos/m4-01-falsa-precision-monte-carlo_v1.0.mp4",
          rule: "Un Monte Carlo sin evidencia solo maquilla el azar.",
          question: "¿Qué rango de tu modelo viene de pruebas y cuál de suposiciones?",
          transcript: "Simulación Monte Carlo hecha por IA de 10,000 escenarios: 84% de probabilidad de éxito calculado con 3 variables supuestas en oficina y 0 pruebas reales. Pausa: ¿Qué tan real es ese 84%? Falla: falsa precisión. Basura entra, curva sale. Regla: un Monte Carlo sin evidencia solo maquilla el azar. Pregunta: ¿Qué rango de tu modelo viene de pruebas y cuál de suposiciones?"
        }
      ],
      audit: {
        prompt: "Antes de entrar al comité de inversión, un colega le pide a la IA una simulación Monte Carlo y pega esta diapositiva:",
        artifact: "Conclusión del modelo Monte Carlo (10,000 iteraciones): probabilidad de rentabilidad en el mes 12 igual a 84.2%. Supuestos usados: ticket de $1,200 a $2,500 MXN (estimado interno), conversión de 4% a 14% (promedio encontrado en blog), retención mensual de 70% a 95% (meta deseada).",
        hint: "Revisa de dónde salieron los mínimos y máximos de las tres variables antes de creerle al 84.2%.",
        question: "¿Qué postura de criterio debes defender en el comité?",
        options: [
          {
            id: "a",
            label: "Aceptar el 84.2% porque diez mil iteraciones eliminan el sesgo humano.",
            correct: false,
            feedback: "La cantidad de iteraciones nunca corrige la falta de evidencia en los rangos de entrada."
          },
          {
            id: "b",
            label: "Rechazar el 84.2% como decisión de inversión y exigir pruebas reales que acoten primero conversión y precio.",
            correct: true,
            feedback: "Exacto. Mientras los rangos vengan de metas deseadas y promedios genéricos, la simulación sirve para ver qué variable duele más, nunca para prometer un 84% de éxito."
          },
          {
            id: "c",
            label: "Subir el número de iteraciones a 100,000 para reducir el error.",
            correct: false,
            feedback: "Simular más veces sobre la misma suposición solo converge a una respuesta igual de equivocada."
          }
        ]
      },
      promptTitle: "Prompt para analizar escenarios y preparar tu decisión",
      promptTemplate: (ctx) => `Actúa como analista de contabilidad de innovación y simulación financiera (principios de The Invincible Company).

Proyecto: ${ctx.projectName || "[nombre del proyecto]"}
Resultado real del experimento (Módulo 3): ${ctx.m3Result || "[pega los números reales de tu prueba]"}
Variables que siguen siendo inciertas: ${ctx.m4Unknowns || "[ej. retención al mes 3, costo de adquisición]"}
Decisión preliminar: ${ctx.m4Decision || "[Escalar / Pivotar / Matar]"}

Necesito lo siguiente:
1. Separa explícitamente qué rangos de mi modelo están acotados por evidencia real y cuáles siguen siendo estimaciones.
2. Si existe suficiente evidencia, explica qué simulación de escenarios (ej. Monte Carlo o sensibilidad) conviene correr y qué rango honesto usar en cada variable (evita falsa precisión). Si NO hay evidencia suficiente, dime qué variable debo probar antes de simular.
3. Redacta un resumen de una página para mi comité (${ctx.sponsor || "[rol]"}) explicando cuánto se ha invertido en aprender, qué riesgo ya se redujo y qué tramo de inversión o cierre se recomienda.

Marca cualquier cifra que no provenga de mis datos como "supuesto pendiente de validar".`,
      checklist: [
        "¿Distinguí claramente entre rangos con evidencia real y rangos supuestos?",
        "¿Incluí la inversión realizada en aprender junto al riesgo reducido?",
        "¿Mi recomendación final es clara: escalar, pivotar o matar?"
      ]
    }
  ],

  demoCase: {
    interview: {
      projectName: "Confirmación inteligente de citas para clínicas dentales",
      objective: "Reducir las inasistencias en clínicas dentales independientes mediante confirmación y reasignación rápida de horarios.",
      sponsor: "Comité de Nuevos Productos",
      decisionDate: "2027-02-15",
      constraint: "6 semanas y $15,000 MXN para aprender antes de programar la plataforma completa.",
      q1: "no",
      q2: "no",
      q3: "si",
      quadrant: "Explorar (alta incertidumbre)"
    },
    evidence: {
      "modulo-1": {
        colleagues: "Sofía (operación y soporte) y Javier (finanzas)",
        tensions: "Cobrar suscripciones mensuales con facturación automática requiere integrar un tercero; además, las clínicas no quieren instalar otro sistema complejo junto a su agenda actual.",
        externalForce: "Los asistentes gratuitos integrados en apps de mensajería están bajando el precio percibido por recordatorios simples."
      },
      "modulo-2": {
        interviewsCount: "5 dueños de clínicas dentales independientes en Monterrey (2 a 4 sillones)",
        quotes: "1) \"Pierdo tres horas cada lunes confirmando y aun así me cancelan dos citas.\" 2) \"No quiero otro tablero, quiero que el hueco se llene solo.\" 3) \"Cuando un paciente no llega, pierdo la hora del doctor y el material.\"",
        topPain: "Huecos de último momento imposibles de rellenar el mismo día sin trabajo manual de la recepcionista."
      },
      "modulo-3": {
        hypothesis: "Al menos 4 de 15 clínicas aceptarán un piloto pagado ($1,500 MXN/mes) usando un flujo manual asistido por 30 días antes de que construyamos la app.",
        killCriteria: "Si menos de 3 clínicas firman compromiso de piloto con lista real de pacientes, detenemos la oferta actual y pivotamos.",
        experimentResult: "15 clínicas contactadas, 7 aceptaron reunión de 20 minutos, 4 firmaron piloto con cargo condicionado a recuperar al menos 2 citas canceladas al mes."
      },
      "modulo-4": {
        decision: "Escalar (siguiente tramo de inversión)",
        rationale: "El piloto de 30 días confirmó demanda real con compromiso económico y acotó el rango de ticket y retención inicial. Se solicita un tramo de 60 días para validar retención al mes 3 antes de invertir en desarrollo completo."
      }
    },
    accounting: [
      { id: "r1", hypothesis: "Las clínicas sufren pérdidas semanales por inasistencias", evidence: "5 entrevistas reales con citas textuales", cost: "$2,500 MXN", risk: "Bajo", decision: "Validado" },
      { id: "r2", hypothesis: "Aceptarán pagar $1,500 MXN/mes sin software complejo", evidence: "4 de 15 clínicas firmaron piloto pagado", cost: "$8,000 MXN", risk: "Medio", decision: "Validado en piloto" },
      { id: "r3", hypothesis: "La retención al mes 3 superará 80%", evidence: "Sin datos todavía (piloto en curso)", cost: "$4,500 MXN", risk: "Alto", decision: "Probar siguiente" }
    ]
  }
};
