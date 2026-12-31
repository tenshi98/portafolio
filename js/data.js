/***********************************************/
var tecnologiasUsadas = [
    {IMG: "assets/icons/node-js.svg",            Titulo: "Node.js"},
    {IMG: "assets/icons/react.svg",              Titulo: "React.js"},
    {IMG: "assets/icons/angular.svg",            Titulo: "Angular"},
    {IMG: "assets/icons/vue.svg",                Titulo: "Vue"},
    {IMG: "assets/icons/nestjs.svg",             Titulo: "Nest.js"},
    {IMG: "assets/icons/java.svg",               Titulo: "Java"},
    {IMG: "assets/icons/php.svg",                Titulo: "PHP"},
    {IMG: "assets/icons/python.svg",             Titulo: "Python"},
    {IMG: "assets/icons/typescript.svg",         Titulo: "Typescript"},
    {IMG: "assets/icons/codeigniter.svg",        Titulo: "Codeigniter"},
    {IMG: "assets/icons/laravel.svg",            Titulo: "Laravel"},
    {IMG: "assets/icons/cakephp.svg",            Titulo: "Cakephp"},
    {IMG: "assets/icons/github.svg",             Titulo: "Github"},
    {IMG: "assets/icons/docker.svg",             Titulo: "Docker"},
    {IMG: "assets/icons/jenkins.svg",            Titulo: "Jenkins"},
    {IMG: "assets/icons/sqlserver.svg",          Titulo: "Microsoft SQL Server"},
    {IMG: "assets/icons/mongodb.svg",            Titulo: "Mongo DB"},
    {IMG: "assets/icons/mysql.svg",              Titulo: "MySQL"},
    {IMG: "assets/icons/mariadb.svg",            Titulo: "Maria DB"},
    {IMG: "assets/icons/firebase.svg",           Titulo: "Firebase"},
];

/***********************************************/
var cursos = [
    {
        Ano: "2026",
        Cursos : [
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Desarrollando con la Claude API",                                                                        Link: "https://academy.claude.com/verify/0fac4145bfbe07392c41b1ddae257b9f",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Acceso a Claude con la API<br>- Acceso a la API<br>- Obtener una clave de API<br>- Haciendo una solicitud<br>- Conversaciones de múltiples turnos<br>- Indicaciones del sistema<br>- Temperatura<br>- Streaming de respuestas<br>- Datos estructurados<br>- Cuestionario sobre el acceso a Claude con la API<br>Evaluación de prompts<br>- Evaluación de prompts<br>- Un flujo de trabajo típico de evaluación<br>- Generación de conjuntos de datos de prueba<br>- Ejecutando la evaluación<br>- Evaluación basada en modelos<br>- Calificación basada en código<br>- Cuestionario sobre evaluación de prompts<br>Técnicas de ingeniería de prompts<br>- Ingeniería de prompts<br>- Ser claro y directo<br>- Ser específico<br>- Estructura con etiquetas XML<br>- Proporcionar ejemplos<br>- Cuestionario sobre técnicas de ingeniería de prompts<br>Uso de herramientas con Claude<br>- Introducción al uso de herramientas<br>- Descripción general del proyecto<br>- Funciones de herramientas<br>- Esquemas de herramientas<br>- Manejo de bloques de mensajes<br>- Envío de resultados de herramientas<br>- Conversaciones de múltiples turnos con herramientas<br>- Implementando múltiples turnos<br>- Usar múltiples herramientas<br>- Llamadas a herramientas de grano fino<br>- La herramienta de edición de texto<br>- La herramienta de búsqueda web<br>- Cuestionario sobre el uso de herramientas con Claude<br>RAG y búsqueda agéntica<br>- Introducción a la Generación Aumentada por Recuperación<br>- Estrategias de fragmentación de texto<br>- Embeddings de texto<br>- El flujo completo de RAG<br>- Implementación del flujo RAG<br>- Búsqueda léxica BM25<br>- Un pipeline RAG multi-índice<br>Funciones de Claude<br>- Pensamiento extendido<br>- Soporte de imágenes<br>- Compatibilidad con PDF<br>- Citas<br>- Almacenamiento en caché de prompts<br>- Reglas del almacenamiento en caché de prompts<br>- El almacenamiento en caché de prompts en acción<br>- Ejecución de código y la Files API<br>- Cuestionario sobre las funciones de Claude<br>Model Context Protocol<br>- Introducción a MCP<br>- Clientes MCP<br>- Configuración del proyecto<br>- Definición de herramientas con MCP<br>- El inspector del servidor<br>- Implementación de un cliente<br>- Definición de recursos<br>- Acceso a recursos<br>- Definición de prompts<br>- Prompts en el cliente<br>- Cuestionario sobre Model Context Protocol<br>Aplicaciones de Anthropic <br>- Claude Code y Computer Use<br>- Apps de Anthropic: Claude Code y uso de la computadora<br>- Configuración de Claude Code<br>- Claude Code en acción<br>- Agregar servidores MCP a Claude Code<br>Agentes y flujos de trabajo<br>- Agentes y flujos de trabajo<br>- Flujos de trabajo de paralelización<br>- Encadenamiento de flujos de trabajo<br>- Flujos de trabajo de enrutamiento<br>- Agentes y herramientas<br>- Inspección del entorno<br>- Flujos de trabajo vs agentes<br>- Cuestionario sobre agentes y flujos de trabajo"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "AI Fluency para builders",                                                                               Link: "https://academy.claude.com/verify/d673f3a1d0cd071b25dcfbcfbf37cd08",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Introducción y el framework de AI Fluency<br>- Bienvenido a AI Fluency para builders<br>- El Marco 4D<br>Cómo funciona la IA<br>- Capacidades y limitaciones de la IA<br>El framework de las 4D para builders<br>- Delegación y el kit de herramientas del constructor<br>- Descripción y construcción de grandes cosas<br>Discernimiento para builders<br>- Discernimiento para código<br>- Discernimiento para la experiencia de usuario<br>Uniendo todo<br>- Respalda lo que construyes<br>Cerrando<br>- Cierre y mirando hacia adelante"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Construir equipos humano-agente efectivos (beta)",                                                       Link: "https://academy.claude.com/verify/32291d114ffb7a86d9065b9ef24d9344",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>El cambio hacia lo multijugador<br>- Por qué importa la IA multijugador<br>Qué hace que un agente sea un compañero de equipo<br>- ¿En qué se diferencia un agente multijugador de las herramientas de IA tradicionales?<br>- Cómo se ve un equipo humano-agente sólido<br>Preparar a tu organización<br>- Lista de verificación organizacional<br>- Algunas formas prácticas de empezar"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Introducción a las capacidades y limitaciones de la IA",                                                 Link: "https://academy.claude.com/verify/487021d4cd8d5d43f725829644b83fc3",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Primeros pasos<br>- Introducción a las capacidades y limitaciones de la IA<br>- A Qué Nos Referimos con IA<br>- Cómo la IA Adquiere su Carácter<br>Predicción del Siguiente Token<br>- Predicción del Siguiente Token<br>- Pruébalo: Predicción del siguiente token<br>Conocimiento<br>- Conocimiento<br>- Pruébalo: Conocimiento<br>Memoria de trabajo<br>- Memoria de trabajo<br>- Pruébalo: Memoria de trabajo<br>Capacidad de dirección<br>- Dirigibilidad<br>- Pruébalo: Capacidad de dirección<br>Juntando todo y próximos pasos<br>- Cuando las propiedades colisionan<br>- Próximos pasos"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "AI Fluency: Marco y fundamentos",                                                                        Link: "https://academy.claude.com/verify/dd25c17e6093af7e5b4c6bba2e4b5a06",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Introducción a AI Fluency<br>- Introducción a la Fluidez en IA<br>El marco de AI Fluency<br>- ¿Por qué necesitamos la Fluidez en IA?<br>- El Framework de las 4D<br>Análisis profundo 1: ¿Qué es la IA generativa? (Parte 1)<br>- Fundamentos de la IA generativa<br>- Capacidades y limitaciones<br>Delegación<br>- Una mirada más cercana a la Delegación<br>- Planificación de proyectos y delegación<br>Descripción<br>- Una mirada más cercana a la Descripción<br>Análisis profundo 2: Técnicas efectivas de creación de prompts<br>- Técnicas de prompting efectivas<br>Discernimiento<br>- Una mirada más cercana al Discernimiento<br>El ciclo Descripción-Discernimiento<br>- El ciclo de Descripción-Discernimiento<br>Diligencia<br>- Una mirada más cercana a la Diligencia<br>Conclusión e insignia<br>- Conclusión"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Implementar Claude Enterprise con confianza: las cinco decisiones que dan forma a tu implementación",    Link: "https://academy.claude.com/verify/86cb9e2fedb03f93a75d958c09cf06c3",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>El plan<br>- Cinco decisiones y el marco<br>- Propietarios y admisión<br>- Requisitos previos<br>Estructura e Identidad<br>- Una organización o varias<br>- Tus grupos<br>Acceso<br>- Las superficies que recibe cada grupo<br>- Conectores<br>Gobernanza<br>- Gobernar las personalizaciones<br>Gasto<br>- Límites de gasto<br>- Gestión del gasto<br>Visibilidad<br>- Visibilidad: lo que puedes medir<br>- Señales de adopción<br>Tu implementación<br>- Cómo se conectan las decisiones<br>- Cuando llega un nuevo producto"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Build an MCP server",                                                                                    Link: "https://academy.claude.com/verify/d448dbaf866cf3c3a9c6ce85e75ae922",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Para qué sirve un servidor MCP y un primer ejemplo<br>- Elegir entre llamadas directas a la API, una interfaz de línea de comandos (CLI) y un servidor MCP<br>- Crear herramientas MCP basadas en las tareas que los usuarios le piden a Claude que realice<br>- Probar las herramientas MCP con el MCP Inspector<br>- Añadir un servidor MCP a Claude Code<br>Redactar descripciones de herramientas y mensajes de error<br>- Redactar descripciones para tus herramientas MCP<br>- Redactar mensajes de error para tus herramientas MCP<br>Decidir qué exponer<br>- Elegir entre herramientas, recursos y prompts de MCP<br>- Añadir un recurso a tu servidor MCP<br>- Añadir un prompt a tu servidor MCP<br>Ofrecerlo a otras personas<br>- Asignar una URL a tu servidor MCP<br>- Elegir una opción de inicio de sesión para tu servidor MCP<br>- Transferir datos de una herramienta MCP a otra<br>- Evitar que las herramientas MCP de larga ejecución agoten su tiempo de espera"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Model Context Protocol: Temas avanzados",                                                                Link: "https://academy.claude.com/verify/48a63079ebe989a1a61ab90fec116b96",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Funciones principales de MCP<br> - Muestreo<br> - Recorrido de muestreo<br> - Notificaciones de registro y progreso<br> - Recorrido por las notificaciones<br> - Roots<br> - Recorrido por Roots<br>Transportes y comunicación<br> - Tipos de mensajes JSON<br> - El transporte STDIO<br> - El transporte StreamableHTTP<br> - StreamableHTTP en profundidad<br> - Estado y el transporte StreamableHTTP"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Introducción a Model Context Protocol",                                                                  Link: "https://academy.claude.com/verify/2666a28f8fae74e1162f23ab125b79e1",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Introducción<br> - Introducción a MCP<br> - Clientes MCP<br>Práctica con servidores MCP<br> - Definiendo herramientas con MCP<br> - El inspector del servidor<br>Conexión con clientes MCP<br> - Implementación de un cliente<br> - Definición de recursos<br> - Acceso a recursos<br> - Definición de prompts<br> - Prompts en el cliente"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Claude Code en acción",                                                                                  Link: "https://academy.claude.com/verify/17b9d46a89142ef340b8a9d7a8e35199",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Dirige el trabajo<br> - Dirigir sesiones largas<br>Configura Claude<br> - Escribir un CLAUDE.md que Claude realmente siga<br> - Habilidades de verificación<br> - Modos de permisos<br> - Hooks<br>Automatiza el trabajo repetitivo<br> - Tareas programadas y headless<br> - GitHub Actions y Code Review<br>Verifica y comparte<br> - Confía en eso: cómo verificar ejecuciones sin supervisión<br> - Plugins"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Claude Platform 101",                                                                                    Link: "https://academy.claude.com/verify/fd5d2c4fa4f456e5c57afe0dafa812f0",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>¿Qué es la Claude Platform?<br> - ¿Qué es Claude Platform?<br> - Tu primera llamada a la API<br> - Elegir el modelo adecuado<br>Enseñando a tu agente<br> - El bucle del agente explicado<br> - ¿Qué es el uso de herramientas?<br> - ¿Qué es el pensamiento?<br>Extendiendo tu agente<br> - Herramientas integradas<br> - Skills<br> - MCP<br> - Gestión del contexto<br>Agentes administrados<br> - ¿Qué son los agentes administrados?<br> - Creación de tu primer agente gestionado<br>Creando con Claude Code<br> - Construyendo con Claude Code"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Introducción a Claude Tag",                                                                              Link: "https://academy.claude.com/verify/1e44816e893e4ecdfb5038c239ddd2f3",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Primeros pasos con Claude Tag<br> - Menciona a Claude para ver qué puedes hacer<br> - Claude en un DM<br> - Claude en un canal público<br> - Claude en un canal privado<br> - Elige el lugar adecuado para el trabajo<br>Moldea cómo trabaja Claude en tus canales<br> - Perfecciona el trabajo de Claude a través de la memoria y las instrucciones<br> - Proactividad: deja que Claude responda sin ser etiquetado<br> - Pon el trabajo recurrente en un horario<br>Ejecuta bien una tarea<br> - Escribe una solicitud con la que Claude pueda trabajar<br>Amplía la responsabilidad de Claude a tareas más grandes y trabajo continuo<br> - Amplía lo que Claude posee<br> - Revisa los hábitos de tu equipo"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Claude Cowork",                                                                                          Link: "https://academy.claude.com/verify/c0afd886246083e312d857039ef1b35e",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Conoce Claude Cowork<br> - Qué es Claude Cowork<br> - Configurar Claude Cowork<br> - Lo que Claude Cowork puede hacer por ti<br> - Encárgale a Claude Cowork tu primera tarea<br>Haz que Claude Cowork sea tuyo<br> - Obtén mejores resultados más rápido<br> - Contexto permanente: instrucciones globales y proyectos<br> - Skills: enseña a Claude Cowork a tu manera<br> - Plugins: Codifica la experiencia de tu equipo<br>Usa Claude donde sea que trabajes<br> - Claude in Chrome<br> - Claude for Microsoft 365<br>Compartir y seguridad en Claude Cowork<br> - Buenas prácticas para trabajar de forma segura<br> - Validación de skills para plugins<br> - Comparte lo que construyes con tu equipo<br> - Cierre y próximos pasos"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Claude Code 101",                                                                                        Link: "https://academy.claude.com/verify/ae772455ea3fa9ddbd3ba51839e3cc1b",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>¿Qué es Claude Code?<br> - ¿Qué es Claude Code?<br> - Cómo funciona Claude Code<br>Tu primer prompt<br> - Instalación de Claude Code<br> - Tu primer prompt<br>Flujos de trabajo diarios<br> - El flujo de trabajo explorar → planificar → codificar → confirmar<br> - Gestión del contexto<br> - Revisión de código<br>Personalizando Claude Code<br> - El archivo CLAUDE.md<br> - Subagentes<br> - Skills<br> - MCP<br> - Hooks"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Anthropic"],                                   Nombre: "Claude 101",                                                                                             Link: "https://academy.claude.com/verify/7508d99bd0baa382032913c394482d91",           TextLink: "(Ver certificado en Anthropic)",       Contenido: "<strong>Temario: </strong><br>Conoce a Claude<br> - ¿Qué es Claude?<br> - Tu primera conversación con Claude<br> - Obtener mejores resultados<br> - Cómo trabajarás con Claude en tu escritorio<br>Organizando tu trabajo y conocimiento<br> - Introducción a los proyectos<br> - Crear con artifacts<br> - Trabajar con skills<br>Ampliando el alcance de Claude<br> - Conectando tus herramientas<br> - Búsqueda empresarial<br> - Research para investigaciones profundas<br>Uniendo todo<br> - Claude en acción: casos de uso por rol<br> - Otras formas de trabajar con Claude"},
            {Categoria: ["AgentesIA", "IAGenerativa"],                                                Nombre: "Domina ChatGPT y la IA Generativa con este Curso Completo",                                              Link: "https://ude.my/UC-f69f3c28-d430-4110-8eaf-2c9bf8233aa5/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Preparación de las Herramientas<br> - Sección 3: Introducción a ChatGPT e Inteligencia Artificial Generativa<br> - Sección 4: ¿Cómo funciona ChatGPT?<br> - Sección 5: Prompt Engineering<br> - Sección 6: Más sobre Prompt Engeeniering<br> - Sección 7: Inteligencia Artificial para la Vida Profesional y laboral<br> - Sección 8: ChatGPT para Programación<br> - Sección 9: Inteligencia Artificial para Programadores<br> - Sección 10: Desarrollo de Aplicaciones con ChatGPT: Gestor de Tareas<br> - Sección 11: Desarrollo de Aplicaciones con ChatGPT: Aplicación del Clima con API<br> - Sección 12: Inteligencia Artificial para Crear Contenido<br> - Sección 13: ChatGPT para Creación de Contenido<br> - Sección 14: Creación de imágenes con IA<br> - Sección 15: Despedida<br> - Sección 16: Bonus Extra"},
            {Categoria: ["AgentesIA", "IAGenerativa"],                                                Nombre: "ChatGPT: De fundamentos de IA a proyectos avanzados",                                                    Link: "https://ude.my/UC-74c842eb-672e-4d77-a356-c16e1a3c4e81/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción e Historia de la Inteligencia Artificial<br> - Sección 2: ¿Cómo fue entrenado ChatGPT y qué modelos existen?<br> - Sección 3: Primeros Pasos: Interfaz, Herramientas y Modelos ChatGPT<br> - Sección 4: Escritura de Prompts: Desde lo básico hasta lo avanzado<br> - Sección 5: Usos cotidianos de ChatGPT<br> - Sección 6: ChatGPT en educación - Apoyo a estudiantes y docentes<br> - Sección 7: ChatGPT para profesionales y emprendedores<br> - Sección 8: Funciones avanzadas aplicadas al marketing<br> - Sección 9: Proyecto Final: Aplica lo Aprendido<br> - Sección 10: Cierre y próximos pasos"},
            {Categoria: ["AgentesIA", "IAGenerativa"],                                                Nombre: "Desarrolla Aplicaciones con ChatGPT. Con Proyectos reales",                                              Link: "https://ude.my/UC-6b8a73a3-3a11-4a6d-bfea-e757bca44639/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Sobre ChatGPT<br> - Sección 3: ChatGPT como asistente<br> - Sección 4: Aplicaciones Python en minutos<br> - Sección 5: Sitios web en minutos<br> - Sección 6: Aplicaciones Javascript en minutos<br> - Sección 7: Aplicaciones NodeJs en minutos<br> - Sección 8: Aplicaciones en C en minutos<br> - Sección 9: Despedida<br> - Sección 10: Bonus extra"},
            {Categoria: ["AgentesIA", "IAGenerativa"],                                                Nombre: "DeepSeek R1 IA: 25 proyectos de IA para principiantes",                                                  Link: "https://ude.my/UC-4c74a61d-600a-4fd4-9ff9-7019b2db0aa5/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Intro a DeepSeek AI: 25 Proyectos Prácticos para Desarrolladores de IA<br> - Sección 2: Procesamiento de Texto e IA NLP<br> - Sección 3: Chatbots y Asistentes Virtuales<br> - Sección 4: IA para Automatización y Productividad<br> - Sección 5: IA para Desarrolladores y Código<br> - Sección 6: IA para Negocios y Análisis de Datos"},
            {Categoria: ["AgentesIA", "IAGenerativa"],                                                Nombre: "IA Full-Stack con Ollama: Llama, Deepseek, Mistral, QwQ",                                                Link: "https://ude.my/UC-cf374fa7-4b91-401f-8fd7-8806f944a79c/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Inicio Rápido - Configuración de Ollama y Primer Modelo de IA<br> - Sección 2: IA para Procesamiento de Texto (NLP y LLMs)<br> - Sección 3: IA para Bots Conversacionales y Asistentes"},
            {Categoria: ["Otros", "Productividad"],                                                   Nombre: "Digitaliza tu Negocio - Transformación Digital",                                                         Link: "https://ude.my/UC-62f752c3-4146-4653-8769-775d6ec45660/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a la transformación digital<br> - Sección 2: Análisis de la situación actual<br> - Sección 3: Plan y Marco de Transformación Digital"},
            {Categoria: ["IAGenerativa"],                                                             Nombre: "Claude Code 101",                                                                                        Link: "",                                                                             TextLink: "(Curso gratuito en DataCamp)",         Contenido: ""},
            {Categoria: ["IAGenerativa"],                                                             Nombre: "Claude 101",                                                                                             Link: "",                                                                             TextLink: "(Curso gratuito en DataCamp)",         Contenido: ""},
            {Categoria: ["IAGenerativa"],                                                             Nombre: "Software Development with Claude Code",                                                                  Link: "",                                                                             TextLink: "(Curso gratuito en DataCamp)",         Contenido: ""},
            {Categoria: ["Ofimatica", "Productividad", "IAGenerativa"],                               Nombre: "Automatiza Google Sheets con ChatGPT y Apps Script",                                                     Link: "https://ude.my/UC-488ebdc6-91b4-4aa3-b268-902613b1c734/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Preparación de Herramientas<br> - Sección 3: Introducción a ChatGPT + Google Sheets<br> - Sección 4: Crear Funciones con ChatGPT dentro de Google Sheets<br> - Sección 5: Otras Funciones de ChatGPT en Sheets<br> - Sección 6: Automatización con Triggers<br> - Sección 7: Usos Reales de ChatGPT con Google Sheets<br> - Sección 8: Despedida<br> - Sección 9: Bonus extra"},
            {Categoria: ["Backend", "Frameworks", "Java"],                                            Nombre: "Curso: Microservicios con Spring Cloud",                                                                 Link: "",                                                                             TextLink: "(Curso de pago en TodoCode)",          Contenido: ""},
            {Categoria: ["Ofimatica", "Productividad", "IAGenerativa", "BusinessIntelligence"],       Nombre: "Power BI de Cero a Avanzado Power Query, DAX y Copilot",                                                 Link: "https://ude.my/UC-9f2b7809-3439-428b-a4fd-5f6cf0bc12b1/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Cómo está formado el curso?<br> - Sección 2: Parte 1: Power BI: Inicia en el mundo del análisis de datos<br> - Sección 3: Parte 1: Conceptos<br> - Sección 4: Parte 1: Conexiones a Datos<br> - Sección 5: Parte 1: Power Query<br> - Sección 6: Parte 1: Transformaciones de Datos<br> - Sección 7: Parte 1: Visualización de Datos<br> - Sección 8: Parte 1: Introducción a DAX<br> - Sección 9: Parte 1: Diseño de Reportes en Power BI<br> - Sección 10: Parte 1: Práctica Final: Desarrollo de un reporte en Power BI<br> - Sección 11: Parte 1: Conclusiones<br> - Sección 12: Parte 2: Funciones DAX, mapas y gráficos avanzados en Power BI<br> - Sección 13: Parte 2: Preparación de datos con Power Query<br> - Sección 14: Parte 2: Introducción a Funciones DAX<br> - Sección 15: Parte 2: Funciones DAX Medidas de agregación<br> - Sección 16: Parte 2: Funciones DAX Textos e iconos<br> - Sección 17: Parte 2: Tablas Calculadas con Funciones DAX I<br> - Sección 18: Parte 2: Tablas Calculadas con Funciones DAX II<br> - Sección 19: Parte 2: Funciones DAX & Enriquecimiento de Datos<br> - Sección 20: Parte 2: Gráficos Avanzados<br> - Sección 21: Parte 2: Storytelling y introducción a principios de diseños de reportes<br> - Sección 22: Parte 2: Conclusiones<br> - Sección 23: Parte 3: Funciones DAX avanzadas, Objetos IA y dashboards en Power BI<br> - Sección 24: Parte 3: Conexiones a SQL<br> - Sección 25: Parte 3: Fuciones DAX Avanzadas<br> - Sección 26: Parte 3: Objetos de IA en Power BI<br> - Sección 27: Parte 3: Dashboards efectivos<br> - Sección 28: Parte 3: Conclusiones<br> - Sección 29: Parte 4: Dashboards y análisis de proyectos reales en Power BI<br> - Sección 30: Parte 4: Metodología Construcción de Dashboard<br> - Sección 31: Parte 4: Análisis (Básico - Intermedio): Analizando los accidentes viales<br> - Sección 32: Parte 4: Análisis (Intermedio - Avanzado): Análisis de Ventas<br> - Sección 33: Parte 4: Análisis (Experto): Análisis de Producción y Capacidad Instalada<br> - Sección 34: Parte 4: Conclusiones<br> - Sección 35: Parte 5: Funciones DAX con ChatGPT<br> - Sección 36: Parte 5: Dashboards + ChatGPT (Proyecto 1)<br> - Sección 37: Parte 5: Dashboards + ChatGPT (Proyecto 2)<br> - Sección 38: Parte 6: Power BI + IA con Copilot<br> - Sección 39: Terminaste"},
            {Categoria: ["Ofimatica", "Productividad"],                                               Nombre: "Microsoft PowerPoint: Crea presentaciones profesionales",                                                Link: "https://ude.my/UC-6706c939-40d5-4401-bafc-fc7342fcd9c8/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción Comienza por aquí<br> - Sección 2: Objetos<br> - Sección 3: Diseño<br> - Sección 4: Transiciones<br> - Sección 5: Animaciones<br> - Sección 6: Presentación<br> - Sección 7: Trucos Profesionales<br> - Sección 8: Presentaciones<br> - Sección 9: Fin curso"},
            {Categoria: ["Ofimatica", "Productividad"],                                               Nombre: "PowerPoint desde Principiante hasta Intermedio",                                                         Link: "https://ude.my/UC-784438cc-7d4b-49ac-b838-dc3b7ad074ba/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Comenzamos con PowerPoint<br> - Sección 3: Insertar texto , formas y vínculos<br> - Sección 4: configuración Avanzada de PowerPoint<br> - Sección 5: Conversiones de documento<br> - Sección 6: Fin"},
            {Categoria: ["Ofimatica", "Productividad", "Finanzas"],                                   Nombre: "Modelización financiera: curso completo de finanzas en Excel",                                           Link: "https://ude.my/UC-07c5226f-d123-4fa9-83ed-c658e6f3d2b2/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introduccion<br> - Sección 2: las bases de la modelización financiera<br> - Sección 3: Presentación del modelo<br> - Sección 4: Construcción de las hipótesis y fundamentos de un modelo multiescenario<br> - Sección 5: Valoración de empresa<br> - Sección 6: Modelización de la pestaña Fuentes y usos y del calendario de la deuda<br> - Sección 7: Construcción del Business Plan y cálculo de la TIR<br> - Sección 8: Conclusión y Bonus"},
            {Categoria: ["Ofimatica", "Productividad"],                                               Nombre: "Microsoft Excel: De Principiante a Avanzado",                                                            Link: "https://ude.my/UC-e07a889b-a247-44fd-b033-deeb8ab45383/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a Microsoft Excel<br> - Sección 2: Gestión del Libro de Trabajo<br> - Sección 3: Manejo & Navegación de Hojas de Cálculo<br> - Sección 4: Formato de Celdas<br> - Sección 5: Modificaciones Básicas con Celdas<br> - Sección 6: Fórmulas y Funciones<br> - Sección 7: Ordenar y Filtrar<br> - Sección 8: Gráficos en Excel<br> - Sección 9: Tablas Dinámicas<br> - Sección 10: Impresión<br> - Sección 11: Cierre conceptos básicos<br> - Sección 12: Introducción Análisis de Datos<br> - Sección 13: Trabajar con Rangos Definidos en Excel<br> - Sección 14: Funciones Avanzadas<br> - Sección 15: Formato Condicional<br> - Sección 16: Gráficos Especializados<br> - Sección 17: Protección y Validación de Datos<br> - Sección 18: Manejo de Información con Tablas Definidas<br> - Sección 19: Gestión de Información con Tablas Dinámicas<br> - Sección 20: Gráficos Dinámicos<br> - Sección 21: Gestión de Datos con Power Querie<br> - Sección 22: Implementación de Indicadores con Power Pivot<br> - Sección 23: Herramientas para el análisis de Datos<br> - Sección 24: Creación de Dashboard<br> - Sección 25: Termino del curso<br> - Sección 26: Cuestionario final curso"},
            {Categoria: ["Ofimatica", "Productividad"],                                               Nombre: "Fórmulas, Gráficas, Tablas Dinámicas con Microsoft Excel",                                               Link: "https://ude.my/UC-a3e03b2f-9127-491d-8814-f015aeaaf65d/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a Microsoft Excel<br> - Sección 2: Gestión del Libro de Trabajo<br> - Sección 3: Manejo & Navegación de Hojas de Cálculo<br> - Sección 4: Formato de Celdas<br> - Sección 5: Modificaciones Básicas con Celdas<br> - Sección 6: Fórmulas y Funciones<br> - Sección 7: Ordenar y Filtrar<br> - Sección 8: Gráficos en Excel<br> - Sección 9: Tablas Dinámicas<br> - Sección 10: Impresión<br> - Sección 11: Cierre"},
            {Categoria: ["Ofimatica", "Productividad", "Finanzas"],                                   Nombre: "Examen MO-200 Microsoft Excel (Office 2019)",                                                            Link: "https://ude.my/UC-28e8a5a7-3a8f-4470-bfec-8e3f9fd3cf5e/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Importación de Datos<br> - Sección 3: Navegación en el libro de trabajo<br> - Sección 4: Personalizar cinta de opciones y vistas<br> - Sección 5: Configurar contenido para colaboración<br> - Sección 6: Práctica 1<br> - Sección 7: Manipular datos en hojas de cálculo<br> - Sección 8: Formato de celdas y rangos<br> - Sección 9: Definir y hacer referencia a rangos con nombre<br> - Sección 10: Resumir datos visualmente<br> - Sección 11: Práctica 2<br> - Sección 12: Crear y formatear tablas<br> - Sección 13: Modificar tablas<br> - Sección 14: Filtrar y ordenar datos de tablas<br> - Sección 15: Práctica 3<br> - Sección 16: Insertar referencias<br> - Sección 17: Calcular y transformar datos<br> - Sección 18: Dar formato y modificar texto<br> - Sección 19: Práctica 4<br> - Sección 20: Crear gráficos<br> - Sección 21: Modificar gráficos<br> - Sección 22: Dar formato a gráficos<br> - Sección 23: Práctica 5<br> - Sección 24: Cierre"},
            {Categoria: ["Ofimatica", "Productividad"],                                               Nombre: "Curso Microsoft Excel: Gráficos y visualizaciónes",                                                      Link: "https://ude.my/UC-b5b706ff-32d4-4c15-a509-f270c1acd8de/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introduccion<br> - Sección 2: Explorando tipos de Gráficos<br> - Sección 3: Minigráficos<br> - Sección 4: Otros tipos de Visualizaciones<br> - Sección 5: Terminaste"},
            {Categoria: ["Ofimatica", "Productividad"],                                               Nombre: "Curso Microsoft Excel: Fórmulas y funciones de la A a la Z",                                             Link: "https://ude.my/UC-e31e1b32-6ab6-4e05-b2bd-e4b8b322f1e0/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Conceptos Básicos<br> - Sección 3: Funciones de Texto<br> - Sección 4: Funciones Estadísticas y Matemáticas<br> - Sección 5: Funciones de Fecha y Hora<br> - Sección 6: Búsqueda y Referencia<br> - Sección 7: Funciones Lógicas<br> - Sección 8: Corrección de erorres<br> - Sección 9: Microsoft 365<br> - Sección 10: Terminaste"},
            {Categoria: ["DesarrolloMovil", "Backend"],                                               Nombre: "Curso de Programación en Kotlin: Desde los Fundamentos",                                                 Link: "https://ude.my/UC-967bc43c-5f82-4054-a786-d69db80c9883/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Entramos en materia<br> - Sección 3: Ejercicios"},
            {Categoria: ["SistemasOperativos", "DevOps"],                                             Nombre: "Configura un VPS DigitalOcean con Ubuntu de 0 a 100",                                                    Link: "https://ude.my/UC-2395ad66-e8a3-4d34-8751-7ccb071146bf/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Preparacion del servidor privado VPS<br> - Sección 3: Usando los comandos esenciales en nuestro vps<br> - Sección 4: Creando una cuenta de usuario adicional para asegurar nuestro VPS<br> - Sección 5: Estableciendo seguridad en nuestro VPS<br> - Sección 6: Instalando y configurando el servidor Nginx en nuestro VPS<br> - Sección 7: Instalando y configurando MySQL<br> - Sección 8: Haciendo Nginx y los sitios del VPS más seguros y eficientes<br> - Sección 9: Letsencrypt para establecer conexiones HTTPS en los sitios del VPS<br> - Sección 10: Instalando un blog con worpres en nuestro VPS"},
            {Categoria: ["SistemasOperativos", "DevOps", "Ciberseguridad"],                           Nombre: "Powershell para Administración de Servidores y Seguridad.",                                              Link: "https://ude.my/UC-9eae52bc-bce3-4c60-b0af-b3dc14ee5979/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Empezemos con conceptos basicos<br> - Sección 3: Empezemos a programar<br> - Sección 4: Sentecias, ciclos y arreglos<br> - Sección 5: Powershel como seguridad informatica y administracion de servidor<br> - Sección 6: Powershell como seguridad y administracion -Carpetas<br> - Sección 7: Despedida<br> - Sección 8: Bonus Extra"},
            {Categoria: ["SistemasOperativos", "DevOps", "Herramientas"],                             Nombre: "Servidor Proxy: Usa, Crea, Implementa y Configura un Proxy",                                             Link: "https://ude.my/UC-5630798d-c54e-495b-9f98-57b5271ed3d9/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Inicio del Curso<br> - Sección 2: Preparación de Herramientas<br> - Sección 3: Conceptos Importantes<br> - Sección 4: Introducción a Servidores Proxy<br> - Sección 5: Tipos de Proxy<br> - Sección 6: Uso de un Proxy<br> - Sección 7: Montar un Servidor Proxy Propio<br> - Sección 8: Montar Servidor Proxy en Linux: Manejando Squid Proxy<br> - Sección 9: Fin del Curso<br> - Sección 10: Bonus extra"},
            {Categoria: ["SistemasOperativos", "DevOps"],                                             Nombre: "VPS Seguro en Ubuntu con Letsencrypt, plesk y más",                                                      Link: "https://ude.my/UC-9a31bef9-f3f1-40bd-a1a0-aab37452a736/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Preparando todo para comenzar"},
            {Categoria: ["Herramientas", "Productividad"],                                            Nombre: "Curso de trucos y productividad para VSC, Sublime text y Vim",                                           Link: "https://ude.my/UC-0e507a78-e569-42a8-b072-71a306ac3003/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Instalación de Herramientas<br> - Sección 3: Introducción a las Herramientas<br> - Sección 4: Visual Studio Code (Elementos Basicos)<br> - Sección 5: Visual Studio Code (Multi cursor)<br> - Sección 6: Trucos con Visual Studio Code<br> - Sección 7: Trucos con Visual Studio Code Parte 2<br> - Sección 8: Visual Studio Code ( Extensiones recomendadas)<br> - Sección 9: Sublime Text<br> - Sección 10: Sublime text parte 2<br> - Sección 11: Editor de código Vim<br> - Sección 12: Despedida<br> - Sección 13: Bonus Extra"},
            {Categoria: ["SistemasOperativos", "Herramientas", "Productividad", "DevOps"],            Nombre: "Operador GNU / Linux",                                                                                   Link: "https://ude.my/UC-75b4393b-68a6-44ea-bdc0-f8e9b5417da2/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Instalación de Linux e Interfaz Gráfica<br> - Sección 3: Shell<br> - Sección 4: Administración de Archivos y Directorios<br> - Sección 5: Editores de texto<br> - Sección 6: Control de Procesos<br> - Sección 7: Gestión de Cuentas, Usuarios, Grupos y Software<br> - Sección 8: Conceptos Avanzados<br> - Sección 9: Extra"},
            {Categoria: ["SistemasOperativos", "Herramientas", "Productividad", "DevOps"],            Nombre: "Curso Completo de Computación con Ubuntu Linux",                                                         Link: "https://ude.my/UC-20cb08ea-4862-43c0-ade2-74517f188b59/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: DÍA 1: INTRODUCCIÓN<br> - Sección 2: DÍA 2: EL SISTEMA OPERATIVO UBUNTU LINUX<br> - Sección 3: DÍA 3: DACTILOGRAFÍA<br> - Sección 4: DÍA 4: ACCIONES Y OPERACIONES EN UBUNTU<br> - Sección 5: DÍA 5: INTERFAZ DE LÍNEA DE COMANDOS<br> - Sección 6: DÍA 6: DISPOSITIVOS PERIFÉRICOS<br> - Sección 7: DÍA 7:PROCESAMIENTO Y ALMACENAMIENTO DE DATOS<br> - Sección 8: DÍA 8: INTRODUCCIÓN A LAS REDES<br> - Sección 9: DÍA 9: INTERNET<br> - Sección 10: DÍA 10: MOTORES DE BÚSQUEDA<br> - Sección 11: DÍA 11: CORREO Y COMERCIO ELECTRÓNICO<br> - Sección 12: DÍA 12: SEGURIDAD Y PROTECCIÓN DE DATOS<br> - Sección 13: DÍA 13: SOFTWARE DE APLICACIÓN<br> - Sección 14: DÍA 14: INTRODUCCIÓN AL DISEÑO GRÁFICO<br> - Sección 15: DÍA 15: APLICACIONES OFIMÁTICAS<br> - Sección 16: DÍA 16: LIBREOFFICE WRITER<br> - Sección 17: DÍA 17: ARCHIVO<br> - Sección 18: DÍA 18: INICIO<br> - Sección 19: DÍA 19: INSERTAR, PARTE 1<br> - Sección 20: DÍA 20: INSERTAR, PARTE 2<br> - Sección 21: DÍA 21: INSERTAR, PARTE 3<br> - Sección 22: DÍA 22: INSERTAR, PARTE 4"},
            {Categoria: ["AgentesIA", "IAGenerativa"],                                                Nombre: "Curso de Desarrollo con IA: Programa con Agentes",                                                       Link: "",                                                                             TextLink: "(Curso gratuito en BIG School)",       Contenido: "<strong>Temario: </strong><br> - Sección 1: De prompts sueltos a desarrollo con criterio<br> - Sección 2: Modo Agente: construye más rápido sin perder el control<br> - Sección 3: Multiagentes haz que la IA trabaje en equipo para ti"},
            {Categoria: ["Ofimatica", "Productividad"],                                               Nombre: "Domina Microsoft Word y Power Point 2016. De 0 a Experto.",                                              Link: "https://ude.my/UC-fa3ce92a-3878-4b06-9f5d-f1891d724d3e/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre sus profesores en el Curso.<br> - Sección 2: Uso Básico de Word<br> - Sección 3: Uso Intermedio de Word<br> - Sección 4: Uso Avanzado de Word<br> - Sección 5: Uso inicial de Powerpoint<br> - Sección 6: Uso intermedio de PowerPoint<br> - Sección 7: Uso Avanzado de PowerPoint<br> - Sección 8: Despedida<br> - Sección 9: Bonus Extra"},
            {Categoria: ["Ofimatica", "Productividad"],                                               Nombre: "Google Spreadsheets - Empieza desde cero",                                                               Link: "https://ude.my/UC-03d28828-155b-4c77-a867-3fef23dfa9c3/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Primeros pasos<br> - Sección 3: Empieza con fórmulas<br> - Sección 4: ¿Qué hay en una celda?<br> - Sección 5: Trabajando con números<br> - Sección 6: Lógica y errores<br> - Sección 7: Busqueda y ordenamiento<br> - Sección 8: Terminaste"},
            {Categoria: ["Ofimatica", "Productividad", "IAGenerativa"],                               Nombre: "Universidad Excel - Básico, Intermedio y Avanzado!",                                                     Link: "https://ude.my/UC-791c9eee-abea-4496-bc05-e5c16821655a/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Bienvenidos a la Universidad Excel<br> - Sección 2: Introducción a la Universidad Excel<br> - Sección 3: Manejo de Datos en Excel<br> - Sección 4: Manejo de Fórmulas y Funciones en Excel<br> - Sección 5: Listas en Excel<br> - Sección 6: Tablas en Excel<br> - Sección 7: Impresión en Excel<br> - Sección 8: Gráficos en Excel<br> - Sección 9: Esquemas y Subtotales en Excel<br> - Sección 10: Vistas en Excel<br> - Sección 11: Enzalando Archivos en Excel<br> - Sección 12: Manejo de Funciones de Texto en Excel<br> - Sección 13: Manejo de Funciones Lógicas en Excel<br> - Sección 14: Ejercicios Extra de Funciones<br> - Sección 15: Más Funciones en Excel<br> - Sección 16: Revisión de Errores en Fórmulas en Excel<br> - Sección 17: Función BuscarV y BuscarH<br> - Sección 18: Tablas Dinámicas en Excel<br> - Sección 19: Más Opciones En Excel<br> - Sección 20: Seguridad en Excel<br> - Sección 21: Macros en Excel<br> - Sección 22: Funciones Financieras y Más en Excel<br> - Sección 23: Formatos Condicionales en Excel<br> - Sección 24: Gráficos Avanzados en Excel<br> - Sección 25: Power Query en Excel<br> - Sección 26: Clase Final"},
            {Categoria: ["Ofimatica", "Productividad", "IAGenerativa"],                               Nombre: "Microsoft Excel con Copilot - De Principiante a Avanzado",                                               Link: "https://ude.my/UC-4c577da9-e5c1-46c6-bd1f-3c05f855aeda/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Parte 1: Fundamentos de Microsoft Excel<br> - Sección 3: Parte 1: Insertar datos y edición de la hoja de cálculo en Microsoft Excel<br> - Sección 4: Parte 1: Filas y columnas en Microsoft Excel<br> - Sección 5: Parte 1: Rangos y tablas en Microsoft Excel<br> - Sección 6: Parte 1: Formato de hojas de cálculo en Microsoft Excel<br> - Sección 7: Parte 1: Archivos y plantillas en Microsoft Excel<br> - Sección 8: Parte 1: Impresión de hojas de cálculo en Microsoft Excel<br> - Sección 9: Parte 2: Fórmulas y funciones en Microsoft Excel<br> - Sección 10: Parte 2: Funciones de Texto<br> - Sección 11: Parte 2: Funciones Estadísticas y Matemáticas<br> - Sección 12: Parte 2: Funciones de Fecha y Hora<br> - Sección 13: Parte 2: Búsqueda y Referencia<br> - Sección 14: Parte 2: Funciones Lógicas<br> - Sección 15: Parte 2: Corrección de erorres<br> - Sección 16: Parte 2: Microsoft 365<br> - Sección 17: Parte 2: Copilot<br> - Sección 18: Parte 3: Gráficos y visualizaciónes en Microsoft Excel<br> - Sección 19: Parte 3: Explorando tipos de Gráficos<br> - Sección 20: Parte 3: Minigráficos<br> - Sección 21: Parte 3: Otros tipos de Visualizaciones<br> - Sección 22: Parte 4: Dashboard Profesionales en Microsoft Excel<br> - Sección 23: Parte 4: Conceptos básicos de Excel<br> - Sección 24: Parte 4: Planificación del dashboard<br> - Sección 25: Parte 4: Limpieza de datos<br> - Sección 26: Parte 4: Tablas Dinámicas<br> - Sección 27: Parte 4: Gráficos dinámicos<br> - Sección 28: Parte 4: Creación y Diseño del Dashboard<br> - Sección 29: Parte 4: Herramienta Analizar datos<br> - Sección 30: Terminaste"},
            {Categoria: ["Ofimatica", "Productividad", "IAGenerativa"],                               Nombre: "Universidad Excel con ChatGTP - IA Generativa Cero a Experto",                                           Link: "https://ude.my/UC-f4516ae6-145c-4fb5-93ec-0ffe7f9351d2/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al Curso de Excel con ChatGPT - IA Generativa<br> - Sección 2: Introducción a Excel con ChatGPT<br> - Sección 3: Manejo de Datos en Excel y ChatGPT<br> - Sección 4: Manejo de Fórmulas y Funciones en Excel y ChatGPT<br> - Sección 5: Listas en Excel con ChatGPT<br> - Sección 6: Tablas en Excel y ChatGPT<br> - Sección 7: Impresión con Excel y ChatGPT<br> - Sección 8: Gráficos en Excel con ChatGPT<br> - Sección 9: Esquemas y Subtotales en Excel con ChatGPT<br> - Sección 10: Manejo de Ventanas en Excel con ChatGPT<br> - Sección 11: Enlazando Archivos en Excel con ChatGPT<br> - Sección 12: Funciones de Texto en Excel con ChatGPT<br> - Sección 13: Funciones Lógicas en Excel con ChatGPT<br> - Sección 14: Ejercicios de Funciones en Excel y ChatGPT<br> - Sección 15: Más de Funciones en Excel con ChatGPT<br> - Sección 16: Revisión de Errores en Fórmulas en Excel y ChatGPT<br> - Sección 17: Funciones BuscarV y BuscarH en Excel con ChatGPT<br> - Sección 18: Tablas Dinámicas en Excel con ChatGPT<br> - Sección 19: Opciones Avanzadas en Excel con ChatGPT<br> - Sección 20: Seguridad en Excel con ChatGPT<br> - Sección 21: Fechas y Formatos Condicionales en Excel con ChatGPT<br> - Sección 22: Gráficos Avanzados en Excel con ChatGPT<br> - Sección 23: Macros en Excel con ChatGPT<br> - Sección 24: Conclusión del Curso Excel con ChatGPT<br> - Sección 25: Clase Final"},
            {Categoria: ["IAGenerativa", "Herramientas"],                                             Nombre: "Domina la Inteligencia Artificial: Aplicaciones Prácticas",                                              Link: "https://ude.my/UC-898f46dc-b51a-4c69-acdc-75d69f189bbd/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: ChatGPT<br> - Sección 2: ILevenLabs<br> - Sección 3: Leonardo IA<br> - Sección 4: Leiapix<br> - Sección 5: Pika Art<br> - Sección 6: Animated Drawing<br> - Sección 7: Genmo<br> - Sección 8: D-ID<br> - Sección 9: Microsoft Bing<br> - Sección 10: Gamma App<br> - Sección 11: Recursos v1<br> - Sección 12: Copilot de Microsoft<br> - Sección 13: Gemini de Google<br> - Sección 14: Civit AI<br> - Sección 15: Voicify AI<br> - Sección 16: Suno AI<br> - Sección 17: PromptBox<br> - Sección 18: Novedades ChatGPT<br> - Sección 19: Upscayl<br> - Sección 20: Crea tu Propio Asistente GPT<br> - Sección 21: Deepseek<br> - Sección 22: Invideo AI"},
            {Categoria: ["IAGenerativa", "Productividad"],                                            Nombre: "Curso Completo de Gemini: IA de Google para Crear y Trabajar",                                           Link: "https://ude.my/UC-67205be4-b3ea-4fd3-9bb6-d5f0c5b883a2/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a Gemini<br> - Sección 2: Gemini aplicado en Google Workspace y Google Flow<br> - Sección 3: Creación de Contenido Multimodal con IA de Google<br> - Sección 4: Dominando los Prompts y el Storytelling con Gemini<br> - Sección 5: Cómo Crear Soluciones con Gemini y Ganar Dinero con IA"},
            {Categoria: ["IAGenerativa"],                                                             Nombre: "Domina ChatGPT-5: Novedades, Usos y Secretos",                                                           Link: "https://ude.my/UC-42012c23-c775-41ed-bf1f-01ab63e7cf6b/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: GPT-5: El salto hacia la IA del futuro<br> - Sección 2: Novedades y diferencias con GPT-4<br> - Sección 3: ¿Qué cambió? Comparativa GPT-4 vs GPT-5<br> - Sección 4: Usos prácticos de GPT-5<br> - Sección 5: Creatividad y contenidos<br> - Sección 6: Programación y desarrollo<br> - Sección 7: Lo que GPT-5 no hace tan bien<br> - Sección 8: Ética y uso responsable<br> - Sección 9: Despedida<br> - Sección 10: Bonus extra"},
            {Categoria: ["IAGenerativa", "Metodologias"],                                             Nombre: "Comunicación Efectiva en Iniciativas de IA",                                                             Link: "https://ude.my/UC-32d59091-6de6-438f-8ff6-6550aebcc036/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: El Poder de la Comunicación en la Era de la IA.<br> - Sección 2: Fundamentos Breves de IA Generativa (para no expertos).<br> - Sección 3: Estrategias para Comunicar Cambios Tecnológicos con Éxito.<br> - Sección 4: Fomentar el Compromiso y la Participación del Equipo.<br> - Sección 5: Herramientas de IA para Mejorar la Comunicación Organizacional.<br> - Sección 6: Talleres de Comunicación en Escenarios Reales.<br> - Sección 7: Recursos Finales."},
            {Categoria: ["IAGenerativa", "Herramientas"],                                             Nombre: "Curso Práctico de Creación de Imágenes con IA Generativa",                                               Link: "https://ude.my/UC-181fbab1-2e95-45ce-bf1a-771b4e49da61/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Generación de Imágenes con IA: GenTube<br> - Sección 3: Generación de Imágenes con IA: Ideogram<br> - Sección 4: Detalles Extra<br> - Sección 5: Generación de Imágenes con IA: Leonardo<br> - Sección 6: Generación de Imágenes con IA: DALL·E 3<br> - Sección 7: Instalación de ComfyUI<br> - Sección 8: Instalación de Stable Diffusion 3.5 LARGE<br> - Sección 9: Instalación de FLUX.1-dev<br> - Sección 10: Comparación de los Resultados de las Distintas IAs<br> - Sección 11: Consejos Para la Redacción del Prompt<br> - Sección 12: Herramientas de Edición con IA - FLUX Fill (Inpaint)<br> - Sección 13: Herramientas de Edición con IA - FLUX Fill (Outpaint)<br> - Sección 14: Herramientas de Edición con IA - FLUX Redux<br> - Sección 15: Herramientas de Edición con IA - FLUX Canny y FLUX Depth<br> - Sección 16: Despedida<br> - Sección 17: Bonus extra"},
            {Categoria: ["IAGenerativa", "Productividad"],                                            Nombre: "Domina la IA generativa: crea, automatiza y emprende desde 0",                                           Link: "https://ude.my/UC-6205065a-f2c6-4603-8748-bfa499694358/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: MÓDULO 2: Fundamentos del Prompt Engineering(el arte de hablar con la IA)ChatGPT<br> - Sección 3: MÓDULO 3: IA aplicada a negocios, empresas y productividad<br> - Sección 4: MÓDULO 4: Creación de contenido con IA (texto, imágenes, video y voz)<br> - Sección 5: MÓDULO 5: Cómo ganar dinero con IA (monetización real)"},
            {Categoria: ["IAGenerativa", "LLMEngineering"],                                           Nombre: "GEO y LLM SEO: haz que la IA te recomiende",                                                             Link: "https://ude.my/UC-fc986ecb-b4fe-4451-90a7-a71936a15bff/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al GEO y al LLM SEO<br> - Sección 2: Cómo funcionan las IAs y los motores generativos<br> - Sección 3: Fundamentos técnicos del GEO<br> - Sección 4: Creación de contenido optimizado para IA y LLM SEO<br> - Sección 5: Reputación digital y control de tu imagen IA<br> - Sección 6: Conclusión"},
            {Categoria: ["IAGenerativa"],                                                             Nombre: "IA Generativa Claude. La competencia de ChatGPT. ¿Es Mejor?",                                            Link: "https://ude.my/UC-a78aace9-d8fe-41c7-9c7e-75aad269b146/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre este curso<br> - Sección 2: Sobre Amthropic - Claude IA Generativa<br> - Sección 3: Experto en Prompts en Claude (prompt engineering)<br> - Sección 4: Metodologías y Practicas para el Prompt Engineering<br> - Sección 5: Primeros pasos en el uso Practico de Claude<br> - Sección 6: Claude Pro<br> - Sección 7: Practica: Claude para Programadores, Analistas de Datos, Bases de datos SQL etc.<br> - Sección 8: Despedida"},
            {Categoria: ["Backend", "BasesDatos", "PHP"],                                             Nombre: "PHP y MySQL: Template HTML a WebAPP",                                                                    Link: "https://ude.my/UC-e5beaef0-4cef-4542-98b8-95f363dcdfd7/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Grupos para dudas y consultas<br> - Sección 3: Ruta de Aprendizaje Recomendada<br> - Sección 4: Template Principal<br> - Sección 5: Creación de la Base de Datos<br> - Sección 6: Migrar Témplate a PHP<br> - Sección 7: Formato de Tabla<br> - Sección 8: Creación de Modelo<br> - Sección 9: Creación de Controller<br> - Sección 10: Modificación de Vista<br> - Sección 11: Consumo de Modelo en Vista<br> - Sección 12: Subir Proyecto a Hosting de paga y puesta en Producción<br> - Sección 13: Subir Proyecto a Heroku<br> - Sección 14: Extensiones Visual Studio Code (VSCODE)"},
            {Categoria: ["Frontend"],                                                                 Nombre: "Aprende los APIS de HTML5 sin dolor",                                                                    Link: "https://ude.my/UC-752695f0-988e-4fdd-895d-1411d8e9be92/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: API Geolocalización<br> - Sección 2: API LocalStorage y SessionStorage<br> - Sección 3: API File<br> - Sección 4: API Drag & Drop<br> - Sección 5: API Web worker<br> - Sección 6: API Offline Application<br> - Sección 7: API SVG, Scalable Vector Graphics<br> - Sección 8: API Canvas<br> - Sección 9: API WebSQL dababase<br> - Sección 10: El API IndexedDB<br> - Sección 11: Bonus: Herramienta de desarrollo web<br> - Sección 12: Despedida del curso"},
            {Categoria: ["BasesDatos", "Backend"],                                                    Nombre: "MySQL desde 0 hasta SUPABASE: Domina las bases de datos",                                                Link: "https://ude.my/UC-7de9bfcb-f0c3-4305-90dd-55c9c4a2f2a1/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Instalaciones previas<br> - Sección 3: Modelo entidad - relación<br> - Sección 4: SQL (Lenguaje de consultas estructurada)<br> - Sección 5: Proyecto 1 (Modelo de base de datos para restaurante)<br> - Sección 6: Consultas SQL<br> - Sección 7: Triggers (disparadores)<br> - Sección 8: Fechas, variables declaradas y funciones<br> - Sección 9: Proyecto 2 (Modelado de base de datos para ferretería Multisucursal)<br> - Sección 10: PostgreSQL<br> - Sección 11: SUPABASE"},
            {Categoria: ["BasesDatos", "IAGenerativa"],                                               Nombre: "Curso Completo de consultas de SQL con IA generativa Chatgpt",                                           Link: "https://ude.my/UC-1b7c6b47-c452-4fce-af7c-f28d3f7d518f/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: SQL<br> - Sección 3: ChatGPT y Prompt Engineering para Consultas de SQL<br> - Sección 4: Metodologías y Practicas para el Prompt Engineering<br> - Sección 5: Creación de Prompts Básicos para Consultas SQL<br> - Sección 6: Practiquemos con ChatGPT y SQL<br> - Sección 7: Prompts avanzados para consultas complejas<br> - Sección 8: Practiquemos con ChatGPT y SQL<br> - Sección 9: Automatización de tareas con ChatGPT<br> - Sección 10: Practiquemos con ChatGTP y SQL<br> - Sección 11: Optimización de consultas SQL con ChatGPT<br> - Sección 12: Validación y Depuración de Código SQL<br> - Sección 13: Practiquemos con ChatGTP y SQL<br> - Sección 14: Practica para interviews<br> - Sección 15: Despedida<br> - Sección 16: Bonus extra"},
            {Categoria: ["Frontend"],                                                                 Nombre: "Sass, hojas de estilo sorprendentes",                                                                    Link: "https://ude.my/UC-1513e64e-619f-4676-aa36-d140217c782b/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a Sass<br> - Sección 2: Reglas anidadas<br> - Sección 3: Directivas en Sass<br> - Sección 4: SassScript<br> - Sección 5: Operadores en SassScript<br> - Sección 6: Control de flujo en Sass y otras funciones<br> - Sección 7: Despedida del curso"},
            {Categoria: ["AgentesIA", "CienciaDatos", "DevOps"],                                      Nombre: "Curso de Certificación Profesional en Ingeniería de IA",                                                 Link: "https://ude.my/UC-6c1570b0-8381-4615-bff7-cc2008c0a19b/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al Curso y al Instructor<br> - Sección 2: Ajuste y Optimización de Modelos<br> - Sección 3: Redes Neuronales Convolucionales (CNNs)<br> - Sección 4: Redes Neuronales Recurrentes (RNNs) y Modelado de Secuencias<br> - Sección 5: Transformers y Mecanismos de Atención<br> - Sección 6: Aprendizaje por Transferencia y Fine-Tuning<br> - Sección 7: Agentes de IA: Una Visión General Integral<br> - Sección 8: Introducción y Práctica de MLOps<br> - Sección 9: Examen Final y Felicitaciones"},
            {Categoria: ["CienciaDatos", "AgentesIA"],                                                Nombre: "Curso de Certificación de Ingeniero Asociado en IA",                                                     Link: "https://ude.my/UC-35f9fb13-ce5d-407a-bfd5-a74729e737dd/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al curso y al instructor<br> - Sección 2: Ingeniería de características y evaluación de modelos<br> - Sección 3: Algoritmos avanzados de aprendizaje automático<br> - Sección 4: Redes neuronales y fundamentos del aprendizaje profundo<br> - Sección 5: Algoritmos e implementaciones de aprendizaje automático<br> - Sección 6: Introducción al aprendizaje automático y TensorFlow<br> - Sección 7: Introducción al aprendizaje con PyTorch<br> - Sección 8: Agentes de IA para principiantes<br> - Sección 9: Felicitaciones"},
            {Categoria: ["Python", "CienciaDatos"],                                                   Nombre: "Certificado de Explorador en Ingeniería de IA",                                                          Link: "https://ude.my/UC-6d5523d6-ab3a-4067-940d-5a82c6fa3a9e/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al curso y al instructor<br> - Sección 2: Fundamentos de programación en Python para Inteligencia Artificial<br> - Sección 3: Fundamentos de Ciencia de Datos para Inteligencia Artificial<br> - Sección 4: Matemáticas para Machine Learning e Inteligencia Artificial<br> - Sección 5: Probabilidad y estadística para Machine Learning e IA<br> - Sección 6: Introducción al Machine Learning<br> - Sección 7: Evaluación final y felicitaciones"},
            {Categoria: ["GitGitHub"],                                                                Nombre: "Certificación GitHub Foundations. Temario completo y Examen",                                            Link: "https://ude.my/UC-badf5d78-03e9-40b0-81d9-4990c48ded51/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Preparación de las Herramientas<br> - Sección 3: GitHub Foundations<br> - Sección 4: Introducción a GIT<br> - Sección 5: Introducción a GitHub<br> - Sección 6: Repositorios<br> - Sección 7: Forks y Colaboraciones.<br> - Sección 8: Conflictos en GitHub<br> - Sección 9: GitHub Markdown<br> - Sección 10: GitHub Copilot<br> - Sección 11: GitHub Code spaces<br> - Sección 12: GitHub Project y Project Classic<br> - Sección 13: Git Hub Issues<br> - Sección 14: Seguridad de Github<br> - Sección 15: Repasemos lo aprendido<br> - Sección 16: Preparémonos para el examen<br> - Sección 17: Despedida<br> - Sección 18: Bonus extra"},
            {Categoria: ["Backend", "PHP"],                                                           Nombre: "PHP - exportar los datos a diferentes formatos",                                                         Link: "https://ude.my/UC-2090f344-3663-4e1d-bab7-bb48e59fa927/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al curso PHP exportar los datos a diferentes formatos<br> - Sección 2: Exportar los datos por medio de los encabezados<br> - Sección 3: Exportar los datos a formato RTF con RFTLite<br> - Sección 4: La librería PHPWord<br> - Sección 5: Crear un documentp PDF desde PHP con FPDF<br> - Sección 6: Crear un archivo PDF desde PHP con la librería HTML2PDF<br> - Sección 7: Bonus: Herramienta de desarrollo web<br> - Sección 8: A manera de conclusión del curso PHP7 exportar los datos a diferentes formatos"},
            {Categoria: ["Ciberseguridad"],                                                           Nombre: "Gestión de vulnerabilidades - de la detección a la solución",                                            Link: "https://cursos.desafiolatam.com/certificates/ki6iyccyro",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Frontend"],                                                                 Nombre: "CSS Avanzado",                                                                                           Link: "https://cursos.desafiolatam.com/certificates/8ldmtuhk9n",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Python", "CienciaDatos"],                                                   Nombre: "Domina el análisis de datos con Python!",                                                                Link: "https://cursos.desafiolatam.com/certificates/avkyjdjekl",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Frontend", "Frameworks"],                                                   Nombre: "React en acción - De cero a experto en Desarrollo Front End",                                            Link: "https://cursos.desafiolatam.com/certificates/vvbcirqepa",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Python", "CienciaDatos"],                                                   Nombre: "Desentrañando el Machine Learning - Python como la llave del éxito",                                     Link: "https://cursos.desafiolatam.com/certificates/tmpgvyeg09",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Python", "Frontend"],                                                       Nombre: "Aprende a hacer Frontend usando 100% Python",                                                            Link: "https://cursos.desafiolatam.com/certificates/bvkmuu1qcf",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Ciberseguridad"],                                                           Nombre: "Hacking ético en acción - Experiencias y práctica real",                                                 Link: "https://cursos.desafiolatam.com/certificates/grt72ypl32",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["BusinessIntelligence"],                                                     Nombre: "Aprende Power BI desde cero",                                                                            Link: "https://cursos.desafiolatam.com/certificates/id6dztpjqn",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["GestionIndustrial", "BasesDatos"],                                          Nombre: "De OT A IT - Descubriendo nuevas fronteras en la gestión de datos industriales",                         Link: "https://cursos.desafiolatam.com/certificates/zgeofur3ow",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Frontend", "Frameworks"],                                                   Nombre: "React para principiantes Construyendo aplicaciones web dinámicas",                                       Link: "https://cursos.desafiolatam.com/certificates/z2hzldsct0",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["DesarrolloMovil", "Frameworks"],                                            Nombre: "Flutter para principiantes: desde 0 y full proyectos - 2023",                                            Link: "https://ude.my/UC-49b5afc8-65c2-480c-a8eb-89a059b4ca6f/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Instalaciones previas<br> - Sección 3: Entrenamiento en Dart<br> - Sección 4: Introducción a flutter<br> - Sección 5: Proyecto #1 (Calculadora)<br> - Sección 6: Teoría<br> - Sección 7: Proyecto #2 (One piece list)<br> - Sección 8: Teoría (api)<br> - Sección 9: Proyecto #3 (Pokeapi)"},
            {Categoria: ["DesarrolloMovil", "Frameworks"],                                            Nombre: "Curso completo de Flutter y Dart. Desarrollo de Apps mobile",                                            Link: "https://ude.my/UC-975310a1-42de-4983-9d83-e91e87deadca/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Introducción a Dart 3<br> - Sección 3: Conceptos basicos de desarrollo<br> - Sección 4: Contador<br> - Sección 5: Widgets<br> - Sección 6: Navegacion<br> - Sección 7: Inputs<br> - Sección 8: Formularios<br> - Sección 9: Aplicacion Todo List<br> - Sección 10: Aplicación de Gestión de Gastos<br> - Sección 11: Aplicación de Recetas de Cocina<br> - Sección 12: Despedida<br> - Sección 13: Bonus extra"},
            {Categoria: ["DesarrolloMovil", "Herramientas"],                                          Nombre: "Crea tus Aplicaciones sin Código (No code) con FlutterFlow",                                             Link: "https://ude.my/UC-e8294e8e-a2b6-4078-ae3d-0a3a57a5332e/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Introducción para utilizar Flutterflow,Widgets e Interfaz<br> - Sección 3: Introducción<br> - Sección 4: Query Backend<br> - Sección 5: Sqlite<br> - Sección 6: Actions<br> - Sección 7: Despedida<br> - Sección 8: Bonus extra"},
            {Categoria: ["UXUI"],                                                                     Nombre: "Introducción a los Sistemas de Diseño",                                                                  Link: "https://cursos.desafiolatam.com/certificates/srgzvi3w5e",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Productividad", "Otros"],                                                   Nombre: "¿Tu cv pasa filtros IA?",                                                                                Link: "https://cursos.desafiolatam.com/certificates/xomfgcgjg7",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["IAGenerativa", "Productividad"],                                            Nombre: "Fundamentos de IA Generativa y su Aplicación Laboral",                                                   Link: "https://cursos.desafiolatam.com/certificates/ttomcoqtsk",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["IAGenerativa"],                                                             Nombre: "Uso de IA Generativas",                                                                                  Link: "https://cursos.desafiolatam.com/certificates/pjccdpufwe",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Productividad", "Herramientas"],                                            Nombre: "Automatización Inteligente sin Código",                                                                  Link: "https://cursos.desafiolatam.com/certificates/wz2hmgcbv0",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["IAGenerativa", "Herramientas"],                                             Nombre: "Herramientas Emergentes de IA Generativa",                                                               Link: "https://cursos.desafiolatam.com/certificates/sug3xncynq",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["AgentesIA"],                                                                Nombre: "Aprende a crear tu primer agente de IA",                                                                 Link: "https://cursos.desafiolatam.com/certificates/hiip6gtmyk",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["IAGenerativa"],                                                             Nombre: "Lo que tienes que saber de IA",                                                                          Link: "https://cursos.desafiolatam.com/certificates/3ljekqx5iv",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["IAGenerativa", "Productividad"],                                            Nombre: "Crea tus propios productos digitales usando IA",                                                         Link: "https://cursos.desafiolatam.com/certificates/7connmj7b1",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["IAGenerativa"],                                                             Nombre: "IA en acción",                                                                                           Link: "https://cursos.desafiolatam.com/certificates/iuzslsihis",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["CienciaDatos"],                                                             Nombre: "¿Qué hacemos realmente cuando hacemos Data Science?",                                                    Link: "https://cursos.desafiolatam.com/certificates/yaizoorb9y",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Frontend", "Backend"],                                                      Nombre: "Desarrolla una aplicación Full Stack: la guía práctica",                                                 Link: "https://cursos.desafiolatam.com/certificates/exftf9apog",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Frontend", "Frameworks"],                                                   Nombre: "ARTE EN EL CÓDIGO: frameworks para crear animaciones sorprendentes en frontend",                         Link: "https://cursos.desafiolatam.com/certificates/nlcorvahgb",                      TextLink: "(Ver certificado en Desafío Latam)",   Contenido: ""},
            {Categoria: ["Backend", "BasesDatos"],                                                    Nombre: "Desarrollo Web Avanzado - Login, Registro y Acceso con Google",                                          Link: "https://ude.my/UC-c6e472be-3451-426c-8104-f7d2baef5d11/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Recursos Necesarios<br> - Sección 3: Ruta de Aprendizaje Recomendada<br> - Sección 4: Extensiones VsCode<br> - Sección 5: Crear Proyecto<br> - Sección 6: Maquetación de Proyecto HTML<br> - Sección 7: Creación y Conexión a la BD<br> - Sección 8: Creación de la Tabla Usuario<br> - Sección 9: Registrar Usuario<br> - Sección 10: Validación de Inputs Registro de Usuario<br> - Sección 11: Validar Correo de Usuario si ya existe<br> - Sección 12: Validación de Correo electrónico por Email<br> - Sección 13: Vista Confirmar Correo Electrónico<br> - Sección 14: Encriptar Contraseña de Usuario<br> - Sección 15: Recuperar Contraseña<br> - Sección 16: Acceso al Sistema<br> - Sección 17: Iniciar Sesión con Google<br> - Sección 18: Registrarse con Google"},
            {Categoria: ["Backend", "Frameworks", "BasesDatos", "PHP"],                               Nombre: "Laravel ORM - Migración a MySQL, PostgreSQL, MSSQL y SQLite",                                            Link: "https://ude.my/UC-4f8df5b1-61cf-4cc8-b265-6e8ffe666283/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Recursos Necesarios<br> - Sección 3: Ruta de Aprendizaje Recomendada<br> - Sección 4: MySQL<br> - Sección 5: SQLServer<br> - Sección 6: PostgreSQL<br> - Sección 7: SQLite"},
            {Categoria: ["GitGitHub"],                                                                Nombre: "Curso a fondo de GitHub",                                                                                Link: "https://codigofacilito.com/certificates/9ed1a831-126a-4ffd-a68f-d980749db542", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Presentación del Curso<br> - Módulo 2 - Introducción<br> - Módulo 3 - Manejo de Repositorios<br> - Módulo 4 - GitHub para Trabajo Colaborativo<br> - Módulo 5 - GitHub Pages<br> - Módulo 6 - Documentación<br> - Módulo 7 - GitHub para Open Source<br> - Módulo 8 - Personalizar nuestro Perfil<br> - Módulo 9 - GitHub Multiplataforma<br> - Módulo 10 - Extra"},
            {Categoria: ["Frontend"],                                                                 Nombre: "Curso a fondo de Flexbox y Grid",                                                                        Link: "https://codigofacilito.com/certificates/f6082a2b-3b5f-43fb-9fd7-26e8e527f1be", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Flexbox a Profundidad<br> - Módulo 2 - Practicando Flexbox<br> - Módulo 3 - Primer Proyecto<br> - Módulo 4 - Segundo Proyecto<br> - Módulo 5 - Tercer Proyecto<br> - Módulo 6 - Cuarto Proyecto<br> - Módulo 7 - Quinto Proyecto Flexbox<br> - Módulo 8 - CSS Grid<br> - Módulo 9 - CSS Grid Avanzado<br> - Módulo 10 - Primer y Segundo Proyecto Grid<br> - Módulo 11 - Tercer Proyecto Grid<br> - Módulo 12 - Cuarto Proyecto Grid<br> - Módulo 13 - Quinto Proyecto Grid"},
            {Categoria: ["Frontend", "Frameworks"],                                                   Nombre: "Curso a fondo de Tailwind CSS",                                                                          Link: "https://codigofacilito.com/certificates/16fae089-2bf2-49c8-a891-51f101ae4ae6", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción al Curso<br> - Módulo 2 - Primeros pasos con Tailwind<br> - Módulo 3 - Flexbox en Tailwind [Sección Practica]<br> - Módulo 4 - Posicionamiento y Pseudoclases en Tailwind<br> - Módulo 5 - Interactividad en Tailwind<br> - Módulo 6 - Creación de Layouts [Página Adopción]<br> - Módulo 7 - Proyecto - Landing Page<br> - Módulo 8 - Lleva Tailwind a otro nivel - Personalización Directivas<br> - Módulo 9 - Práctica - Formulario Adaptable Tailwind<br> - Módulo 10 - Práctica - Portafolio Animado<br> - Módulo 11 - Dashboard - Dark mode"},
            {Categoria: ["DesarrolloMovil", "Frameworks"],                                            Nombre: "Curso de Android con Jetpack Compose",                                                                   Link: "https://codigofacilito.com/certificates/289a5310-91b4-4c96-a9a5-c081d98390e0", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Jetpack compose<br> - Módulo 3 - Componentes básicos<br> - Módulo 4 - Layouts<br> - Módulo 5 - Navegación<br> - Módulo 6 - Mensajes, modales y Menús<br> - Módulo 7 - Diseño<br> - Módulo 8 - Generar apk y subir app"},
            {Categoria: ["DevOps", "CloudComputing"],                                                 Nombre: "Curso Profesional de Kubernetes",                                                                        Link: "https://codigofacilito.com/certificates/40b8deb7-c4d0-496f-b9cf-64d8ffce4e62", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Primeros pasos<br> - Módulo 3 - Pods<br> - Módulo 4 - Networking<br> - Módulo 5 - Escalabilidad y alta disponibilidad<br> - Módulo 6 - Práctica<br> - Módulo 7 - Seguridad y buenas prácticas<br> - Módulo 8 - Kubernetes en la nube<br> - Módulo 9 - Final"},
            {Categoria: ["Backend"],                                                                  Nombre: "Curso Profesional de Elixir",                                                                            Link: "https://codigofacilito.com/certificates/1d8c5e74-4945-47a7-add4-eb04847dcfeb", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción a Elixir<br> - Módulo 2 - Pattern Matching<br> - Módulo 3 - Inmutabilidad<br> - Módulo 4 - Básicos de Elixir<br> - Módulo 5 - Funciones Anónimas<br> - Módulo 6 - Módulos y Funciones Nombradas<br> - Módulo 7 - Listas y Recursión<br> - Módulo 8 - Maps, Keywordlist y Structs<br> - Módulo 9 - Procesando Collections y Enum<br> - Módulo 10 - Strings y Binarios<br> - Módulo 11 - Flujos de Control<br> - Módulo 12 - Desarrollando Código en Elixir<br> - Módulo 13 - Despedida"},
            {Categoria: ["Python", "TestingQA"],                                                      Nombre: "Curso de Pruebas unitarias con Python",                                                                  Link: "https://codigofacilito.com/certificates/1d58189c-dd8e-4c9a-8759-cfeec78c42df", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo - Introducción<br> - Módulo - Docstring y Doctest<br> - Módulo - Unittest<br> - Módulo - Pytest<br> - Módulo - Cobertura de código<br> - Módulo - Módulo Logging"},
            {Categoria: ["Python", "Backend"],                                                        Nombre: "Curso para manejar excepciones con Python",                                                              Link: "https://codigofacilito.com/certificates/20ecb420-d1e0-4f40-a9bc-0baddbce6b0e", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Manejo de excepciones en Python<br> - Módulo 2 - Logs de errores<br> - Módulo 3 - Silenciar errores"},
            {Categoria: ["Metodologias"],                                                             Nombre: "Curso de metodologías para solución de problemas",                                                       Link: "https://codigofacilito.com/certificates/245448a9-507b-4f6f-aec4-5530ec0a65cb", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Resolución de Problemas<br> - Módulo 2 - Ejemplo práctico resuelto<br> - Módulo 3 - Resolviendo Ejercicios de Código"},
            {Categoria: ["Frontend"],                                                                 Nombre: "Curso de CSS",                                                                                           Link: "https://codigofacilito.com/certificates/10718fc0-b42d-40f4-9976-7818fe863e13", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción a CSS<br> - Módulo 2 - Fundamentos de CSS<br> - Módulo 3 - CSS Intermedio<br> - Módulo 4 - Responsive Design<br> - Módulo 5 - Animaciones<br> - Módulo 6 - Prácticas"},
            {Categoria: ["AgentesIA", "IAGenerativa"],                                                Nombre: "Agentes de IA para Negocios: Automatiza sin Programar",                                                  Link: "https://ude.my/UC-a827088e-bebb-4579-82d2-af6a8ce363ba/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1 - Bienvenidos a la revolución de IA<br> - Sección 2 - Configura tu agente de IA (sin conocimientos técnicos)<br> - Sección 3 - Haga que su agente de IA piense y actúe<br> - Sección 4 - [Proyecto 1] Tu primer agente: tu asistente personal<br> - Sección 5 - [Proyecto 2] Agente de IA que crea y publica artículos en su sitio web<br> - Sección 6 - [Proyecto 3] Respuesta automática con IA de Gmail<br> - Sección 7 - Usando ChatGPT para crear tus agentes de IA<br> - Sección 8 - Mantenga su agente de IA funcionando sin problemas<br> - Sección 9 - Felicitaciones"},
            {Categoria: ["IAGenerativa"],                                                             Nombre: "Aprende Grok con Practica. La IA de Elon Musk y Twitter (X)",                                            Link: "https://ude.my/UC-3ece3135-f041-4818-8dd2-e6552796c10a/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Introducción a Grok<br> - Sección 3: Prompt engineering para el uso de IA<br> - Sección 4: Metodologías y Practicas para el Prompt Engineering<br> - Sección 5: Primeros Pasos con Grok<br> - Sección 6: Casos de Uso de Grok<br> - Sección 7: Comparativa de Grok con otras IA<br> - Sección 8: Despedida<br> - Sección 9: Bonus extra"},
            {Categoria: ["Python", "CienciaDatos"],                                                   Nombre: "De Cero a IA: Guía para Principiantes para Crear y Desplegar Proyectos de IA (AI)",                      Link: "https://ude.my/UC-4bb6ba87-0bf5-4981-82ae-f7bdb310c050/",                      TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al Curso<br> - Sección 2: Día 1: Fundamentos de Python para IA<br> - Sección 3: Día 2: Análisis Exploratorio de Datos (EDA)<br> - Sección 4: Día 3: Introducción al Aprendizaje Automático (ML)<br> - Sección 5: Día 4: Modelos de Clasificación en Aprendizaje Automático<br> - Sección 6: Día 5: Introducción a Redes Neuronales y Deep Learning<br> - Sección 7: Día 6: Construcción de un Modelo de Análisis de Sentimientos usando NLP<br> - Sección 8: Día 7: Despliegue de un Modelo de IA como Servicio Web"},
            {Categoria: ["CienciaDatos"],                                                             Nombre: "Curso de introducción a Machine Learning",                                                               Link: "https://codigofacilito.com/certificates/f4fb1c9c-fce9-4948-a162-996cb0b2de02", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción y fundamentos<br> - Módulo 2 - Fundamentos de Machine Learning<br> - Módulo 3 - Algoritmos<br> - Módulo 4 - Evaluación y métricas<br> - Módulo 5 - Retos y despedida"},
            {Categoria: ["Python", "CienciaDatos"],                                                   Nombre: "Masterclass de Numpy",                                                                                   Link: "https://codigofacilito.com/certificates/0ef61d0c-8898-4db0-9820-322c5b9f66f6", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Masterclass de Numpy"},
            {Categoria: ["CienciaDatos"],                                                             Nombre: "Curso de Bases y conceptos de la Ciencia de Datos",                                                      Link: "https://codigofacilito.com/certificates/0b840504-0782-4e56-8aae-790e8f8a56d1", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Bloque 1<br> - Módulo 2 - Bloque 2<br> - Módulo 3 - Bloque 3"},
            {Categoria: ["BusinessIntelligence", "Herramientas"],                                     Nombre: "Curso de Power Apps",                                                                                    Link: "https://codigofacilito.com/certificates/54243fad-1c17-4e59-b51e-4e9576022718", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Diseño y experiencia de usuario<br> - Módulo 2 - Introducción a Power Apps<br> - Módulo 3 - Primeros pasos con Canvas Apps<br> - Módulo 4 - Conexión a orígenes de datos<br> - Módulo 5 - Fórmulas<br> - Módulo 6 - Formularios y operaciones CRUD<br> - Módulo 7 - Publicación"},
            {Categoria: ["Backend", "Ingenieria"],                                                    Nombre: "Curso de C Profesional",                                                                                 Link: "https://codigofacilito.com/certificates/80f5c488-5441-47db-af5e-4cb3ff053868", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción al Lenguaje C<br> - Módulo 2 - Fundamentos del Lenguaje<br> - Módulo 3 - Control de Flujo<br> - Módulo 4 - Funciones y Modularización del Código<br> - Módulo 5 - Arreglos y Cadenas de Caracteres<br> - Módulo 6 - Punteros y Referencias a Memoria<br> - Módulo 7 - Gestión Dinámica de Memoria<br> - Módulo 8 - Estructuras, Uniones y Enumeraciones (enum)<br> - Módulo 9 - El Preprocesador y Organización de Código en Múltiples Archivos<br> - Módulo 10 - Entrada/Salida de Archivos<br> - Módulo 11 - Proyecto Final Integrador"},
            {Categoria: ["CloudComputing"],                                                           Nombre: "Curso de fundamentos de Azure",                                                                          Link: "https://codigofacilito.com/certificates/3d55d9ba-e48f-430d-b078-8fa217fb4df3", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Introducción a Cloud Computing<br> - Módulo 3 - Introducción a Azure<br> - Módulo 4 - Crear Recursos en Azure<br> - Módulo 5 - Infraestructura como Servicio (IaaS)<br> - Módulo 6 - Plataforma como Servicio (PaaS)<br> - Módulo 7 - Software como Servicio (SaaS)<br> - Módulo 8 - Función como Servicio (FaaS)<br> - Módulo 9 - Supervisar recursos en Azure<br> - Módulo 10 - Gestión de costos y ciclo de servicio SLA<br> - Módulo 11 - Gobernanza y Cumplimiento<br> - Módulo 12 - Despedida y Cierre"},
            {Categoria: ["DevOps", "CloudComputing"],                                                 Nombre: "Taller de infraestructura como código con Terraform",                                                    Link: "https://codigofacilito.com/certificates/dd96206d-fa17-4633-9252-bbc2d4d205cc", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción"},
            {Categoria: ["CloudComputing", "DevOps", "CICD"],                                         Nombre: "Curso de despliegue de aplicaciones web en Azure",                                                       Link: "https://codigofacilito.com/certificates/478faa7c-4e4b-4d38-a4f3-a6abda397f6b", TextLink: "(Ver certificado en Código Facilito)", Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Configuración y preparación de tu cuenta de Azure<br> - Módulo 3 - Fundamentos de despliegue y monitoreo en Azure<br> - Módulo 4 - Tipos de aplicaciones<br> - Módulo 5 - Niveles de precios<br> - Módulo 6 - Ejercicio práctico de despliegue<br> - Módulo 7 - Integración con GitHub Actions<br> - Módulo 8 - Monitoreo en Azure<br> - Módulo 9 - Despedida y cierre"},
        ]
    },
    {
        Ano: "2025",
        Cursos : [
            {Categoria: ["TestingQA", "Metodologias"],                                     Nombre: "Curso ciclo de vida del desarrollo de software",                                    Link: "https://codigofacilito.com/certificates/9c8b77cc-81d6-489d-9763-870d7814fb05",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Modelos de ciclo de vida (SDLC)<br> - Módulo 3 - Niveles de testing<br> - Módulo 4 - Tipos de pruebas<br> - Módulo 5 - Mantenimiento de pruebas"},
            {Categoria: ["DevOps", "CloudComputing", "Metodologias"],                      Nombre: "Azure DevOps: Gestiona proyectos empresariales",                                    Link: "https://ude.my/UC-247d6224-5cbb-44c6-9c4e-712c36d6eabf/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Introducción<br> - Sección 3: Trabajando con Azure DevOps en la Gestión del Proyecto<br> - Sección 4: Probamos el Potencial Completo de Azure DevOps<br> - Sección 5: Gestión de un Proyecto desde Cero<br> - Sección 6: Despedida<br> - Sección 7: Bonus extra"},
            {Categoria: ["CloudComputing", "BasesDatos", "DevOps"],                        Nombre: "Google Cloud Platform - Fundamentos, Laboratorios y Practicas",                     Link: "https://ude.my/UC-438d4703-296b-4d0f-a87b-538e70bc8249/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre esta Formación Profesional.<br> - Sección 2: Introducción a entornos Cloud (nube)<br> - Sección 3: Introducción a Google Cloud.<br> - Sección 4: Primeros Pasos<br> - Sección 5: Identidad y Administracion de Acceso<br> - Sección 6: Compute Engine<br> - Sección 7: Kubernete Engine<br> - Sección 8: Introduccion a App Engine<br> - Sección 9: Google Cloud Pub/Sub<br> - Sección 10: Google Cloud Run<br> - Sección 11: Introduccion a Cloud Functions<br> - Sección 12: Almacenamiento<br> - Sección 13: BigQuery<br> - Sección 14: Suite Operaciones Google Cloud<br> - Sección 15: Seguridad informática en la Nube<br> - Sección 16: Despedida<br> - Sección 17: Bonus Extra"},
            {Categoria: ["Frontend", "Backend"],                                           Nombre: "Curso Profesional de Typescript",                                                   Link: "https://codigofacilito.com/certificates/af75b48e-9605-4115-b789-1370857c04c9",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción a Typescript<br> - Módulo 2 - Tipos de Datos<br> - Módulo 3 - Enums, Interfaces y CustomTypes<br> - Módulo 4 - Classes y Funciones<br> - Módulo 5 - Namespaces y Módulos<br> - Módulo 6 - Generics, MappedTypes y Utility types<br> - Módulo 7 - Otras Consideraciones de Typescript<br> - Módulo 8 - Typescript en Frameworks Modernos"},
            {Categoria: ["DevOps", "CienciaDatos"],                                        Nombre: "Curso de MLOps",                                                                    Link: "https://codigofacilito.com/certificates/d84d89d8-b9fa-4a5b-a7a5-a8dd41d292e1",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción al Curso<br> - Módulo 2 - ¿Qué es MLOps?<br> - Módulo 3 - Ciclo de Vida de un Modelo de ML<br> - Módulo 4 - Ingestión de Datos<br> - Módulo 5 - Validación de Datos<br> - Módulo 6 - Desarrollo del Modelo<br> - Módulo 7 - Preparando para Producción<br> - Módulo 8 - Despliegue<br> - Módulo 9 - Monitoreo"},
            {Categoria: ["CienciaDatos", "BasesDatos", "IAGenerativa"],                    Nombre: "Cómo Crear un Proyecto de Ingeniería de Datos",                                     Link: "https://codigofacilito.com/certificates/4987f980-9849-4ef4-a18e-5e8a3c7a7c52",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Clase 1 - Introducción al Curso<br> - Clase 2 - Definición de conocimientos para Construir un Proyecto de Ingeniería de Datos<br> - Clase 3 - Estructura de un Proyecto de Ingeniería de Datos<br> - Clase 4 - Cómo generar ideas de Proyectos utilizando IA<br> - Clase 5 - Fuentes de Datos para tus Proyectos<br> - Clase 6 - Desarrollo del Proyecto<br> - Clase 7 - Generacion y selección de Proyectos generados con IA<br> - Clase 8 - Diseño de Arquitecturas<br> - Clase 9 - Discovery Fuentes<br> - Clase 10 - Desarrollo, Parte 1<br> - Clase 11 - Desarrollo, Parte 2<br> - Clase 12 - Evaluación de Resultados<br> - Clase 13 - Evaluación de Resultados Entregables<br> - Clase 14 - Cierre"},
            {Categoria: ["Backend", "BasesDatos", "PHP"],                                  Nombre: "PHP 8 y MySQL: Desarrollo de APIs REST Protegidas con Tokens",                      Link: "https://ude.my/UC-130f339d-dab9-4127-a5c7-e6c9cbaca52f/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: CRUD en MySQL con PHP y PDO<br> - Sección 3: Crear Framework MVC para API REST<br> - Sección 4: Creacion de la Api rest Full"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Fundamentos de SQL",                                                                Link: "https://codigofacilito.com/certificates/5864ceba-a1c4-4a88-bafc-bc3298353ea2",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: ""},
            {Categoria: ["TestingQA"],                                                     Nombre: "Curso de Introducción a las Pruebas de Software (QA)",                              Link: "https://codigofacilito.com/certificates/9606532e-f0be-4d8f-9b47-a672df30b150",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - ¿Qué es el Testing?<br> - Módulo 2 - ¿Por Qué es Necesario el Testing?<br> - Módulo 3 - Principios del Testing<br> - Módulo 4 - Fundamentos del Proceso del Testing<br> - Módulo 5 - Pensamiento del Testing"},
            {Categoria: ["Python"],                                                        Nombre: "Curso de Python Profesional",                                                       Link: "https://codigofacilito.com/certificates/83426da8-6ecf-4a61-9b03-e682cfbc06de",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Listas<br> - Módulo 3 - Tuplas<br> - Módulo 4 - Strings<br> - Módulo 5 - Diccionarios<br> - Módulo 6 - Ciclos y Condiciones<br> - Módulo 7 - Funciones<br> - Módulo 8 - Clases"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Productividad"],                    Nombre: "Agentes GPT: Crea, Entrena y Automatiza. Se más Productivo",                        Link: "https://ude.my/UC-399f2eac-5f48-4a2a-80af-427ee0a69d74/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a la Creación de Agentes GPT en ChatGPT<br> - Sección 2: La estructura de los Prompts para GPT<br> - Sección 3: Elementos de un Prompt [Practica]<br> - Sección 4: Estructuras para la creación de un Agente GPT<br> - Sección 5: GPT para generar rutinas de estudio personalizadas.<br> - Sección 6: GPT Mentor de Entrevistas con Análisis Conversacional<br> - Sección 7: Asistencia Inteligente para Atención al Cliente con GPT<br> - Sección 8: Estrategias Creativas con GPT para Generación de Contenido<br> - Sección 9: Automatización de Procedimientos con GPT para Gestión de Tareas Repetitivas<br> - Sección 10: Impulsa tu Marca Personal en LinkedIn con GPT<br> - Sección 11: Redacción Profesional de Emails con GPT<br> - Sección 12: Gestión Inteligente de Finanzas Personales con GPT<br> - Sección 13: Creación de CVs Inteligentes con GPT y Optimización para IA (ATS)<br> - Sección 14: Producción de Contenido para YouTube con GPT + Miniaturas IA<br> - Sección 15: Despedida<br> - Sección 16: Bonus extra"},
            {Categoria: ["Backend", "BasesDatos", "ArquitecturaSoftware"],                 Nombre: "Crear un sistema de control escolar con el patrón MVC",                             Link: "https://ude.my/UC-8cfe0521-118e-4675-b2e3-bd970dbac7b6/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al curso para crear un sistema de control escolar con el patrón MVC<br> - Sección 2: Configurar el patrón de diseño MVC<br> - Sección 3: Crear el objeto Login<br> - Sección 4: Carreras<br> - Sección 5: Materias<br> - Sección 6: Catálogos<br> - Sección 7: Creación de usuarios: administradores, profesores y alumnos<br> - Sección 8: Crear los salones y los materiales<br> - Sección 9: Crear los cursos<br> - Sección 10: Crear y manejar a los profesores<br> - Sección 11: Estudiantes, integridad relacionar y respaldo de la base de datos<br> - Sección 12: Modificar la apariencia de la aplicación<br> - Sección 13: A manera de conclusión"},
            {Categoria: ["LLMEngineering", "IAGenerativa"],                                Nombre: "De la Receta al Chef: Conviértete en Ingeniero de LLM",                             Link: "https://ude.my/UC-a1990129-0e9e-48e5-8656-8b0547a1b9de/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué se está cocinando? Introducción a los LLMs<br> - Sección 2: Los ingredientes importan - Entendiendo los datos<br> - Sección 3: Cocinar a gran escala - Fundamentos del entrenamiento de modelos<br> - Sección 4: Ingeniería de Prompts - Sazonando para el resultado perfecto<br> - Sección 5: Fine-Tuning - Personalizando la receta<br> - Sección 6: Evaluar LLMs - Prueba de sabor<br> - Sección 7: Servir tu plato - Implementación de LLMs<br> - Sección 8: Crear apps con LLM - Tu propio food truck<br> - Sección 9: Mantenerlo fresco - Monitoreo y mejora<br> - Sección 10: Convertirse en un chef maestro - Carrera en ingeniería de LLM<br> - Sección 11: 101 Proyectos"},
            {Categoria: ["Frontend", "Backend", "BasesDatos"],                             Nombre: "Aprender a subir archivos a un servidor con Dropzone.js",                           Link: "https://ude.my/UC-6094d94f-04d5-4feb-a5a3-f0e51771f802/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Grupos para dudas y consultas<br> - Sección 3: Ruta de Aprendizaje Recomendada<br> - Sección 4: Recursos Necesarios<br> - Sección 5: Esquema del Proyecto<br> - Sección 6: Agregando Dropzone.js<br> - Sección 7: Creación de Base de Datos<br> - Sección 8: Creación de Modelo<br> - Sección 9: Mejorando Vista<br> - Sección 10: Registro de Información en BD"},
            {Categoria: ["DevOps", "CloudComputing"],                                      Nombre: "Curso DevOps profesional",                                                          Link: "https://codigofacilito.com/certificates/2c1717d1-4fb7-4fd7-8945-55bad84e4565",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Fundamentos DevOps<br> - Herramientas más comunes<br> - Infraestructura como Código<br> - DevOps y la Nube<br> - Automatización de flujos de trabajo"},
            {Categoria: ["DevOps", "CloudComputing"],                                      Nombre: "Curso de Kubernetes",                                                               Link: "https://codigofacilito.com/certificates/3b5adc9a-434c-4eb7-8693-a86d6bbfd94b",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Fundamentos de Contenedores y Docker<br> - Introducción y Administración de Kubernetes<br> - Herramientas adicionales"},
            {Categoria: ["CICD", "DevOps", "GitGitHub"],                                   Nombre: "Curso de GitHub Actions",                                                           Link: "https://codigofacilito.com/certificates/2857f8f4-ca21-4d04-a15a-ec87d9a4928b",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1: Introducción a GitHub Actions<br> - Módulo 2: Configuración Básica<br> - Módulo 3: Variables y secretos<br> - Módulo 4: Building workflows for CI/CD<br> - Módulo 5: Workflow Runners<br> - Módulo 6: Despliegues<br> - Módulo 7: Monitoreo y Notificaciones"},
            {Categoria: ["DevOps"],                                                        Nombre: "Curso de Introducción a DevOps: Bases y Conceptos",                                 Link: "https://codigofacilito.com/certificates/65c2b7bf-690c-4577-a320-23b1bee5cd31",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1: Introducción al Curso<br> - Módulo 2: Fundamentos y Cultura DevOps<br> - Módulo 3: Prácticas y Procesos DevOps<br> - Módulo 4: Resolviendo Proyectos DevOps del Mundo Real"},
            {Categoria: ["IAGenerativa", "Productividad"],                                 Nombre: "Programación y productividad: Chat GPT para profesionales TI",                      Link: "https://cursos.desafiolatam.com/certificates/shdrabnz7q",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["IAGenerativa"],                                                  Nombre: "IA Generativa: Desafíos y oportunidades para usarla como geni@s",                   Link: "https://cursos.desafiolatam.com/certificates/enjklnbhe9",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["AgentesIA", "IAGenerativa", "Productividad"],                    Nombre: "Sácale provecho a la IA: Cómo monetizar los agentes que creaste",                   Link: "https://cursos.desafiolatam.com/certificates/hm1v24mgv7",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["TestingQA", "IAGenerativa"],                                     Nombre: "QA DESDE CERO: Principios, habilidades y el futuro con IA",                         Link: "https://cursos.desafiolatam.com/certificates/vphqjminkm",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["IAGenerativa", "Frontend", "Backend"],                           Nombre: "Cómo la IA puede acelerar tu aprendizaje en desarrollo web",                        Link: "https://cursos.desafiolatam.com/certificates/wzye869vwc",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["AgentesIA", "IAGenerativa"],                                     Nombre: "Te enseñamos a hacer asistentes con IA gratis",                                     Link: "https://cursos.desafiolatam.com/certificates/jfis6xl0h9",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["CienciaDatos", "LLMEngineering", "BasesDatos"],                  Nombre: "Del dato al diálogo: Alimentando Chatbots con ingenieria de datos",                 Link: "https://cursos.desafiolatam.com/certificates/zmfympsegr",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["IAGenerativa", "Productividad"],                                 Nombre: "IA en el Desarrollo: Optimiza tu Flujo de Trabajo",                                 Link: "https://cursos.desafiolatam.com/certificates/61bynkvs2b",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["Ciberseguridad", "IAGenerativa"],                                Nombre: "Cómo la IA cambió el juego en la ciberseguridad",                                   Link: "https://cursos.desafiolatam.com/certificates/xicuswhnv0",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["CienciaDatos"],                                                  Nombre: "Redes neuronales desde cero: Un enfoque practico y fácil de entender",              Link: "https://cursos.desafiolatam.com/certificates/uoib14pb8m",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["IAGenerativa", "Productividad"],                                 Nombre: "IA para la productividad - Taller en vivo",                                         Link: "https://cursos.desafiolatam.com/certificates/qpp9qhrpdl",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["Frontend"],                                                      Nombre: "Desarrollo Web con HTML, CSS y JavaScript desde Cero",                              Link: "https://ude.my/UC-3888d068-7833-4497-ab22-0318b173f2d2/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Fundamentos de HTML y Estructura Web<br> - Sección 3: Diseño Web con CSS<br> - Sección 4: Lógica y Programación con JavaScript<br> - Sección 5: Proyecto Final"},
            {Categoria: ["Backend", "Frameworks", "CloudComputing", "PHP"],                Nombre: "Curso Laravel: CRUD y Despliegue de Aplicaciones Web",                              Link: "https://ude.my/UC-18e8472c-f859-43c5-8322-985fd337695c/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Recursos Necesarios<br> - Sección 3: Ruta de Aprendizaje Recomendada<br> - Sección 4: Conexión a BD<br> - Sección 5: Creación de Tabla<br> - Sección 6: Creación de Controller<br> - Sección 7: Creación de Vistas<br> - Sección 8: Integrar Template<br> - Sección 9: Rutas de Imagen<br> - Sección 10: Publicar Proyecto en Hosting<br> - Sección 11: Código Fuente v1<br> - Sección 12: Continua Aprendiendo"},
            {Categoria: ["TestingQA", "Python", "Frontend"],                               Nombre: "Todo sobre Testing y Debugging de Software Desde 0 a Experto",                      Link: "https://ude.my/UC-a2841a1e-332b-4927-97cd-7c184484c315/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Parte 1 - Aprendemos el lenguaje Python<br> - Sección 3: Parte 1: Entorno de Trabajo<br> - Sección 4: Parte 1: Primeros Pasos<br> - Sección 5: Parte 1: Operadores relacionales, lógicos y asignación. Expresiones Anidadas<br> - Sección 6: Parte 1: Estructuras de control<br> - Sección 7: Parte 1: Tuplas, Diccionarios, Conjuntos, Pilas y Colas<br> - Sección 8: Parte 1: Entradas por Teclado y Salidas por Pantalla<br> - Sección 9: Parte 1: Funciones<br> - Sección 10: Parte 1: Errores y Excepciones<br> - Sección 11: Parte 1: POO (Programación Orientada a Objetos)<br> - Sección 12: Ejercicios de POO<br> - Sección 13: Parte 2<br> - Sección 14: Parte 2: Introduccion al Testing<br> - Sección 15: Parte 2: Conceptos Importantes<br> - Sección 16: Parte 2: Modelos de Desarrollo de Software<br> - Sección 17: Parte 2: Proceso Fundamental del Testing<br> - Sección 18: Parte 2: Diseño de Las Pruebas<br> - Sección 19: Parte 2: Técnicas Estáticas de Testing<br> - Sección 20: Parte 2: Técnicas Dinámicas de Testing<br> - Sección 21: Parte 2: ¿Cómo crear Test Case?<br> - Sección 22: Parte 3 y 4<br> - Sección 23: Parte 3: Preparar el Entorno para la Parte 3<br> - Sección 24: Parte 3: HTML<br> - Sección 25: Parte 3: Atributos en HTML<br> - Sección 26: Parte 4: CSS<br> - Sección 27: Parte 4: CSS<br> - Sección 28: Parte 5<br> - Sección 29: Parte 5: Preparando las Herramientas<br> - Sección 30: Parte 5: Testing a Udemy<br> - Sección 31: Parte 5: Testing a Udemy con XPATH<br> - Sección 32: Parte 5: Expandiendo Conocimientos de Selenium<br> - Sección 33: Parte 5: Automatizar Componente de JavaScript<br> - Sección 34: Parte 5: Buenas Prácticas para Automatizar<br> - Sección 35: Despedida<br> - Sección 36: Bonus Extra"},
            {Categoria: ["Backend", "BasesDatos", "BusinessIntelligence", "PHP"],          Nombre: "Aprende Google Chart con PHP y MySQL",                                              Link: "https://ude.my/UC-92fe3e80-b6eb-45c9-b2d7-42ff1413193f/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Principios entre Google Chart y PHP<br> - Sección 2: Las propiedades de las gráficas de Área con Google Chart, PHP y MySQL<br> - Sección 3: El manejo de información en Data Format<br> - Sección 4: Gráficas de barras en Google Chart<br> - Sección 5: Las gráficas de Burbuja en Google Chart<br> - Sección 6: Las gráficas de calendario en Google Chart<br> - Sección 7: Otras gráficas en Google Chart<br> - Sección 8: Otras formas de poblar las gráficas<br> - Sección 9: Bonus: Herramienta de desarrollo web<br> - Sección 10: A manera de conclusión"},
            {Categoria: ["UXUI", "IAGenerativa"],                                          Nombre: "Diseño + IA: Cómo convertirte en un UX/UI todo terreno",                            Link: "https://cursos.desafiolatam.com/certificates/k5jczzq6zc",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["UXUI"],                                                          Nombre: "Evoluciona en diseño: Técnicas esenciales de Design System UX UI",                  Link: "https://cursos.desafiolatam.com/certificates/gnoqgpxwsg",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["UXUI"],                                                          Nombre: "UX 101: Introducción al UX/UI sin ser diseñador",                                   Link: "https://cursos.desafiolatam.com/certificates/5rp8sfwyoi",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["IAGenerativa", "Frontend", "Backend"],                           Nombre: "Curso de iniciacion al desarrollo con IA",                                          Link: "",                                                                              TextLink: "(Curso gratuito en BIG School)",        Contenido: "<strong>Temario: </strong><br> - Sección 1: de 0 a MVP con IA<br> - Sección 2: Desarrolla con IA<br> - Sección 3: Automatiza con IA"},
            {Categoria: ["Backend", "PHP"],                                                Nombre: "Crea un manejador de imágenes con PHP",                                             Link: "https://ude.my/UC-2ecea540-8ec9-487d-8bd3-426e4ada848b/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al curso<br> - Sección 2: Crear la estructura del Manejador de Imágenes con PHP<br> - Sección 3: Visualizar la carátula de la imagen<br> - Sección 4: Manejo de etiquetas<br> - Sección 5: Optimización de una imagen<br> - Sección 6: Aplicar filtros a la imagen<br> - Sección 7: Manejo de las etiquetas<br> - Sección 8: Bonus: Herramienta de desarrollo web<br> - Sección 9: A manera de conclusión"},
            {Categoria: ["Ofimatica", "Productividad"],                                    Nombre: "Curso de Excel Online Completo: De Básico a Profesional",                           Link: "https://ude.my/UC-4ea5c1ed-1c77-4ddc-a169-420953ee6619/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Aspectos generales de Excel<br> - Sección 3: Las funciones de Excel<br> - Sección 4: Los gráficos en Excel<br> - Sección 5: Tratamiento de celdas en Excel<br> - Sección 6: Insertando imágenes y formas<br> - Sección 7: Las plantillas en Excel<br> - Sección 8: Imprimir hojas y libros<br> - Sección 9: Tratamiento de datos en Excel<br> - Sección 10: Las funciones BDSUMA y BDPROMEDIO<br> - Sección 11: La función SUBTOTAL. Agregar datos<br> - Sección 12: Tablas dinámicas y gráficos dinámicos<br> - Sección 13: Funciones condicionales y búsqueda de datos<br> - Sección 14: Las funciones de texto<br> - Sección 15: Proteger libros de Excel con contraseña<br> - Sección 16: La herramienta Solver<br> - Sección 17: Auditoría de fórmulas<br> - Sección 18: Power Pivot<br> - Sección 19: Power View<br> - Sección 20: Power Map<br> - Sección 21: Utilizando KPI's con Power Pivot<br> - Sección 22: Iniciación a las macros en Excel<br> - Sección 23: Introducción a VBA<br> - Sección 24: Examen Final"},
            {Categoria: ["UXUI"],                                                          Nombre: "UX/UI: Conceptos básicos para principiantes",                                       Link: "https://cursos.desafiolatam.com/certificates/ieuw3f4k4k",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["UXUI"],                                                          Nombre: "UX/UI En la era remota: Estrategias para un diseño efectivo",                       Link: "https://cursos.desafiolatam.com/certificates/hjgsqsmczu",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["UXUI"],                                                          Nombre: "UX Content Design: un puente entre el negocio y las personas usuarias",             Link: "https://cursos.desafiolatam.com/certificates/x97skzeuz6",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["UXUI", "Herramientas"],                                          Nombre: "Taller - Figma",                                                                    Link: "https://cursos.desafiolatam.com/certificates/yhnnzpuvkm",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: "<strong>Temario: </strong><br> - Herramientas básicas de Figma<br> - Herramientas intermedias de figma<br> - ¿Quieres saber más?"},
            {Categoria: ["Ofimatica", "Productividad"],                                    Nombre: "Curso Microsoft Excel Desde cero para principiantes",                               Link: "https://ude.my/UC-60fb018b-fb4e-4e07-a158-38aca1b80605/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Interfaz de Microsoft Excel<br> - Sección 3: Insertar datos y edición de la hoja de cálculo en Microsoft Excel<br> - Sección 4: Filas y columnas en Microsoft Excel<br> - Sección 5: Rangos y tablas en Microsoft Excel<br> - Sección 6: Formato de hojas de cálculo en Microsoft Excel<br> - Sección 7: Archivos y plantillas en Microsoft Excel<br> - Sección 8: Impresión de hojas de cálculo en Microsoft Excel<br> - Sección 9: Terminaste"},
            {Categoria: ["Ofimatica", "BasesDatos"],                                       Nombre: "Microsoft Access: Desde cero para principiantes",                                   Link: "https://ude.my/UC-f41a2ad9-2129-44c6-8e01-87a6172bbade/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Presentación<br> - Sección 2: Introducción<br> - Sección 3: Fundamentos de Bases de Datos<br> - Sección 4: Operación ACCESS<br> - Sección 5: Programación en ACCESS<br> - Sección 6: Programación en ACCESS<br> - Sección 7: Fin del curso"},
            {Categoria: ["Otros"],                                                         Nombre: "Desarrolla al Máximo tu Lógica de Programación con PSeInt",                         Link: "https://ude.my/UC-abfc26d4-ebe3-4a60-beb6-325af28dbc1a/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Configuración del entorno de trabajo<br> - Sección 3: Ejemplos y Ejercicios<br> - Sección 4: Retos<br> - Sección 5 <br> - Sección final"},
            {Categoria: ["UXUI"],                                                          Nombre: "UX Research desde Cero",                                                            Link: "https://ude.my/UC-0a28b3e5-740f-4a8c-a316-ae2c033d371c/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Métodos de UX Research<br> - Sección 3: Ejecución de investigaciones de UX<br> - Sección 4: Análisis de la investigación de UX<br> - Sección 5: Ética y sesgos en UX Research<br> - Sección 6: Comprendiendo a los usuarios<br> - Sección 7: Cierre y felicitaciones"},
            {Categoria: ["CienciaDatos", "Python"],                                        Nombre: "Curso de Machine Learning con ScikitLearn",                                         Link: "https://codigofacilito.com/certificates/d7b26cbd-b897-4b5d-863a-4c2fdc826afc",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción a Scikit Learn<br> - Módulo  2 - Ingeniería de Características<br> - Módulo  3 - Utilidades para la Creación de Modelos<br> - Módulo  4 - Aprendizaje Supervisado<br> - Módulo  5 - Aprendizaje No Supervisado<br> - Módulo  6 - Otros Temas"},
            {Categoria: ["IAGenerativa", "CloudComputing", "Backend"],                     Nombre: "Curso Apps de Inteligencia Artificial con C# y Azure",                              Link: "https://codigofacilito.com/certificates/29413256-d435-485d-b20a-6ea5464f1db1",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo  2 - Conceptos fundamentales de Inteligencia Artificial<br> - Módulo  3 - IA Generativa en Azure Open AI<br> - Módulo  4 - Desarrollo de aplicaciones de IA generativa con .NET<br> - Módulo  5 - Conversando con tus propios datos<br> - Módulo  6 - Automatización Inteligente con Azure Open AI y Kernel Semántico<br> - Módulo  7 - Despedida y Cierre<br> - Módulo  8 - Generación de imágenes con Azure OpenAI - DALL-E 3"},
            {Categoria: ["Python"],                                                        Nombre: "Curso de Anotaciones y type hints con Python",                                      Link: "https://codigofacilito.com/certificates/8422eb43-9fce-43f5-a941-9fa0fe00fe50",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo  2 - Clases"},
            {Categoria: ["Herramientas", "Productividad"],                                 Nombre: "Curso: Las Herramientas Digitales clave para tu Negocio",                           Link: "https://cursos.desafiolatam.com/certificates/vrkta64rky",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["BasesDatos", "Backend"],                                         Nombre: "Curso de Introducción a Redis",                                                     Link: "https://codigofacilito.com/certificates/0c07fbac-0506-40ca-89c4-dcc9cede41b2",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Comandos básicos<br> - Módulo 3 - Casos de uso"},
            {Categoria: ["Frontend"],                                                      Nombre: "10 Proyectos de Javascript para tu portafolio y entrevistas",                       Link: "https://ude.my/UC-ab5199f9-fff9-4b65-99f5-5f52d915fbea/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Calculadora del Amor<br> - Sección 3: Calculadora BMI<br> - Sección 4: Todo List<br> - Sección 5: Generador de Colores<br> - Sección 6: Editor de Código<br> - Sección 7: Formulario de Netflix<br> - Sección 8: Reproductor de Musica<br> - Sección 9: Agenda de Contactos<br> - Sección 10: Juego de Adivinanzas<br> - Sección 11: Profile"},
            {Categoria: ["Ofimatica", "BusinessIntelligence", "CienciaDatos"],             Nombre: "Curso Avanzado de Excel, Análisis y Visualización de Datos",                        Link: "https://codigofacilito.com/certificates/88e236d0-a567-40f8-a904-0e4308ec42d2",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Funciones avanzadas en Excel<br> - Módulo 2 - Visualización de datos en Excel<br> - Módulo 3 - Usos de Tablas Dinámicas<br> - Módulo 4 - Adquisición y transformación de datos<br> - Módulo 5 - Herramientas externas y complementos<br> - Módulo 6 - Track Power Pivot"},
            {Categoria: ["Frontend"],                                                      Nombre: "HTML Masterclass: Fundamentos esenciales para desarrollo web",                      Link: "https://ude.my/UC-161fe74d-2e49-4d7c-9fb0-3db82ea634f6/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Primeros pasos en la Web<br> - Sección 2: Introducción HTML<br> - Sección 3: Estructura de una página<br> - Sección 4: Multimedias<br> - Sección 5: Formularios<br> - Sección 6: Gráficos con HTML"},
            {Categoria: ["Frontend", "Backend"],                                           Nombre: "Curso profesional de JavaScript",                                                   Link: "https://codigofacilito.com/certificates/112f6d80-8432-4e3b-b8f8-6a1f787d9d72",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Conceptos básicos<br> - Módulo 3 - Fundamentos de funciones<br> - Módulo 4 - Arreglos<br> - Módulo 5 - Objetos y JSON<br> - Módulo 6 - El contexto<br> - Módulo 7 - Clases<br> - Módulo 8 - Prototipos<br> - Módulo 9 - Programación asíncrona<br> - Módulo 10 - Funciones asíncronas (async | await)<br> - Módulo 11 - Módulos<br> - Módulo 12 - Generadores e iteradores<br> - Módulo 13 - Cadenas a fondo<br> - Módulo 14 - Expresiones regulares"},
            {Categoria: ["UXUI"],                                                          Nombre: "Curso: Diseño accesible e inclusivo",                                               Link: "https://cursos.desafiolatam.com/certificates/fxfoj8hhqi",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["BasesDatos", "BusinessIntelligence", "CienciaDatos"],            Nombre: "Curso: DOMINA EL ANÁLISIS CON SQL: Extracción, transformación y optimización",      Link: "https://cursos.desafiolatam.com/certificates/iagcp29els",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["Frontend", "IAGenerativa"],                                      Nombre: "Curso: Cómo armar tu 1er página web acompañado con IA",                             Link: "https://cursos.desafiolatam.com/certificates/od4i2kcrsw",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["Frontend"],                                                      Nombre: "Curso: CSS Avanzado",                                                               Link: "https://cursos.desafiolatam.com/certificates/8ldmtuhk9n",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["GitGitHub"],                                                     Nombre: "Curso: GIT Y GITHUB PARA PRINCIPIANTES: Controla tu código como un profesional",    Link: "https://cursos.desafiolatam.com/certificates/jxazeanrff",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["DesarrolloMovil", "Backend"],                                    Nombre: "Curso de Kotlin básico",                                                            Link: "https://codigofacilito.com/certificates/20398235-09d4-4451-8286-5014ff669786",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Variables, constantes y tipos de datos<br> - Módulo 3 - Colecciones<br> - Módulo 4 - Operadores<br> - Módulo 5 - Estructuras de control<br> - Módulo 6 - Funciones<br> - Módulo 7 - POO<br> - Módulo 8 - Despedida"},
            {Categoria: ["Python", "CienciaDatos", "BasesDatos"],                          Nombre: "Curso de procesos de ETL Modernos con Python",                                      Link: "https://codigofacilito.com/certificates/7c0d3161-efc6-4c61-8e81-fcf96ad9dbf4",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Fundamentos de ETL<br> - Módulo 3 - Extracción de datos<br> - Módulo 4 - Transformación de datos<br> - Módulo 5 - Carga de datos<br> - Módulo 6 - ETL con herramientas avanzadas<br> - Módulo 7 - Proyecto final"},
            {Categoria: ["Productividad", "Otros"],                                        Nombre: "Curso: Claves para un CV exitoso en Tecnología",                                    Link: "https://cursos.desafiolatam.com/certificates/xver4ofanm",                       TextLink: "(Ver certificado en Desafío Latam)",    Contenido: ""},
            {Categoria: ["Frontend"],                                                      Nombre: "Universidad Desarrollo Web - FrontEnd Web Developer!",                              Link: "https://ude.my/UC-2b3a4286-c7ac-4fd3-bdb7-424eb62da809/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Bienvenidos a la Universidad Desarrollo Web<br> - Sección 2: Introducción Universidad Desarrollo Web<br> - Sección 3: Elementos Básicos de HTML<br> - Sección 4: Introducción a HTML con CSS<br> - Sección 5: Links en HTML y CSS<br> - Sección 6: Tablas en HTML<br> - Sección 7: Listas en HTML<br> - Sección 8: Elementos inline y block en HTML y más temas!<br> - Sección 9: Formularios en HTML<br> - Sección 10: Elementos Semánticos en HTML<br> - Sección 11: Introducción a CSS<br> - Sección 12: Colores, Bordes y más en CSS<br> - Sección 13: Box Model en CSS<br> - Sección 14: Manejo de Colores en CSS<br> - Sección 15: Manejo de Fondos (Background) en CSS<br> - Sección 16: Formato de Texto en CSS<br> - Sección 17: Fuentes en CSS<br> - Sección 18: Íconos en CSS<br> - Sección 19: Display en CSS<br> - Sección 20: Posicionamiento de Elementos con CSS<br> - Sección 21: Selectores en CSS<br> - Sección 22: Gradientes en CSS<br> - Sección 23: Flexbox en CSS<br> - Sección 24: Introducción a JavaScript<br> - Sección 25: Tipos de Datos en JavaScript<br> - Sección 26: Operadores en JavaScript<br> - Sección 27: Sentencias de Control en JavaScript<br> - Sección 28: Ciclos en JavaScript<br> - Sección 29: Arreglos en JavaScript<br> - Sección 30: Funciones en JavaScript<br> - Sección 31: Objetos en JavaScript<br> - Sección 32: Clases en JavaScript<br> - Sección 33: Palabra Static en JavaScript<br> - Sección 34: Ejercicio de Herencia en JavaScript<br> - Sección 35: Sistema de Ventas con JavaScript<br> - Sección 36: Proyecto Mundo PC con JavaScript<br> - Sección 37: Modo Strict en JavaScript<br> - Sección 38: Programación Orientada a Objetos (POO) en JavaScript<br> - Sección 39: Manejo de Errores en JavaScript<br> - Sección 40: Funciones Flecha (Arrow Functions) en JavaScript<br> - Sección 41: Funciones Callback en JavaScript<br> - Sección 42: Promesas en JavaScript<br> - Sección 43: Manejo del DOM HTML con JavaScript<br> - Sección 44: Manejo de Eventos con DOM HTML y JavaScript<br> - Sección 45: Aplicación Calculadora con JavaScript y Bootstrap<br> - Sección 46: Aplicación Listado de Personas con JavaScript<br> - Sección 47: Aplicación Reloj Digital con JavaScript<br> - Sección 48: Aplicación Presupuesto con JavaScript<br> - Sección 49: Clase Final"},
            {Categoria: ["GitGitHub"],                                                     Nombre: "Git Para Principiantes",                                                            Link: "https://ude.my/UC-8a0f51be-3127-4e59-aee5-99884623d641/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Primeros pasos con Git"},
            {Categoria: ["Otros", "BasesDatos"],                                           Nombre: "Fundamentos de Programación: Aprende a programar desde cero",                       Link: "https://ude.my/UC-b84bdb04-990b-4b06-a33e-0a1b58092574/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Un poco de historia<br> - Sección 3: Identificar el problema a resolver<br> - Sección 4: Elementos de programación<br> - Sección 5: Estándares y buenas prácticas de programación.<br> - Sección 6: A un paso de construir programas<br> - Sección 7: Entendiendo los paradigmas de programación<br> - Sección 8: Elegir un lenguaje de programación<br> - Sección 9: Aplicando lo aprendido - VBA<br> - Sección 10: Recomendaciones para programadores<br> - Sección 11: Introducción a las bases de datos<br> - Sección 12: Construir aplicaciones<br> - Sección 13: Examen final"},
            {Categoria: ["TestingQA"],                                                     Nombre: "Curso de testing estático",                                                         Link: "https://codigofacilito.com/certificates/e1b5ab86-de69-4d50-af17-80a4ca8a8566",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Estadísticas<br> - Módulo 3 - Proceso de Revisión<br> - Módulo 4 - Tipos de Revisión<br> - Módulo 5 - Llevando a cabo la Revisión"},
            {Categoria: ["Backend", "BasesDatos", "ArquitecturaSoftware", "PHP"],          Nombre: "Curso Profesional de PHP 8",                                                        Link: "https://codigofacilito.com/certificates/5d11136d-24e7-471a-91ed-e52286c2658f",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Configuración<br> - Módulo 3 - Variables, Constantes y Tipos de Datos<br> - Módulo 4 - Operadores<br> - Módulo 5 - Estructuras de Control<br> - Módulo 6 - Arreglos<br> - Módulo 7 - Funciones<br> - Módulo 8 - POO<br> - Módulo 9 - Base de Datos<br> - Módulo 10 - MVC"},
            {Categoria: ["Frontend", "Frameworks"],                                        Nombre: "Curso profesional de React",                                                        Link: "https://codigofacilito.com/certificates/24510cd4-6783-48d7-a3c4-08f8e0a715f9",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Esenciales I<br> - Módulo 3 - Vite<br> - Módulo 4 - Presentación del Proyecto<br> - Módulo 5 - Esenciales II<br> - Módulo 6 - Estilos<br> - Módulo 7 - Routing<br> - Módulo 8 - Fetching<br> - Módulo 9 - State Management<br> - Módulo 10 - Completando Proyecto<br> - Módulo 11 - Mejorando tu Código<br> - Módulo 12 - React Concurrente<br> - Módulo 13 - React 19"},
            {Categoria: ["ArquitecturaSoftware"],                                          Nombre: "Curso de fundamentos de arquitectura de software",                                  Link: "https://codigofacilito.com/certificates/e02ba46b-1a1d-4317-bf8a-75419f8b564a",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Mindset de arquitectura<br> - Módulo 2 - Características de los sistemas<br> - Módulo 3 - Estilos de arquitectura<br> - Módulo 4 - Documentación de Arquitectura"},
            {Categoria: ["Backend", "Frameworks", "Java"],                                 Nombre: "Curso de Spring Framework y Spring Boot",                                           Link: "https://codigofacilito.com/certificates/e845e4b9-f3a1-448f-9105-1cb98ca9a3a7",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Spring MVC<br> - Módulo 3 - Inyección de Dependencias<br> - Módulo 4 - CRUD Películas<br> - Módulo 5 - Despedida"},
            {Categoria: ["Backend", "Frameworks", "PHP"],                                  Nombre: "Curso de Laravel 11 Profesional",                                                   Link: "https://codigofacilito.com/certificates/c13ec09c-7328-492a-8947-7a71df81517b",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Estructura de Datos<br> - Módulo 3 - Estructura Web<br> - Módulo 4 - Lógica<br> - Módulo 5 - Revisión"},
            {Categoria: ["DesarrolloMovil", "Frameworks"],                                 Nombre: "Curso profesional de Flutter",                                                      Link: "https://codigofacilito.com/certificates/2eac137b-0dcd-45da-ae8e-9dc8dc975fb3",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Widgets Básicos<br> - Módulo 3 - Navegación<br> - Módulo 4 - Multi-child<br> - Módulo 5 - Listview, gridview, ítems y utilidades<br> - Módulo 6 - Formulario<br> - Módulo 7 - Menús<br> - Módulo 8 - Diseño"},
            {Categoria: ["DevOps", "CloudComputing"],                                      Nombre: "Curso Profesional de Docker",                                                       Link: "https://codigofacilito.com/certificates/fba830c2-6111-435d-9065-4bf6d666d79b",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Contenedores<br> - Módulo 3 - Redes y Volúmenes<br> - Módulo 4 - Imágenes<br> - Módulo 5 - Docker Compose<br> - Módulo 6 - Introducción Kubernetes<br> - Módulo 7 - Extras"},
            {Categoria: ["GitGitHub"],                                                     Nombre: "Curso profesional de Git",                                                          Link: "https://codigofacilito.com/certificates/01f8512d-5bcd-4ac5-9fc3-cea7bc473441",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Conceptos Iniciales<br> - Módulo 3 - Configuración<br> - Módulo 4 - Comandos Esenciales<br> - Módulo 5 - Ramas<br> - Módulo 6 - Comandos Útiles<br> - Módulo 7 - Ignorando Archivos<br> - Módulo 8 - Conflictos<br> - Módulo 9 - Deshaciendo Cambios<br> - Módulo 10 - Manipulando la Historia<br> - Módulo 11 - Git Workflow"},
            {Categoria: ["IAGenerativa", "LLMEngineering", "AgentesIA"],                   Nombre: "Curso de ingeniería de prompts",                                                    Link: "https://codigofacilito.com/certificates/193b1e0d-441b-4635-b221-f051ddefd1ff",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción a los LLMs y el arte del prompting<br> - Módulo 2 - Modelos multimodales<br> - Módulo 3 - Generación de código con LLMs<br> - Módulo 4 - Fine-tuning y RAG para personalización de modelos<br> - Módulo 5 - Agentes y ética en los LLMs"},
            {Categoria: ["Herramientas", "IAGenerativa"],                                  Nombre: "Curso de Visual Studio Code y GitHub Copilot",                                      Link: "https://codigofacilito.com/certificates/a77e987b-91c3-46b5-bd17-da1548b3801b",  TextLink: "(Ver certificado en Código Facilito)",  Contenido: "<strong>Temario: </strong><br> - Módulo 1 - Introducción<br> - Módulo 2 - Características principales de Visual Studio Code<br> - Módulo 3 - Ejecución de código, debugging y formato de código<br> - Módulo 4 - La IA en VS Code con GitHub Copilot<br> - Módulo 5 - Ejercicio práctico y Cierre"},
            {Categoria: ["Frontend"],                                                      Nombre: "Maestría en JavaScript: Desde Principiante Hasta Experto",                          Link: "https://ude.my/UC-ff04e9dc-2aa4-4fe5-b7e1-35a0accdb251/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: tipos de datos<br> - Sección 3: operadores en javascript<br> - Sección 4: sentencias de control<br> - Sección 5: ciclos en javascript<br> - Sección 6: arreglos y matrices en javascript<br> - Sección 7: funciones en javascript<br> - Sección 8: objetos en javascript<br> - Sección 9: clases y palabra reservada static<br> - Sección 10: manipulacion del dom<br> - Sección 11: manejo de eventos con DOM HTML<br> - Sección 12: Crea tus propios juegos con HTML Y CANVAS JAVASCRIPT"},
            {Categoria: ["Frontend"],                                                      Nombre: "El curso más Básico de JavaScript, desde cero",                                     Link: "https://ude.my/UC-afb38561-6de2-4546-8a7e-87a37c54b517/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: 0. Algo de HTML y CSS<br> - Sección 3: 1. Comprender los Fundamentos del Lenguaje<br> - Sección 4: 2. Dominar el Manejo del DOM (Document Object Model)<br> - Sección 5: 7. Proyecto Final<br> - Sección 6: Despedida"},
            {Categoria: ["Frontend"],                                                      Nombre: "Desarrollo Web Responsivo: Proyectos Prácticos",                                    Link: "https://ude.my/UC-d333544e-71a6-4862-9ebc-d177d944b508/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al Curso<br> - Sección 2: Fundamentos de HTML 5<br> - Sección 3: Fundamentos de CSS 3<br> - Sección 4: Proyecto 1 - Formulario Responsive<br> - Sección 5: Proyecto 2 - Menú Responsive<br> - Sección 6: Proyecto 3 - Sitio Web Consultoría Responsive<br> - Sección 7: Proyecto 4 - Sitio Frontend<br> - Sección 8: Configurar Visual Studio Code<br> - Sección 9: Proyecto Final 5: Sitio Web Con HTML 5, CSS 3 - SPA<br> - Sección 10: Flexbox<br> - Sección 11: Resumen y Despedida"},
            {Categoria: ["Frontend", "Backend", "BasesDatos", "GitGitHub"],                Nombre: "10 Proyectos Completos para tu Portafolio de Programador",                          Link: "https://ude.my/UC-1d7fb2bf-6aca-4b0f-87ea-5e1ed5c09f5f/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el Curso<br> - Sección 2: Preparar las Herramientas de Trabajo<br> - Sección 3: PROYECTO BÁSICO: Landing Page con HTML y CSS<br> - Sección 4: Proyecto Base: Estructura Flexbox y bootstrap en una pagina web<br> - Sección 5: PROYECTO BÁSICO: Creación de pagina web (HTML y CSS)<br> - Sección 6: PROYECTO BASICO: Creación de una pagina utilizando Flex box<br> - Sección 7: PROYECTO BASICO: Pagina antigua de facebook<br> - Sección 8: PROYECTO INTERMEDIO: Login funcional con PHP, HTML, CSS Y MYSQL<br> - Sección 9: PROYECTO INTERMEDIO: Registro funcional con PHP, HTML, CSS Y MYSQL<br> - Sección 10: PROYECTO INTERMEDIO: Sistema de inventario<br> - Sección 11: PROYECTO AVANZADO: formulario con javascript<br> - Sección 12: PROYECTO AVANZADO: API con Go<br> - Sección 13: PROYECTO AVANZANDO: ENRUTAMIENTO DE PAGINAS UTILIZANDO Go<br> - Sección 14: Uso de Git para Gestionar Proyectos<br> - Sección 15: Crea tu Portafolio con Github<br> - Sección 16: Despedida<br> - Sección 17: Bonus extra"},
            {Categoria: ["IAGenerativa", "CienciaDatos", "BusinessIntelligence"],          Nombre: "Inteligencia Artificial y Gobierno de Datos para Empresas",                         Link: "https://ude.my/UC-658c1c1b-4776-4714-b95a-a9ed747e6753/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Fundamentos de IA y Gobierno de Datos<br> - Sección 2: Infraestructura Empresarial para la IA<br> - Sección 3: Software Empresarial para la IA<br> - Sección 4: Convergencia con Estrategia Digital en IA<br> - Sección 5: Gestión y Ética de Datos Inteligentes<br> - Sección 6: Implementación Empresarial y Mejores Prácticas"},
            {Categoria: ["Frontend"],                                                      Nombre: "La Web desde Cero. Aprende Diseño Web con HTML5 y CSS3",                            Link: "https://ude.my/UC-8ff67f92-29d8-4e08-b4e3-c321da753214/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Preparar el Entorno de Desarrollo<br> - Sección 3: La Web desde Cero: HTML<br> - Sección 4: La Web Moderna: HTML5<br> - Sección 5: HTML5: La Nueva Estructura<br> - Sección 6: HTML5: Viñetas para Texto<br> - Sección 7: HTML5: Atributos<br> - Sección 8: HTML5: Multimedia<br> - Sección 9: HTML5: Novedades en los Inputs<br> - Sección 10: HTML5: La API Canvas<br> - Sección 11: HTML5: La API de Geolocalización<br> - Sección 12: CSS3: Introducción<br> - Sección 13: CSS3: Selectores<br> - Sección 14: CSS3: Unidades de Medida y Colores<br> - Sección 15: CSS3: Box Model<br> - Sección 16: CSS3: Posicionamiento de Contenedores<br> - Sección 17: CSS3: Visualización de Contenedores<br> - Sección 18: CSS3: Más estilos para viñetas HTML<br> - Sección 19: Ejercicios<br> - Sección 20: Proyecto Final<br> - Sección 21: Despedida del curso<br> - Sección 22: BonusExtra"},
            {Categoria: ["Ciberseguridad"],                                                Nombre: "Wordpress Security",                                                                Link: "https://ude.my/UC-d5ee3d75-dbe0-4b95-a7b9-85cf7d66e95e/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introduction<br> - Sección 2: Hackers Perspective"},
            {Categoria: ["Frontend"],                                                      Nombre: "Aprende a Programar desde Cero: Fundamentos de la Web",                             Link: "https://ude.my/UC-40d1e5b7-5f9b-43ce-bc1a-dcf18bf89a81/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al Curso<br> - Sección 2: Introducción a la programación<br> - Sección 3: Introducción a HTML<br> - Sección 4: Introducción a CSS<br> - Sección 5: Fundamentos de programación con JavaScript"},
            {Categoria: ["Backend", "BasesDatos", "ArquitecturaSoftware", "PHP"],          Nombre: "Crea tu propio Blog profesional MVC con PHP POO MySQL",                             Link: "https://ude.my/UC-ad6e55fa-75ca-4ee2-8982-6efd4bfe9c0a/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Creación de un blog"},
            {Categoria: ["Otros", "Productividad"],                                        Nombre: "Funnel Marketing: Escala tu Proyecto con embudos de ventas",                        Link: "https://ude.my/UC-8b992891-8908-41f2-ab0e-2b8c29c65412/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Tu Primer Funnel<br> - Sección 3: Taller de Clickfunnels (Inglés)<br> - Sección 4: Lo que nadie te comparte... Claves que aprendí trabajando en Clickfunnels<br> - Sección 5: Taller de Clickfunnels traducido al Español<br> - Sección 6: Email Funnels Worlshop (Inglés)<br> - Sección 7: Plantillas y Recursos<br> - Sección 8: Complementos para tu Funnel<br> - Sección 9: Mini Taller de Linkedin<br> - Sección 10: Workshops sobre Funnels"},
            {Categoria: ["Otros", "Productividad", "Herramientas"],                        Nombre: "Email Marketing Efectivo - Automatiza, entrega y vende",                            Link: "https://ude.my/UC-0b7bf270-11c9-4ca7-a229-8b139e03ea79/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: ¿Cómo hacer que tus emails llegan a bandeja de entrada principal?<br> - Sección 3: Workshop Automatización de Email<br> - Sección 4: Workshop Mailchimp"},
            {Categoria: ["Frameworks", "IAGenerativa", "Frontend"],                        Nombre: "Cómo Crear una Página Web Para Amazon Afiliados 2025",                              Link: "https://ude.my/UC-6710376d-3dab-4da1-a7e2-5a42c2de02a3/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso?<br> - Sección 2: Pasos para crear tu página web para Amazon Afiliados<br> - Sección 3: Paso 1: Obtener un dominio y hosting<br> - Sección 4: Paso 2: Instalar WordPress y el certificado SSL<br> - Sección 5: Crea un logotipo para tu página web<br> - Sección 6: Paso 3: Personalizar el diseño de tu página web<br> - Sección 7: Paso 4: Crear artículos con Inteligencia Artificial"},
            {Categoria: ["Frameworks", "IAGenerativa", "Frontend"],                        Nombre: "Amazon Afiliados: Cómo Crear una Página Web de Nicho 2025",                         Link: "https://ude.my/UC-7b17e4a9-d7c3-4539-8467-90167f06f8ad/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso?<br> - Sección 2: Pasos para crear tu página web de nicho para Amazon Afiliados<br> - Sección 3: Paso 1: Obtener un dominio y hosting<br> - Sección 4: Paso 2: Instalar WordPress y el certificado SSL<br> - Sección 5: Paso 3: Crear artículos con Inteligencia Artificial<br> - Sección 6: Paso 4: Mostrar productos de Amazon en tu página web"},
            {Categoria: ["Frameworks", "Frontend"],                                        Nombre: "Cómo Crear una Página Web Para una Agencia de Viajes",                              Link: "https://ude.my/UC-a9bbc787-5fe2-41dc-9e19-3c14e6b7e23b/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso?<br> - Sección 2: Obtener un dominio y hosting<br> - Sección 3: Instalar una plantilla para tu página web de agencia de viajes<br> - Sección 4: Funcionalidades del plugin WP Travel Engine<br> - Sección 5: Personalizar el diseño de tu página web"},
            {Categoria: ["Frameworks", "UXUI"],                                            Nombre: "Curso de Blocksy: El Mejor Tema Gratis Para WordPress",                             Link: "https://ude.my/UC-f89bcb5f-b018-4f82-9a22-58b6d3e72997/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso?<br> - Sección 2: Obtener un dominio y hosting<br> - Sección 3: Instalar el Tema Blocksy<br> - Opciones de personalización del Tema Blocksy en su versión gratuita<br> - Sección 5: Opciones de personalización del Tema Blocksy en su versión premium"},
            {Categoria: ["Frameworks", "CloudComputing"],                                  Nombre: "Cómo Crear una Página Web con WordPress y Cloudways",                               Link: "https://ude.my/UC-53a8965e-770a-4328-a9e6-b500b1cd28f2/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso?<br> - Sección 2: Crear una cuenta gratis en Cloudways<br> - Sección 3: Crear un servidor e instalar WordPress en Cloudways<br> - Sección 4: Personalizar el diseño de tu página web<br> - Sección 5: Configuraciones de dominio en Cloudways<br> - Sección 6: Configuraciones SEO para tu página web"},
            {Categoria: ["Herramientas", "Productividad"],                                 Nombre: "Crea Correos Corporativos con Dominio Propio en Gmail 2025",                        Link: "https://ude.my/UC-dcae6e5a-2b52-42aa-8747-6eddea8bcc2f/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿QUÉ APRENDERÁS EN EL CURSO?<br> - Sección 2: PASOS PARA CREAR CORREOS CORPORATIVOS CON DOMINIO PROPIO En GMAIL<br> - Sección 3: PASO 1: OBTENER UN DOMINIO Y HOSTING<br> - Sección 4: PASO 2: CONECTAR EL DOMINIO AL PLAN DE HOSTING<br> - Sección 5: PASO 3: CREAR UNA CUENTA DE CORREO CORPORATIVA<br> - Sección 6: PASO 4: CONFIGURAR EL CORREO CORPORATIVO EN GMAIL"},
            {Categoria: ["Productividad", "Otros"],                                        Nombre: "Optimiza tu perfil de Linkedin para el éxito",                                      Link: "https://ude.my/UC-50f20d7e-9414-4e2a-996a-6b6919787c47/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Optimizar perfil de Linkedin<br> - Sección 3: Aumentar audiencia con conexiones adecuadas<br> - Sección 4: Contenido de valor en LinkedIn<br> - Sección 5: Creación de contenido"},
            {Categoria: ["IAGenerativa", "Ciberseguridad", "Otros"],                       Nombre: "Salud Digital : Avances y desafíos en un mundo con IA",                             Link: "https://ude.my/UC-dd84ec83-0feb-40a1-bac8-51cfa7aaf7c4/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Módulo 1: Introducción a la Salud Digital<br> - Sección 3: Módulo 2: El Rol de la Tecnología en la Salud<br> - Sección 4: Módulo 3: Inteligencia Artificial en la Salud: Lo Que Necesitas Saber<br> - Sección 5: Módulo 4: Ciberseguridad: Protegiendo Nuestra Información de Salud<br> - Sección 6: Módulo 5: La Inclusión en la Salud Digital<br> - Sección 7: Módulo 6: Beneficios y Desafíos de la Salud Digital para Todos<br> - Sección 8: Módulo 7: Cómo Involucrarse en la Salud Digital<br> - Sección 9: Módulo 8: El Futuro de la Salud con la Inteligencia Artificial<br> - Sección 10: Módulo 9: Empoderamiento a Través de la Salud Digital<br> - Sección 11: Módulo Extra"},
            {Categoria: ["SistemasOperativos", "Otros"],                                   Nombre: "Computación Básica para MacOS y Windows",                                           Link: "https://ude.my/UC-1f5cca49-3b23-4b84-8b68-899fa1a2954e/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Fundamentos de la Computación<br> - Sección 2: Introducción a Microsoft Windows<br> - Sección 3: Introducción a MacOS<br> - Sección 4: Gestión de Archivos y Organización<br> - Sección 5: Internet y Navegación Web"},
            {Categoria: ["AgentesIA", "IAGenerativa"],                                     Nombre: "Bootcamp de Agentes de IA: Crea Chatbots Inteligentes (AI)",                        Link: "https://ude.my/UC-2a9a5dc3-e525-4b96-b8e4-0e05f1195ce3/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Día 1: Introducción a Agentes de IA - Curso Práctico<br> - Sección 2: Día 2: Creación de un Asistente Personal de IA - Curso Práctico de Agentes IA<br> - Sección 3: Día 3: Agente de Web Scraping Potenciado por IA- Curso Práctico de Agentes IA<br> - Sección 4: Día 4: Lector de Documentos y Bot de Preguntas y Respuestas Potenciado por IA"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Curso de Base de Datos Firebird",                                                   Link: "https://ude.my/UC-e8a608f2-7295-4983-8fdd-faa6d9d4fc9f/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Descarga e Instalación<br> - Sección 2: Creación de Usuario<br> - Sección 3: Gestión de Base de Datos y Tablas<br> - Sección 4: Proceso CRUD<br> - Sección 5: Operadores<br> - Sección 6: Funciones<br> - Sección 7: Creación de Vistas<br> - Sección 8: Relaciones de datos de Tablas"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Entrenamiento de Base de Datos Microsoft SQL Server",                               Link: "https://ude.my/UC-c6d0330e-20ca-424a-ab88-0c98d2f2e924/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Entrenamiento de Base de Datos Microsoft SQL Server"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Curso de Base de Datos Oracle Database",                                            Link: "https://ude.my/UC-d128054f-44b0-487a-85f3-2a9c8b98e82a/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Descarga e Instalación de Oracle Database<br> - Sección 2: Crear Usuario para Sesión en Oracle Database<br> - Sección 3: Tablas de Datos<br> - Sección 4: Registros en Tablas<br> - Sección 5: Operadores en Oracle Database<br> - Sección 6: Guardar Cambios en Oracle<br> - Sección 7: Tipos de Funciones<br> - Sección 8: Generando cambios a las Tablas<br> - Sección 9: Relaciones de Datos de Tablas<br> - Sección 10: Procesos Order By y Cláusula WHERE<br> - Sección 11: Crear Vistas<br> - Sección 12: Agrupamiento de datos de Tablas<br> - Sección 13: Procedimientos Almacenados<br> - Sección 14: Funciones definidas por el usuario<br> - Sección 15: Final del Curso"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Curso SQL: De Principiante a Avanzado",                                             Link: "https://ude.my/UC-c067c969-f488-45db-98e1-d39dddf861e8/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Cómo está formado el curso?<br> - Sección 2: Parte 1: Introducción a SQL y Bases de Datos Relacionales<br> - Sección 3: Parte 1: Operaciones Básicas con SQL<br> - Sección 4: Parte 1: Operadores y Filtrado Avanzado<br> - Sección 5: Parte 1: Ordenamiento y Limitación de Resultados<br> - Sección 6: Parte 1: Funciones Agregadas y Agrupación de Datos<br> - Sección 7: Parte 1: Relaciones entre Tablas<br> - Sección 8: Trabajo con Fechas<br> - Sección 9: Parte 1: Funciones de Texto<br> - Sección 10: Parte 1: Funciones Matemáticas<br> - Sección 11: Parte 1: Buenas Prácticas y Optimización<br> - Sección 12: Parte 2: Introducción y Instalación<br> - Sección 13: Parte 2: JOINS Avanzados<br> - Sección 14: Parte 2: Subconsultas y CTEs<br> - Sección 15: Parte 2: Funciones Avanzadas<br> - Sección 16: Parte 2: Consultas de Ventana<br> - Sección 17: Parte 2: Manejo Avanzado de Fechas<br> - Sección 18: Parte 2: Optimización de Consultas<br> - Sección 19: Parte 2: Conclusiones<br> - Sección 20: Terminaste"},
            {Categoria: ["IAGenerativa"],                                                  Nombre: "Domina el Poder de ChatGPT y la inteligencia artificial",                           Link: "https://ude.my/UC-6014b376-ec1b-448c-98fa-51c9322f7cf4/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Presentacion<br> - Sección 2: chat GPT<br> - Sección 3: Que mas podemos hacer con IA<br> - Sección 4: Practica<br> - Sección 5: Otras opciones<br> - Sección 6: Extra<br> - Sección 7: Despedida"},
            {Categoria: ["IAGenerativa", "Ofimatica", "BasesDatos"],                       Nombre: "Curso IA Generativa + Prompt Engineering con ChatGPT-4",                            Link: "https://ude.my/UC-ec0f2369-1b4a-4bc0-8316-492cc7cbfa44/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a ChatGPT<br> - Sección 2: Prompt Engineering<br> - Sección 3: IA Generativa con ChatGPT: Marketing<br> - Sección 4: Bard: La IA de Google<br> - Sección 5: Adobe Firefly: Generación y edición de imágenes con IA<br> - Sección 6: Generación de video con IA<br> - Sección 7: IA Generativa con ChatGPT: Funciones y Macros (Microsoft Excel)<br> - Sección 8: IA Generativa con ChatGPT: Programación (SQL)<br> - Sección 9: IA Generativa con ChatGPT: Análisis de datos (Power BI)<br> - Sección 10: Conclusiones"},
            {Categoria: ["IAGenerativa"],                                                  Nombre: "ChatGPT e IA Generativa guía de IA y prompt engineering",                           Link: "https://ude.my/UC-f6fe6baf-a827-4b81-95ab-994712fb2f6c/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Aplicaciones prácticas de ChatGPT<br> - Sección 3: Fundamentos del prompt engineering<br> - Sección 4: Prompt engineering avanzado<br> - Sección 5: Dall-E y la creación de imágenes<br> - Sección 6: Soluciones a las limitaciones de ChatGPT<br> - Sección 7: Funcionalidades útiles<br> - Sección 8: Copilot y Bing<br> - Sección 9: Gemini, Claude, Mistral y otros<br> - Sección 10: Personalización de ChatGPT<br> - Sección 11: Los GPTs<br> - Sección 12: Gestión de API y Playground<br> - Sección 13: Conclusión"},
            {Categoria: ["IAGenerativa", "Productividad", "Ciberseguridad"],               Nombre: "Inteligencia Artificial  Empodera tu Futuro Laboral",                               Link: "https://ude.my/UC-0e65fd69-629b-4abe-b8cb-e52871e45126/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Módulo 1. Fundamentos de la Inteligencia Artificial<br> - Sección 3: Módulo 2. Impacto de la IA en el empleo<br> - Sección 4: Módulo 3. Trabajos emergentes impulsados por la IA<br> - Sección 5: Módulo 4. Desarrollo de Habilidades Complementarias a la IA<br> - Sección 6: Módulo 5. Adaptación Profesional y Reconversión en la Era de la IA<br> - Sección 7: Módulo 6. - Ética, responsabilidad y ciberseguridad en la Era de la IA<br> - Sección 8: Módulo Extra. - Recursos Adicionales"},
            {Categoria: ["AgentesIA", "IAGenerativa", "Frameworks"],                       Nombre: "ChatBot de IA para Wordpress: Para Principiantes y Avanzados",                      Link: "https://ude.my/UC-6d60377d-539a-4535-a274-a87a1e801718/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Instalando el Chatbot de IA en Wordpress<br> - Sección 3: Configurando el Chatbot de IA<br> - Sección 4: Creando una cuenta y API Key en OpenAI<br> - Sección 5: Entrenando un modelo de IA personalizado<br> - Sección 6: Creando una base de datos de conocimiento para Chatbots<br> - Sección 7: Estadísticas y límites de uso (Funciones Avanzada)<br> - Sección 8: Clase Extra"},
            {Categoria: ["IAGenerativa", "Productividad"],                                 Nombre: "Guía ChatGPT: Cómo ganar dinero en línea usando ChatGPT",                           Link: "https://ude.my/UC-b491e969-922d-42df-bfcc-aa89010f6ef2/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción al curso y conceptos básicos de ChatGPT<br> - Sección 2: Generación de ideas de negocio con ChatGPT<br> - Sección 3: Creación de contenido con ChatGPT para blogs y redes sociales<br> - Sección 4: Ofreciendo servicios de redacción y edición<br> - Sección 5: Monetización de contenido digital<br> - Sección 6: Creación de productos digitales con ChatGPT<br> - Sección 7: Ofrecer consultorías y asesorías en línea<br> - Sección 8: Marketing de afiliación con ayuda de ChatGPT<br> - Sección 9: Generación de leads y ventas en línea<br> - Sección 10: Gestión de redes sociales con ChatGPT<br> - Sección 11: Automatización de tareas con ChatGPT<br> - Sección 12: Consejos avanzados y cierre del curso"},
            {Categoria: ["Otros", "Metodologias"],                                         Nombre: "Desarrolla la Lógica de Programación con FlujoGramas",                              Link: "https://ude.my/UC-33d3e7c3-071a-43d8-8183-961a702b696e/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Introducción al curso<br> - Sección 3: Aprendiendo de los Flujogramas<br> - Sección 4: Ejercicios<br> - Sección 5: Despedida del curso<br> - Sección 6: Bonus extra"},
            {Categoria: ["DevOps", "Metodologias", "Herramientas"],                        Nombre: "Jira: Gestiona proyectos Corporativos de forma Ágil",                               Link: "https://ude.my/UC-85f308d3-db14-4d22-b60f-7fcc911350f5/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el curso<br> - Sección 2: Introducción<br> - Sección 3: Primeros pasos en Jira<br> - Sección 4: Profundizamos en la Gestión de Proyectos con Jira<br> - Sección 5: Realizamos búsquedas en Jira<br> - Sección 6: Config avanzadas: Paneles (Dashboards), Tarjetas, Gráficos y Hojas de ruta<br> - Sección 7: Despedida<br> - Sección 8: Bonus extra"},
            {Categoria: ["Backend", "ArquitecturaSoftware", "PHP"],                        Nombre: "PHP MVC: Aprende Como Funcionan los Sitios Web Modernos",                           Link: "https://ude.my/UC-23214581-d05c-4606-bd11-faa0d62f98f4/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción: Conceptos de POO y Herramientas a utilizar<br> - Sección 2: Programación Orientada a Objetos con PHP<br> - Sección 3: Configuraciones previas necesarias<br> - Sección 4: MVC: Entendiendo el Patrón Modelo Vista Controlador<br> - Sección 5: MVC: Conceptos más avanzados<br> - Sección 6: Mejorando el manejo de Rutas<br> - Sección 7: Frameworks en PHP con Patrón MVC."},
            {Categoria: ["Backend", "BasesDatos", "Frontend", "PHP"],                      Nombre: "Ecommerce Fullstack con PHP y MySQL - Tienda Online",                               Link: "https://ude.my/UC-616c5aa6-3102-4b16-8d60-4c97510e29c4/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a la pagina de la tienda<br> - Sección 2: Creando un slide de ofertas<br> - Sección 3: Pagina de inicio<br> - Sección 4: Pagina de productos y busquedas<br> - Sección 5: Pagina detalles producto<br> - Sección 6: Administración de los usuarios<br> - Sección 7: Carrito de compra y pasarela de pago<br> - Sección 8: Creando el backend de la tienda<br> - Sección 9: Backend parte 1<br> - Sección 10: Backend parte 2<br> - Sección 11: Backend parte 3"},
            {Categoria: ["Frontend", "Backend", "BasesDatos", "Frameworks", "PHP"],        Nombre: "Programación Web desde 0 con PHP 8, Mysql, Laravel y Symfony",                      Link: "https://ude.my/UC-ad525bb6-735b-4eaf-acb2-7d262a5f6d99/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Sobre el Curso<br> - Sección 2: Día 1: Preparamos el entorno de trabajo. (30 Minutos)<br> - Sección 3: Día 1: Iniciamos con HTML (30 minutos)<br> - Sección 4: Día 2: Etiquetas y cierre de tema HTML<br> - Sección 5: Dia 3: Introducción HTML5<br> - Sección 6: Día 3: HTML5, la Nueva Estructura<br> - Sección 7: Día 4: HTML5. Etiquetas para Texto<br> - Sección 8: Día 4: Atributos de HTML<br> - Sección 9: Día 5: HTML5. Novedades en los Inputs<br> - Sección 10: Día 5: La API de Geolocalización<br> - Sección 11: Día 6: Multimedia de HTML5<br> - Sección 12: Día 6: La API Canvas<br> - Sección 13: Día 7: CSS<br> - Sección 14: Día 8: Selectores CSS<br> - Sección 15: Día 9: CSS3. Unidades de Medida y Colores<br> - Sección 16: Día 10: CSS3. Box Model<br> - Sección 17: Día 11: CSS3. Posicionamiento de Contenedores<br> - Sección 18: Día 11: CSS3. Visualización de Contenedores<br> - Sección 19: Día 12: CSS3. Más Estilos para viñetas HTML5 (Parte 1)<br> - Sección 20: Día 13: Más Estilos para Viñetas HTML5 (Parte 2)<br> - Sección 21: Día 14: Ejercicios para Prácticar HTML5 y CSS3 (Parte 1)<br> - Sección 22: Día 15: Ejercicios para Prácticar HTML5 y CSS3 (Parte 2)<br> - Sección 23: Día 16: Proyecto HTML y CSS<br> - Sección 24: Día 17: Proyecto HTML y CSS<br> - Sección 25: Día 18: Proyecto HTML y CSS<br> - Sección 26: Proyecto Boostrap + HTML Y CSS3<br> - Sección 27: Día 19: Iniciamos PHP8<br> - Sección 28: Día 20: Primeros Pasos en PHP8<br> - Sección 29: Día 21: PHP8, Sentencias y Ciclos<br> - Sección 30: Día 22: Bucles en PHP8<br> - Sección 31: Día 23: Continue y Strings<br> - Sección 32: Día 24: Arrays en PHP8<br> - Sección 33: Día 25: Funciones en PHP8<br> - Sección 34: Día 26: POO (Programación orientada a objetos) de PHP8<br> - Sección 35: Día 27: Herencia y Polimorfismo en PHP8<br> - Sección 36: Día 28: Elementos extra de POO<br> - Sección 37: Día 29: Proyecto con HTML5, CSS3 y PHP8<br> - Sección 38: Día 30: Fundamentos Básicos de MySQL<br> - Sección 39: Día 31: Fundamentos Básicos de MySQL (Parte 2)<br> - Sección 40: Primer Proyecto!!!Proyecto Muestra de datos en una tabla HTML<br> - Sección 41: Día 32: Proyecto PHP y MySQL. Creando una web desde cero<br> - Sección 42: Día 33: Proyecto PHP y MySQL. Creando una web desde cero<br> - Sección 43: Día 34: Proyecto PHP y MySQL. Creando una web desde cero<br> - Sección 44: Día 35: Proyecto PHP y MySQL. Creando una web desde cero<br> - Sección 45: Día 36: Proyecto PHP y MySQL. Creando una web desde cero<br> - Sección 46: Día 37: Proyecto PHP y MySQL. Creando una web desde cero<br> - Sección 47: Día 38: Proyecto Extra (Roles en una pagina web)<br> - Sección 48: Día 39: Laravel (Introducción + Instalación)<br> - Sección 49: Día 39: Rutas Laravel<br> - Sección 50: Día 39: Controladores en Laravel<br> - Sección 51: Día 40: Vistas en Laravel<br> - Sección 52: Día 41: Base de datos y migraciones en Laravel8<br> - Sección 53: Día 42: Eloquent<br> - Sección 54: Día 43: Editando datos en tablas en Laravel8<br> - Sección 55: Día 44: Editando Datos en Tablas de Laravel8 (Parte 2)<br> - Sección 56: Día 45: Proyecto CRUD Laravel 8<br> - Sección 57: Día 46: Proyecto CRUD Laravel 8<br> - Sección 58: Día 47: Proyecto CRUD Laravel 8<br> - Sección 59: Día 48: Symfony 5 Introducción + instalación<br> - Sección 60: Día 48: Symfony<br> - Sección 61: Proyecto web symfony<br> - Sección 62: Despedida<br> - Sección 63: Bonus Extra"},
            {Categoria: ["Backend", "BasesDatos", "ArquitecturaSoftware", "PHP"],          Nombre: "Aprende a crear un Sistema Punto de Venta con PHP, MVC, POO",                       Link: "https://ude.my/UC-f589e835-1a87-42ac-9d92-c8d0e78f1bb9/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: modelo vista controlador<br> - Sección 3: módulo usuarios<br> - Sección 4: módulo categorías<br> - Sección 5: módulo productos<br> - Sección 6: módulo clientes<br> - Sección 7: módulo ventas<br> - Sección 8: módulo reporte y estadistica"},
            {Categoria: ["Backend", "BasesDatos", "PHP"],                                  Nombre: "Desarrolla Sistemas POS en PHP 8 de Inventarios y Ventas",                          Link: "https://ude.my/UC-f1b64d3f-05a7-4669-baef-da06ddb42009/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Gestor usuarios<br> - Sección 3: Gestor de categorías<br> - Sección 4: Gestor de los productos<br> - Sección 5: Gestor clientes<br> - Sección 6: Gestor de las ventas<br> - Sección 7: Gestor de reportes estadisticos"},
            {Categoria: ["Backend", "Frontend", "BasesDatos", "PHP"],                      Nombre: "Crea un Sistema de Compra y Venta con PHP, JS y MYSQL",                             Link: "https://ude.my/UC-b7cc4916-ba6a-48d8-9f4d-e5ebca246326/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción"},
            {Categoria: ["Backend", "Frontend", "ArquitecturaSoftware", "PHP"],            Nombre: "Curso de PHP y MVC : Construye proyectos web desde cero",                           Link: "https://ude.my/UC-baa07b1b-feed-4a25-a5a1-45f2b513f108/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Desarrollo del Frontend CMS<br> - Sección 3: Desarrollo del Backend Admin<br> - Sección 4: Gestor Grupos<br> - Sección 5: Gestor Perfiles<br> - Sección 6: Gestor Categorías<br> - Sección 7: Gestor Anuncios<br> - Sección 8: Login y Sessiones de Usuario"},
            {Categoria: ["Backend", "Frameworks", "PHP"],                                  Nombre: "Master en PHP Desde 0 hasta Desarrollar Sistemas Completos",                        Link: "https://ude.my/UC-57684260-1f10-46d9-b5ed-58a530beee7f/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Convertidor de Longitud<br> - Sección 3: Crea una Api REST FULL completa<br> - Sección 4: Creación de un Blog<br> - Sección 5: Framework Laravel"},
            {Categoria: ["Backend", "ArquitecturaSoftware", "PHP"],                        Nombre: "PHP Masterclass Desarrollo de Proyectos Avanzados y Completo",                      Link: "https://ude.my/UC-a352f86c-4080-4824-8fef-749ee2a7d045/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: PROYECTO 1 : Crea una Api REST FULL completa con PHP NATIVO<br> - Sección 2: PROYECTO 2: Curso PHP Proyecto web usuarios y roles Patrón<br> - Sección 3: Desarrolla en PHP un Poderoso CMS para enlaces de WSP<br> - Sección 4: Desarrolla un sistema web POS desde cero con PHP NATIVO"},
            {Categoria: ["Backend", "BasesDatos", "PHP"],                                  Nombre: "Desarrollo Web con PHP y MariaDB: Desde los Fundamentos",                           Link: "https://ude.my/UC-4a4bfa79-6cf5-4182-903e-f0adcfac9211/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Comenzamos<br> - Sección 3: Avanzamos<br> - Sección 4: Ejercicios"},
            {Categoria: ["Backend", "ArquitecturaSoftware", "PHP"],                        Nombre: "Curso PHP Proyecto web usuarios y roles Patrón mvc",                                Link: "https://ude.my/UC-1684be43-bae1-4e31-b979-2afa7a558f9d/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: gestor usuarios<br> - Sección 3: gestor roles<br> - Sección 4: sessiones y variables de session"},
            {Categoria: ["Backend", "Frontend", "ArquitecturaSoftware", "PHP"],            Nombre: "Desarrollo de Sistemas Ganaderos bajo el Paradigma MVC",                            Link: "https://ude.my/UC-9047a7c4-85a0-4319-a727-23dee48838ac/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Bonus curso de JQUERY"},
            {Categoria: ["Backend", "Frameworks", "PHP"],                                  Nombre: "Desarrollo de un Sistema tipo Instagram con Laravel 9",                             Link: "https://ude.my/UC-ff83f5b7-c814-41ba-aca6-29ce40bb8760/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: registro y login de usuario<br> - Sección 3: Cerrar sesión y directivas para utilizarse en templates<br> - Sección 4: Creando el Muro<br> - Sección 5: Creando publicaciones"},
            {Categoria: ["Backend", "PHP"],                                                Nombre: "Desarrolla un sistema web POS desde cero con PHP NATIVO",                           Link: "https://ude.my/UC-cbb6e1ed-49ae-4a68-b5e2-b5bbe0e6aa3b/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Gestor Categorías<br> - Sección 2: Gestor Artículos<br> - Sección 3: Gestor Personas<br> - Sección 3: Gestor Usuarios<br> - Sección 5: Gestor Ingresos"},
            {Categoria: ["Backend", "Frontend", "PHP"],                                    Nombre: "JavaScript + Php + Fuentes de POS gratis",                                          Link: "https://ude.my/UC-80cd5e36-3fec-4f1e-ae37-0068d70e9194/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Ventajas de tomar este curso y las herramientas a utilizar<br> - Sección 3: Instalación y configuración del software AppServ<br> - Sección 4: Servidor Web<br> - Sección 5: JavaScript<br> - Sección 6: Estructura de sitio web, carpetas y archivos; Primer programa de JavaScript<br> - Sección 7: Sintaxis de JavaScript<br> - Sección 8: Funciones<br> - Sección 9: Acceder a los valores de los elementos<br> - Sección 10: Presentación de taller de fin de curso<br> - Sección 11: Desarrollo del proyecto de fin de curso"},
            {Categoria: ["Backend", "BasesDatos", "PHP"],                                  Nombre: "Curso básico de PHP",                                                               Link: "https://ude.my/UC-f5309172-12af-49b3-b7ee-4c96ec431bd6/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Entorno de desarrollo<br> - Sección 3: Introducción a PHP<br> - Sección 4: Variables y tipos de datos<br> - Sección 5: Operadores<br> - Sección 6: Sentencias condicionales<br> - Sección 7: Ciclos o Bucles<br> - Sección 8: Arrays<br> - Sección 9: Funciones<br> - Sección 10: Cookies<br> - Sección 11: Formularios<br> - Sección 12: Sesiones<br> - Sección 13: Conexión con MYSQL"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Curso de Base de Datos PostgreSQL Server",                                          Link: "https://ude.my/UC-45774881-1be3-487a-9207-5a308210acae/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción"},
            {Categoria: ["BasesDatos", "Python"],                                          Nombre: "Curso de SQLite con Python",                                                        Link: "https://ude.my/UC-0cef04d7-11a2-4bc5-8cd1-b43068301cd9/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Entrando en materia <br> - Sección 3: Practica"},
            {Categoria: ["BasesDatos", "SistemasOperativos"],                              Nombre: "SQL: Desde cero para principiantes (Linux)",                                        Link: "https://ude.my/UC-81a85e3c-e893-4d54-97e5-975686f44813/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Conceptos básicos de SQL <br> - Sección 3: Diseño de base de datos <br> - Sección 4: Consultas Avanzadas <br> - Sección 5: Termino del curso"},
            {Categoria: ["BasesDatos", "IAGenerativa"],                                    Nombre: "Curso SQL - Consultas en SQL para principiantes + ChatGPT",                         Link: "https://ude.my/UC-867086af-e299-48e1-b056-d88759beda78/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a MySQL y la sintaxis básica de consultas <br> - Sección 2: Consultas básicas <br> - Sección 3: Filtrando resultados de la consulta <br> - Sección 4: Limitando y ordenando resultados <br> - Sección 5: Trabajando con funciones de agregación <br> - Sección 6: Unión de tablas <br> - Sección 7: Consultas avanzadas <br> - Sección 8: Ejercicios de codificación <br> - Sección 9: Optimización de consultas <br> - Sección 10: Creación y consulta de bases de datos con ChatGPT <br> - Sección 11: Terminaste"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Curso de Base de Datos MySQL Server",                                               Link: "https://ude.my/UC-2a0e5fb6-3aa4-4f0f-a00b-0a8873e68514/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Descarga e Instalación de MySQL Server <br> - Sección 3: Desarrollo del Entorno de trabajo en MySQL Workbench <br> - Sección 4: Desarrollo de nuestra Base de Datos, Tablas, Vistas, Procedimientos Almacenados <br> - Sección 5: Mantenimiento de datos a las tablas de MySQL <br> - Sección 6: Operadores y Funciones <br> - Sección 7: Creación de Vistas <br> - Sección 8: Trabajaremos con mayor detalle la Sentencia SQL SELECT <br> - Sección 9: Procedimientoa Almacenados <br> - Sección 10: Funciones <br> - Sección 11: Triggers"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Curso Intensivo de MySQL: Aprende SQL desde Cero a Experto",                        Link: "https://ude.my/UC-ec84eb8f-41da-481d-a4e6-990e981aec9c/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Creando nuestra base de datos SQL <br> - Sección 3: Práctica Número 1 <br> - Sección 4: Práctica Número 2 <br> - Sección 5: Práctica Número 3 Red Social <br> - Sección 6: Práctica Número 4 bdparking"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "SQLite - Aprende bases de datos SQL en tiempo record",                              Link: "https://ude.my/UC-4a3a5126-a0d0-4471-90fa-55cf63401ed1/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Lenguaje SQL parte 1 <br> - Sección 3: Lenguaje SQL parte 2 <br> - Sección 4: Lenguaje SQL parte 3 <br> - Sección 5: Lenguaje SQL parte 4 <br> - Sección 6: Funciones <br> - Sección 7: Retos"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Curso de Base de Datos MariaDB Server",                                             Link: "https://ude.my/UC-4b74f306-08c1-4d15-9528-0aa7886f331b/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Desarrollo del Entorno de trabajo en Heidi SQL <br> - Sección 3: Desarrollo de nuestra Base de Datos, Tablas y Vistas <br> - Sección 4: Operadores <br> - Sección 5: Funciones <br> - Sección 6: Vistas <br> - Sección 7: Cláusula WHERE en sentencia SQL <br> - Sección 8: Sentencia SQL SELECT aplicando más detalles <br> - Sección 9: Procedimientos Almacenados <br> - Sección 10: Crear Funciones <br> - Sección 11: Crear Disparadores o Triggers"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "SQL: Consultas básicas a complejas",                                                Link: "https://ude.my/UC-c067c969-f488-45db-98e1-d39dddf861e8/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: SELECT, DISTINCT, ORDER BY <br> - Sección 3: WHERE <br> - Sección 4: AND, OR, NOT <br> - Sección 5: IN <br> - Sección 6: BETWEEN <br> - Sección 7: LIKE <br> - Sección 8: INNER JOIN, LEFT JOIN, RIGHT JOIN <br> - Sección 9: COUNT, AVG, SUM, MAX, MIN <br> - Sección 10: GROUP BY <br> - Sección 11: HAVING <br> - Sección 12: Funciones útiles <br> - Sección 13: CASE <br> - Sección 14: SUBQUERIES <br> - Sección 15: VIEWS <br> - Sección 16: Consultas Multitablas <br> - Sección 17: INSERT INTO <br> - Sección 18: UPDATE <br> - Sección 19: ALTER TABLE <br> - Sección 20: Ejercicios Complementarios <br> - Sección 21: Terminaste"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "SQL: Creación de Bases de Datos (De cero a profesional)",                           Link: "https://ude.my/UC-2c20bbd0-2f57-4d21-9f08-d5eecaf383fe/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Lenguaje de definición de los datos <br> - Sección 3: Alter Table <br> - Sección 4: Lenguaje de manipulación de los datos <br> - Sección 5: Diseño de una base de datos <br> - Sección 6: Caso Practico: Base de datos de un cine <br> - Sección 7: Terminaste"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Curso de Base de Datos SQLite",                                                     Link: "https://ude.my/UC-cbb62c00-9625-4188-a589-6e7ed86ebf74/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción"},
            {Categoria: ["Backend", "BasesDatos", "PHP"],                                  Nombre: "API REST con PHP y MYSQL",                                                          Link: "https://ude.my/UC-2e482ea0-050a-41a6-b83e-74165ce7ca76/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: creando nuestra api"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Aprende SQL desde cero: ¡Curso con mas de 50 ejercicios! 2",                        Link: "https://ude.my/UC-2add6f57-7190-4bc8-8ea5-b1f085a86ec4/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Funciones útiles <br> - Sección 3: INSERT INTO <br> - Sección 4: UPDATE <br> - Sección 5: ALTER TABLE <br> - Sección 6: CASE <br> - Sección 7: Consultas Multitablas <br> - Sección 8: SUBQUERIES <br> - Sección 9: VIEWS <br> - Sección 10: Codigos del curso <br> - Sección 11: Terminaste"},
            {Categoria: ["BasesDatos"],                                                    Nombre: "Curso SQL: Desde cero para principiantes",                                          Link: "https://ude.my/UC-42c39277-cdc9-4f47-b3ee-03eb9d606e06/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Introducción a SQL y Bases de Datos Relacionales <br> - Sección 3: Operaciones Básicas con SQL <br> - Sección 4: Operadores y Filtrado Avanzado <br> - Sección 5: Ordenamiento y Limitación de Resultados <br> - Sección 6: Funciones Agregadas y Agrupación de Datos <br> - Sección 7: Relaciones entre Tablas <br> - Sección 8: Trabajo con Fechas <br> - Sección 9: Funciones de Texto <br> - Sección 10: Funciones Matemáticas <br> - Sección 11: Buenas Prácticas y Optimización <br> - Sección 12: Terminaste"},
            {Categoria: ["Backend", "BasesDatos", "ArquitecturaSoftware", "PHP"],          Nombre: "Arquitectura Web Profesional: PHP y MySQL con MVC",                                 Link: "https://ude.my/UC-fe0bf452-dce8-4387-9e41-652e36483b79/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: MVC Parte 1 <br> - Sección 3: MVC Parte 2"},
            {Categoria: ["Backend"],                                                       Nombre: "Crea una Api REST FULL completa con PHP NATIVO",                                    Link: "https://ude.my/UC-7cdd1dec-cb66-486c-b97e-752b64af7868/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: creando nuestra api rest con php nativo"},
            {Categoria: ["Backend", "Frameworks", "PHP"],                                  Nombre: "Aprende Laravel paso a paso desde cero - De 0 a 100",                               Link: "https://ude.my/UC-ddc69e2a-2b89-4e9f-b473-3452eff4f622/",                       TextLink: "(Ver certificado en Udemy)",            Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Las Rutas <br> - Sección 3: Todo sobre Controladores <br> - Sección 4: Entendiendo los Middleware <br> - Sección 5: Vistas"},
        ]
    },
    {
        Ano: "2024",
        Cursos : [
            {Categoria: ["Ofimatica", "Productividad"],                         Nombre: "Especialista en MS Excel",                                                          Link: "https://ude.my/UC-ad44ae35-6ae2-4165-bece-58c84f7b1221/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: TEMA 00 - INTRODUCCIÓN AL CURSO <br> - Sección 2: TEMA 01 - INTERFAZ Y CONCEPTOS <br> - Sección 3: TEMA 02 - FUNCIONES DEL MOUSE Y EL CURSOR <br> - Sección 4: TEMA 03 - FORMATOS <br> - Sección 5: TEMA 04 - TRABAJAR CON MÚLTIPLES HOJAS EN SIMULTÁNEO <br> - Sección 6: TEMA 05 - TIPOS DE DATOS <br> - Sección 7: TEMA 06 - GRUPO PORTAPAPELES <br> - Sección 8: TEMA 07 - ORDENAR <br> - Sección 9: TEMA 08 - FILTROS <br> - Sección 10: TEMA 09 - OPERADORES <br> - Sección 11: TEMA 10 - ERRORES EN MS EXCEL <br> - Sección 12: TEMA 11 - OPERACIONES MATEMÁTICAS <br> - Sección 13: TEMA 12 - INTRODUCCIÓN A LAS FUNCIONES <br> - Sección 14: TEMA 13 - FUNCIONES AGREGADORAS <br> - Sección 15: TEMA 14 - FUNCIONES MATEMÁTICAS Y ESTADÍSTICAS <br> - Sección 16: TEMA 15 - FUNCIONES DE FECHA Y HORA <br> - Sección 17: TEMA 16 - FUNCIONES DE TEXTO <br> - Sección 18: TEMA 17 - GRÁFICOS <br> - Sección 19: TEMA 18 - HERRAMIENTAS DEL GRUPO ESQUEMA <br> - Sección 20: TEMA 19 - AGREGACIONES ACUMULADAS <br> - Sección 21: TEMA 20 - OPERACIONES LÓGICAS <br> - Sección 22: TEMA 21 - FUNCIÓN SI <br> - Sección 23: TEMA 22 - FUNCIONES BUSCARV Y BUSCARH <br> - Sección 24: TEMA 23 - NOMBRES DEFINIDOS Y TABLAS <br> - Sección 25: TEMA 24 - SIGUIENTES PASOS"},
            {Categoria: ["Ofimatica", "Productividad"],                         Nombre: "Excel Intermedio",                                                                  Link: "https://ude.my/UC-a277a4b7-292d-4ea8-8338-10b1aba15453/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Creación de gráficas básicas <br> - Sección 2: Editar Gráficos <br> - Sección 3: Insertar elementos gráficos <br> - Sección 4: Creación y manejo de las Tablas dinámicas <br> - Sección 5: Protección de las hojas de trabajo <br> - Sección 6: Funciones matemáticas y estadísticas <br> - Sección 7: A manera de conclusión"},
            {Categoria: ["Ofimatica", "Productividad"],                         Nombre: "Curso Taller De Excel Desde Cero Hasta Avanzado",                                   Link: "https://ude.my/UC-df524b9f-9efb-48e9-99d0-942d03749e5f/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Introducción<br> - Capitulo 1<br> - Capitulo 2<br> - Capitulo 3<br> - Capitulo 4<br> - Capitulo 5<br> - Capitulo 6<br> - Capitulo 7<br> - Capitulo 8<br> - Capitulo 9"},
            {Categoria: ["Frontend", "Frameworks"],                             Nombre: "Megacurso de Bootstrap de Cero a Maestro",                                          Link: "https://ude.my/UC-3cfe2fba-853e-460d-938a-86ca06acc107/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Fundamentos <br> - Sección 3: Sistema de Rejilla <br> - Sección 4: Flexbox en Bootstrap <br> - Sección 5: Tipografía <br> - Sección 6: Utilidades <br> - Sección 7: Componentes CSS <br> - Sección 8: Widgets Javascript <br> - Sección 9: Proyecto 1 - Agencia Digital <br> - Sección 10: Proyecto 2 - Admin App <br> - Sección 11: Proyecto 3 - Mi Portafolio <br> - Sección 12: Siguiente Paso"},
            {Categoria: ["Frontend"],                                           Nombre: "Curso completo de HTML y CSS: Aprende Flexbox, Grid y BEM",                         Link: "https://ude.my/UC-d34c39a4-3e79-44b6-a1c7-452bf79ee864/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Primeros pasos en la Web <br> - Sección 3: Introducción a HTML <br> - Sección 4: Estructura de una página <br> - Sección 5: Etiquetas multimedia <br> - Sección 6: Introducción a CSS <br> - Sección 7: Posicionamiento de elementos - Clon de Google <br> - Sección 8: CSS Flexbox - Clon de Yahoo! <br> - Sección 9: Portafolio Perosonal - Proyecto completo desde cero con Flexbox <br> - Sección 10: CSS Grid <br> - Sección 11: CAFETERIA - Proyecto completo desde cero con Grid <br> - Sección 12: Responsive Web Design <br> - Sección 13: Desktop First para proyectos de Portafolio y Cafetería <br> - Sección 14: Landing Page LogiProX - Proyecto completo desde cero con Mobile Firts <br> - Sección 15: Fundamentos de BEM - Proyecto completo usando BEM <br> - Sección 16: Despliegue de Aplicaciones en Netlify"},
            {Categoria: ["Frameworks", "IAGenerativa", "Frontend"],             Nombre: "Máster en Diseño Web Para No Programadores 2024",                                   Link: "https://ude.my/UC-b3ae075c-8126-4e27-820a-2df4e06188e8/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea un sitio web con WordPress y ChatGPT <br> - Sección 2: Crea una tienda online con WordPress y ChatGPT <br> - Sección 3: Crea una blog con WordPress y ChatGPT <br> - Sección 4: Crea tu landing page con WordPress <br> - Sección 5: Crea tu tarjeta de presentación digital con WordPress"},
            {Categoria: ["Frameworks", "IAGenerativa", "Frontend"],             Nombre: "Máster en WordPress 2024, ¡Desde Cero Hasta Experto!",                              Link: "https://ude.my/UC-c1dc9333-805c-4059-a96b-a6defe206213/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea un sitio web con WordPress y ChatGPT <br> - Sección 2: Crea una tienda online con WordPress y ChatGPT <br> - Sección 3: Crea una blog con WordPress y ChatGPT <br> - Sección 4: Crea tu landing page con WordPress <br> - Sección 5: Crea tu tarjeta de presentación digital con WordPress"},
            {Categoria: ["Frameworks", "Frontend"],                             Nombre: "Máster en Elementor 2024, ¡Desde Cero Hasta Experto!",                              Link: "https://ude.my/UC-1e8a60b3-54d0-4445-9a52-576d5295e7ed/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea un sitio web con WordPress and Elementor en su versión gratuita <br> - Sección 2: Crea un sitio web con WordPress and Elementor en su versión PRO"},
            {Categoria: ["Frameworks", "Frontend"],                             Nombre: "Universidad de Elementor Pro, ¡Desde Cero Hasta Experto!",                          Link: "https://ude.my/UC-b28760cd-3e69-4b09-9f9b-581cf2584a58/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea un sitio web con WordPress y Elementor Hosting <br> - Sección 2: Crea un sitio web con WordPress y Elementor Pro"},
            {Categoria: ["Frameworks", "Frontend", "Backend"],                  Nombre: "Máster en Comercio Electrónico con WordPress 2024",                                 Link: "https://ude.my/UC-aaedab27-2fb6-40c2-b89f-424d03dcd17c/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea tu tienda online con WordPress <br> - Sección 2: Crea tu página de ventas con WordPress"},
            {Categoria: ["Frameworks", "Frontend", "Productividad"],            Nombre: "Cómo Crear un Embudo de Ventas con WordPress Desde Cero 2024",                      Link: "https://ude.my/UC-ee6f7568-a011-41aa-989f-7cb06d35b655/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea tu embudo de ventas con WordPress <br> - Sección 2: Crea una página de ventas con WordPress"},
            {Categoria: ["Frameworks", "Frontend", "CloudComputing"],           Nombre: "Cómo Crear una Página web con WordPress y Elementor 2024",                          Link: "https://ude.my/UC-27c63f62-747d-4c36-986b-993b94e397f0/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿QUÉ APRENDERÁS EN ESTE CURSO? <br> - Sección 2: PASO 1: OBTENER UN DOMINIO Y HOSTING <br> - Sección 3: PASO 2: INSTALAR WORDPRESS Y EL CERTIFICADO SSL <br> - Sección 4: CREAR UN LOGOTIPO PARA TU SITIO WEB <br> - Sección 5: PASO 3: PERSONALIZAR EL DISENO DE TU SITIO WEB <br> - Sección 6: PASO 4: ADAPTAR TU SITIO WEB A DISPOSITIVOS MÓVILES <br> - Sección 7: PASO 5: MEJORAR EL DISENO DE TU SITIO WEB CON ELEMENTOR PRO"},
            {Categoria: ["Frameworks", "Frontend", "Herramientas"],             Nombre: "Cómo Crear una Landing Page con WordPress Desde Cero 2024",                         Link: "https://ude.my/UC-fa4dba1f-d8c8-4865-8b41-a4dd7a211f8d/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿QUÉ APRENDERÁS EN ESTE CURSO? <br> - Sección 2: PASOS PARA CREAR UNA LANDING PAGE CON WORDPRESS <br> - Sección 3: PASO 1: OBTENER UN DOMINIO Y HOSTING <br> - Sección 4: PASO 2: INSTALAR WORDPRESS Y EL CERTIFICADO SSL <br> - Sección 5: CREA UN LOGOTIPO PARA TU LANDING PAGE DE WORDPRESS <br> - Sección 6: PASO 3: PERSONALIZAR EL DISENO DE TU LANDING PAGE <br> - Sección 7: PASO 4: INTEGRAR TU LANDING PAGE DE WORDPRESS CON MAILERLITE <br> - Sección 8: PASO 5: MEJORAR EL DISENO DE TU LANDING PAGE CON ELEMENTOR PRO"},
            {Categoria: ["Frameworks", "Frontend"],                             Nombre: "Cómo Crear una Página Web con WordPress y Elementor PRO 2024",                      Link: "https://ude.my/UC-2b996ab7-2037-4061-bd59-456c9dd2fe66/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu sitio web con WordPress y Elementor PRO <br> - Sección 3: Paso 1: Obtener un dominio y hosting <br> - Sección 4: Paso 2: Instalar WordPress y el certificado SSL <br> - Sección 5: Paso 3: Obtener e instalar Elementor PRO <br> - Sección 6: Crea un logotipo para tu sitio web <br> - Sección 7: Paso 4: Crear el sitio web desde cero"},
            {Categoria: ["Frameworks", "CloudComputing"],                       Nombre: "Elementor Hosting: Cómo Crear una Página Web con WordPress",                        Link: "https://ude.my/UC-72255a3a-6228-468d-863b-803b6b6289a4/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu sitio web con WordPress y Elementor Hosting <br> - Sección 3: Paso 1: Contratar un plan de hosting en Elementor <br> - Sección 4: Paso 2: Configurar los ajustes necesarios para tu sitio web <br> - Sección 5: Crea un logotipo para tu sitio web <br> - Sección 6: Paso 3: Personalizar el diseño de tu sitio web con Elementor <br> - Sección 7: Paso 4: Configurar los formularios de tu sitio web"},
            {Categoria: ["Frameworks", "IAGenerativa", "Frontend"],             Nombre: "Elementor IA: Crea una Web con WordPress y Elementor 2024",                         Link: "https://ude.my/UC-03a37fff-71e5-4682-9a8a-a8d6960d4210/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu sitio web con WordPress, Elementor IA y Elementor Pro <br> - Sección 3: Paso 1: Contratar un plan de hosting en Elementor <br> - Sección 4: Crea un logotipo para tu sitio web <br> - Sección 5: Paso 2: Personalizar el diseño de tu sitio web <br> - Sección 6: Paso 3: Generar textos y contenidos con Elementor IA <br> - Sección 7: Paso 4: Configurar los formularios de tu sitio web"},
            {Categoria: ["Frameworks", "Frontend"],                             Nombre: "Elementor Kits: Crea una Página Web con Elementor Pro 2024",                        Link: "https://ude.my/UC-6b6c33cc-49e3-4fd7-be30-d194831f34c9/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu sitio web con WordPress, Elementor Kits y Elementor Pro <br> - Sección 3: Paso 1: Contratar un plan de hosting en Elementor <br> - Sección 4: Paso 2: Instalar una Plantilla de Elementor Kits <br> - Sección 5: Crea un logotipo para tu sitio web <br> - Sección 6: Paso 3: Personalizar el Diseño de tu Sitio Web <br> - Sección 7: Paso 4: Configurar los formularios de tu sitio web"},
            {Categoria: ["Frameworks", "Frontend"],                             Nombre: "Crea una Página Web con Elementor Pro y el Tema Hello 2024",                        Link: "https://ude.my/UC-b8ce9b08-b007-4812-9acf-7b69ecbb1eb5/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu sitio web con Elementor Pro y el Tema Hello <br> - Sección 3: Paso 1: Contratar un plan de hosting en Elementor <br> - Sección 4: Paso 2: Configurar los ajustes necesarios para tu sitio web <br> - Sección 5: Crea un logotipo para tu sitio web <br> - Sección 6: Paso 3: Personalizar el diseño de tu sitio web con Elementor <br> - Sección 7: Paso 4: Configurar los formularios de tu sitio web"},
            {Categoria: ["Metodologias"],                                       Nombre: "Professional Certificate in Agile and SCRUM",                                       Link: "https://ude.my/UC-c8937e80-ed99-4b9f-a9e7-81a13cc25e25/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introduction <br> - Sección 2: Waterfall vs Agile <br> - Sección 3: Agile Manifesto <br> - Sección 4: SCRUM Introduction <br> - Sección 5: SCRUM Theory <br> - Sección 6: SCRUM Values <br> - Sección 7: The SCRUM Team <br> - Sección 8: Scrum Artifacts and Commitments <br> - Sección 9: The Sprint <br> - Sección 10: Scaled Agile Framework (SAFe) <br> - Sección 11: Interactive Part, Next Steps and Answers to Questions"},
            {Categoria: ["IAGenerativa", "Frontend", "Herramientas"],           Nombre: "Cómo Usar el Creador de Sitios Web con IA de Hostinger 2024",                       Link: "https://ude.my/UC-a9d85819-41be-472b-8b02-a86a972faacb/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea una página web con el Creador de Sitios Web con IA de Hostinger <br> - Sección 2: Crea una tienda online con el Creador de Sitios Web con IA de Hostinger"},
            {Categoria: ["IAGenerativa", "Frontend"],                           Nombre: "Máster en Diseño Web con Inteligencia Artificial 2024",                             Link: "https://ude.my/UC-548491ba-6d70-4a37-a350-3d6e3f1ba968/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea tu página web con Inteligencia Artificial <br> - Sección 2: Crea tu blog con Inteligencia Artificial"},
            {Categoria: ["IAGenerativa", "Frontend", "Backend"],                Nombre: "Cómo Crear una Tienda Online con Inteligencia Artificial",                          Link: "https://ude.my/UC-79674aa4-326e-4822-a401-9bb169a898ca/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear una tienda online con Inteligencia Artificial <br> - Sección 3: Paso 1: Obtener un dominio y hosting en Hostinger <br> - Sección 4: Paso 2: Crear tu tienda online con Inteligencia Artificial <br> - Sección 5: Paso 3: Añadir Productos y Configurar los Métodos de Pago <br> - Sección 6: Paso 4: Adaptar la tienda online a dispositivos móviles"},
            {Categoria: ["IAGenerativa", "Frontend"],                           Nombre: "Cómo Crear una Página Web con Inteligencia Artificial 2024",                        Link: "https://ude.my/UC-f7543dbc-2b1f-487c-a973-62f563313d2e/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu sitio web con Inteligencia Artificial <br> - Sección 3: Paso 1: Obtener un dominio y hosting en Hostinger <br> - Sección 4: Paso 2: Crear tu sitio web con Inteligencia Artificial <br> - Sección 5: Paso 3: Personalizar tu sitio web desde cero <br> - Sección 6: Paso 4: Adaptar el sitio web a dispositivos móviles"},
            {Categoria: ["IAGenerativa", "Frontend"],                           Nombre: "Cómo Crear un Blog con Inteligencia Artificial 2024",                               Link: "https://ude.my/UC-bab64970-897a-4bdb-a2e9-c1aa2a4a6dab/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu blog con Inteligencia Artificial <br> - Sección 3: Paso 1: Obtener un dominio y hosting en Hostinger <br> - Sección 4: Paso 2: Crear tu blog con Inteligencia Artificial <br> - Sección 5: Crea un logotipo para tu blog <br> - Sección 6: Paso 3: Crear artículos con Inteligencia Artificial <br> - Sección 7: Paso 4: Personalizar el blog desde cero"},
            {Categoria: ["Backend", "Frameworks", "PHP"],                       Nombre: "Curso de Laravel 9 desde cero + APIs RESTFULL",                                     Link: "https://ude.my/UC-49096c66-ec03-4d1e-bed6-ac07f202f837/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción"},
            {Categoria: ["Frameworks", "Frontend", "Backend"],                  Nombre: "Cómo Crear una Tienda Online con WordPress y WooCommerce",                          Link: "https://ude.my/UC-fdf9a7b2-486b-4133-989c-31d68ef3add5/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿QUÉ APRENDERÁS EN ESTE CURSO? <br> - Sección 2: PASOS PARA CREAR UNA TIENDA ONLINE CON WORDPRESS Y WooCommerce <br> - Sección 3: PASO 1: OBTENER UN DOMINIO Y HOSTING <br> - Sección 4: PASO 2: INSTALAR WORDPRESS Y EL CERTIFICADO SSL <br> - Sección 5: CREA UN LOGOTIPO PARA TU TIENDA ONLINE <br> - Sección 6: PASO 3: PERSONALIZAR EL DISENO DE TU TIENDA ONLINE <br> - Sección 7: PASO 4: AÑADIR PRODUCTOS Y CONFIGURAR LOS MÉTODOS DE PAGO <br> - Sección 8: PASO 5: MEJORAR EL DISENO DE TU TIENDA ONLINE CON ELEMENTOR PRO"},
            {Categoria: ["Frameworks", "Backend", "Frontend"],                  Nombre: "Crea un MarketPlace Multi Vendedor con WordPress y Dokan",                          Link: "https://ude.my/UC-bfc72391-b93c-4719-8511-af66fd205d47/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Obtener un dominio y hosting <br> - Sección 3: Instalar una plantilla para tu Marketplace Multi Vendedor <br> - Sección 4: Instalar Dokan para crear tu Marketplace Multi Vendedor <br> - Sección 5: Crear las tiendas y los productos de tu Marketplace Multi Vendedor <br> - Sección 6: Instalar Dokan Pro para obtener funciones más avanzadas"},
            {Categoria: ["Frameworks", "Frontend", "Backend"],                  Nombre: "Cómo Crear una Tienda Online con WordPress Desde Cero 2024",                        Link: "https://ude.my/UC-fe981e2a-2979-4ec4-8947-2bff4931891d/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿QUÉ APRENDERÁS EN ESTE CURSO? <br> - Sección 2: PASOS PARA CREAR TU TIENDA ONLINE CON WORDPRESS <br> - Sección 3: PASO 1: OBTENER UN DOMINIO Y HOSTING <br> - Sección 4: PASO 2: INSTALAR WORDPRESS Y EL CERTIFICADO SSL <br> - Sección 5: CREA UN LOGOTIPO PARA TU TIENDA ONLINE DE WORDPRESS <br> - Sección 6: PASO 3: PERSONALIZAR EL DISENO DE TU TIENDA ONLINE <br> - Sección 7: PASO 4: AÑADIR PRODUCTOS Y CONFIGURAR LOS MÉTODOS DE PAGO <br> - Sección 8: PASO 5: MEJORAR EL DISENO DE TU TIENDA ONLINE CON ELEMENTOR PRO"},
            {Categoria: ["Herramientas", "Frontend"],                           Nombre: "Construye una tienda en Shopify desde cero",                                        Link: "https://ude.my/UC-94345aed-6a80-45c7-8f45-11f904cffd80/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a Shopify <br> - Sección 2: Panel de control y Configuración <br> - Sección 3: Otros ajustes <br> - Sección 4: Producto e Inventario <br> - Sección 5: Personalización del Tema <br> - Sección 6: Para terminar <br> - Sección 7: BONUS Section - Don't Miss Out"},
            {Categoria: ["Frameworks", "Frontend"],                             Nombre: "Cómo Crear una Página de Ventas Para Hotmart 2024",                                 Link: "https://ude.my/UC-e76f34f6-1b77-466f-9e14-66e3aeb399f4/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear una página de ventas para Hotmart <br> - Sección 3: Paso 1: Obtener un dominio y hosting <br> - Sección 4: Paso 2: Instalar WordPress y el certificado SSL <br> - Sección 5: Paso 3: Importar una página de ventas para tu dominio <br> - Sección 6: Paso 4: Personalizar la Página de Ventas Desde Cero <br> - Sección 7: Paso 5: Mejorar el diseño de tu página de ventas con Elementor PRO"},
            {Categoria: ["Herramientas", "Productividad"],                      Nombre: "Curso Básico de MailerLite: Crea Automatizaciones de Correo",                       Link: "https://ude.my/UC-1c015985-7f5f-4d44-9958-c2ab71089e40/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en este curso? <br> - Sección 2: Crea una cuenta de correo corporativa para registrarte en MailerLite <br> - Sección 3: ¿Qué es el Email Marketing y cómo funciona? <br> - Sección 4: Crea una automatización de correo con MailerLite"},
            {Categoria: ["Herramientas", "Productividad"],                      Nombre: "Cómo Crear una Campaña de Email Marketing Efectiva 2024",                           Link: "https://ude.my/UC-c2ccb2ff-d7db-4e5b-8352-f0534ea445fe/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea campañas de email marketing con Omnisend <br> - Sección 2: Crea campañas de email marketing con MailerLite"},
            {Categoria: ["Frameworks", "Frontend"],                             Nombre: "Cómo Crear una Tarjeta de Presentación Digital con WordPress",                      Link: "https://ude.my/UC-e586ec47-c465-49be-bc5c-8c887cc969f0/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿QUÉ APRENDERÁS EN ESTE CURSO? <br> - Sección 2: PASOS PARA CREAR TU TARJETA DE PRESENTACIÓN DIGITAL <br> - Sección 3: PASO 1: OBTENER UN DOMINIO Y HOSTING <br> - Sección 4: PASO 2: INSTALAR WORDPRESS Y EL CERTIFICADO SSL <br> - Sección 5: PASO 3: PERSONALIZAR EL DISENO DE TU TARJETA DE PRESENTACIÓN DIGITAL <br> - Sección 6: PASO 4: OPTIMIZAR LA TARJETA DE PRESENTACIÓN DIGITAL <br> - Sección 7: PASO 5: MEJORAR EL DISENO DE TU TARJETA DE PRESENTACIÓN CON ELEMENTOR PRO"},
            {Categoria: ["CloudComputing", "Herramientas"],                     Nombre: "Curso de HostGator 2024: El Hosting Ideal Para WordPress",                          Link: "https://ude.my/UC-aeec6a63-6a12-458e-a6da-a7b59449ca1d/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿QUÉ APRENDERÁS EN ESTE CURSO? <br> - Sección 2: OBTÉN UN DOMINIO Y HOSTING EN HOSTGATOR PARA CREAR TU SITIO WEB <br> - Sección 3: INSTALA APLICACIONES PARA TU SITIO WEB EN HOSTGATOR <br> - Sección 4: GESTIONA CUENTAS DE CORREO CORPORATIVAS EN HOSTGATOR <br> - Sección 5: PRINCIPALES FUNCIONES DEL ÁREA DE ADMINISTRACIÓN DE HOSTGATOR"},
            {Categoria: ["CloudComputing", "Frameworks"],                       Nombre: "Migra un Sitio Web de WordPress a otro Dominio o Hosting",                          Link: "https://ude.my/UC-ff3a2a15-856a-4c28-82cb-5ee042becc04/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: OBTÉN UN DOMINIO Y HOSTING PARA MIGRAR TU SITIO WEB DE HOSTING <br> - Sección 2: OPCIÓN 1: MIGRAR TU SITIO WEB CON EL PLUGIN ALL IN ONE WP MIGRATION <br> - Sección 3: OPCIÓN 2: MIGRAR TU SITIO WEB CON EL PLUGIN SITEGROUND MIGRATOR"},
            {Categoria: ["Frameworks", "Productividad"],                        Nombre: "WP Rocket 2024: Mejora la Velocidad de Carga en WordPress",                         Link: "https://ude.my/UC-c38654e3-8d8e-41c2-acad-20f21c280253/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en este curso? <br> - Sección 2: Pasos para mejorar la velocidad de tu sitio web con WP Rocket <br> - Sección 3: Paso 1: Obtener e instalar WP Rocket <br> - Sección 4: Paso 2: Configurar el plugin WP Rocket <br> - Sección 5: Paso 3: Realizar un test de velocidad de tu sitio web <br> - Sección 6: Obtén un hosting y dominio para crear tu sitio web"},
            {Categoria: ["Ofimatica", "Productividad", "Backend"],              Nombre: "Excel VBA para principiantes: Aprenda Excel VBA paso a paso",                       Link: "https://ude.my/UC-2f98fc14-095c-40ab-bc9c-f9524e961e07/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Para comenzar <br> - Sección 2: Variables de programación de VBA <br> - Sección 3: Lógica condicional <br> - Sección 4: Cadenas y funciones de cadena <br> - Sección 5: Bucles de programación <br> - Sección 6: Programación de matrices <br> - Sección 7: Subs y funciones <br> - Sección 8: BONUS Section - Don't Miss Out"},
            {Categoria: ["Otros", "Productividad"],                             Nombre: "Los secretos de los líderes más exitosos del mundo",                                Link: "https://ude.my/UC-e3f13a70-345f-4a32-b455-7f180677714f/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Cómo hacer el entrenamiento <br> - Sección 3: Herramientas, estrategias y técnicas de liderazgo <br> - Sección 4: Habilidades de liderazgo <br> - Sección 5: Reflexiones finales sobre el liderazgo"},
            {Categoria: ["Otros", "Productividad"],                             Nombre: "Liderazgo efectivo: Acelera tu crecimiento laboral",                                Link: "https://ude.my/UC-28ee84c3-3e66-429f-ac20-623314fb22b0/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Módulo 1 - Pensamiento Crítico <br> - Sección 3: Módulo 2 - Gestión Efectiva de Reuniones de Trabajo <br> - Sección 4: Módulo 3 - Reporte ejecutivo de avance de trabajo <br> - Sección 5: Módulo 4 - Toma de decisiones estratégicas <br> - Sección 6: Módulo 5 - Etiqueta de Correo Electrónico y Comunicación Efectiva <br> - Sección 7: Módulo 6 - Delegación efectiva de tareas <br> - Sección 8: Módulo 7 - Comunicación clara y oportuna <br> - Sección 9: Módulo Extra"},
            {Categoria: ["Ofimatica", "BusinessIntelligence", "CienciaDatos"],  Nombre: "Modela Datos en MS EXCEL con POWER PIVOT!",                                         Link: "https://ude.my/UC-a1529ab0-4c22-45ac-902f-7779943b4001/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Bienvenido a Power Pivot <br> - Sección 3: Fuentes de Datos <br> - Sección 4: Modelo de Datos <br> - Sección 5: Cálculos con Power pivot <br> - Sección 6: Análisis de Datos <br> - Sección 7: Clase Extra!"},
            {Categoria: ["Frameworks", "IAGenerativa", "Frontend"],             Nombre: "Máster en WordPress y ChatGPT, ¡Desde Cero Hasta Experto!",                         Link: "https://ude.my/UC-74797228-0213-49c6-b39a-a8332dfe517c/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea un sitio web con WordPress y ChatGPT <br> - Sección 2: Crea una tienda online con WordPress y ChatGPT <br> - Sección 3: Crea una blog con WordPress y ChatGPT"},
            {Categoria: ["Frameworks", "IAGenerativa", "Backend"],              Nombre: "Cómo Crear una Tienda Online con WordPress y ChatGPT 2024",                         Link: "https://ude.my/UC-8e993ef0-0134-478b-a1aa-7998c05e1418/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu tienda online con WordPress y ChatGPT <br> - Sección 3: Paso 1: Obtener un dominio y hosting <br> - Sección 4: Paso 2: Instalar WordPress y el certificado SSL <br> - Sección 5: Crea un logotipo para tu tienda online <br> - Sección 6: Paso 3: Personalizar el diseño de tu tienda online con la ayuda de ChatGPT <br> - Sección 7: Paso 4: Añadir productos y configurar los métodos de pago <br> - Sección 8: Paso 5: Mejorar el diseño de tu tienda online con Elementor PRO"},
            {Categoria: ["Frameworks", "IAGenerativa", "Frontend"],             Nombre: "Cómo Crear un Blog con WordPress y ChatGPT Desde Cero 2024",                        Link: "https://ude.my/UC-37294a8f-c0a5-44cf-a9b4-51970b181257/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu blog con WordPress y ChatGPT <br> - Sección 3: Paso 1: Obtener un dominio y hosting <br> - Sección 4: Paso 2: Instalar WordPress y el certificado SSL <br> - Sección 5: Crea un logotipo para tu blog <br> - Sección 6: Paso 3: Personalizar el diseño de tu blog con la ayuda de ChatGPT <br> - Sección 7: Paso 4: Adaptar el blog a dispositivos móviles <br> - Sección 8: Paso 5: Mejorar el diseño de tu blog con Elementor PRO"},
            {Categoria: ["Frameworks", "Backend", "Frontend"],                  Nombre: "Cómo Crear una Academia Online con WordPress y Tutor LMS",                          Link: "https://ude.my/UC-473f63cd-65ad-47fc-b298-9e012fc5d8d4/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Pasos para crear tu academia online con WordPress y Tutor LMS <br> - Sección 3: Paso 1: Obtener un dominio y hosting <br> - Sección 4: Paso 2: Instalar WordPress y el certificado SSL <br> - Sección 5: Crea un logotipo para tu academia online <br> - Sección 6: Paso 3: Personalizar el diseño de tu academia online <br> - Sección 7: Paso 4: Añadir cursos y configurar los métodos de pago <br> - Sección 8: Paso 5: Mejorar el diseño de tu escuela online con Elementor PRO"},
            {Categoria: ["Frameworks", "Herramientas"],                         Nombre: "Directorio de Plugins para WordPress 2024",                                         Link: "https://ude.my/UC-c1b60385-eaba-4fe9-9eb1-407772fabb4d/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Obtén un dominio y hosting para crear tu sitio web <br> - Sección 3: Plugins para migrar tu sitio web a otro dominio o hosting <br> - Sección 4: Plugins para mejorar la velocidad de carga de tu sitio web <br> - Sección 5: Plugins para mejorar la seguridad de tu sitio web <br> - Sección 6: Plugins para traducir temas y plugins de WordPress <br> - Sección 7: Plugins para optimizar el contenido de tu blog <br> - Sección 8: Plugins para mejorar el diseño de tu sitio web con Elementor <br> - Sección 9: Plugins para crear formularios de contacto en tu sitio web <br> - Sección 10: Plugins para mejorar el posicionamiento SEO de tu sitio web <br> - Sección 11: Plugins para integrar tu sitio web con una plataforma de Email <br> - Sección 12: Plugins para agregar funciones adicionales a tu tienda online <br> - Sección 13: Plugins para agregar funciones adicionales a tu sitio de membresía"},
            {Categoria: ["Frameworks", "Ciberseguridad"],                       Nombre: "Security Optimizer: Protege tu Sitio Web en WordPress 2024",                        Link: "https://ude.my/UC-e5311fa9-a762-4e86-827c-a74ee0a2fb24/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en este curso? <br> - Sección 2: Obtén un hosting y dominio para crear tu sitio web <br> - Sección 3: ¿Qué es Security Optimizer? <br> - Sección 4: Configuración del Plugin Security Optimizer"},
            {Categoria: ["Frameworks", "CloudComputing"],                       Nombre: "SiteGround Migrator: Migra tu Web con WordPress a SiteGround",                      Link: "https://ude.my/UC-380eb61a-5f1c-465c-8d3b-d5bbc6cc30bf/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en este curso? <br> - Sección 2: ¿Qué es SiteGround Migrator? <br> - Sección 3: Pasos para migrar tu sitio web de WordPress con SiteGround Migrator <br> - Sección 4: Paso 1: Obtener un dominio y hosting <br> - Sección 5: Paso 2: Añadir un nuevo sitio web al plan de hosting <br> - Sección 6: Paso 3: Realizar la migración del sitio web a SiteGround <br> - Sección 7: Paso 4: Instalar el certificado SSL al sitio web migrado <br> - Sección 8: Obtén un hosting y dominio para crear tu sitio web"},
            {Categoria: ["Frameworks", "Herramientas", "CloudComputing"],       Nombre: "Plugins de WordPress Para SiteGround",                                              Link: "https://ude.my/UC-978754a6-98d8-402b-bc09-30dccb9b78c4/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en este curso? <br> - Sección 2: Obtén un hosting y dominio para crear tu sitio web <br> - Sección 3: Migra tu sitio web de WordPress con el plugin SiteGround Migrator <br> - Sección 4: Protege tu sitio web de WordPress con el plugin Security Optimizer <br> - Sección 5: Mejora la velocidad de carga de tu sitio web con el plugin Speed Optimizer"},
            {Categoria: ["Frameworks", "CloudComputing"],                       Nombre: "All in One WP Migration: Migra tu Sitio Web de WordPress",                          Link: "https://ude.my/UC-dac37e9f-45c3-4699-bb29-a61a6fabb1a7/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: ¿Qué aprenderás en el curso? <br> - Sección 2: Obtén un dominio y hosting para migrar tu sitio web de WordPress <br> - Sección 3: ¿Qué es All in One WP Migration? <br> - Sección 4: Pasos para migrar tu sitio web de WordPress con All in One WP Migration <br> - Sección 5: Paso 1: Exportar tu sitio web de WordPress <br> - Sección 6: Paso 2: Importar tu sitio web de WordPress <br> - Sección 7: Paso 3: Actualizar las URLS de la Base de Datos"},
            {Categoria: ["Frameworks", "IAGenerativa", "Frontend"],             Nombre: "Cómo Crear un Blog con WordPress Para Principiantes 2024",                          Link: "https://ude.my/UC-1e2af1be-92e8-484c-a2c9-c72a1918ef0b/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea tu Primer Blog con WordPress <br> - Sección 2: Crea un Blog Completo con WordPress y ChatGPT"},
            {Categoria: ["Frameworks", "IAGenerativa", "Frontend"],             Nombre: "Cómo Crear Una Página Web Desde Cero Para Principiantes 2024",                      Link: "https://ude.my/UC-cae10a09-c15b-40dc-a1c9-aed627c27c0c/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Crea una página web con Wordpress y ChatGPT <br> - Sección 2: Crea una página web con el creador de sitios web de Hostinger <br> - Sección 3: Crea una página web con Wordpress and Elementor 1 <br> - Sección 4: Crea una página web con Wordpress and Elementor 2"},
            {Categoria: ["Frameworks", "Frontend"],                             Nombre: "El curso completo WordPress para debutar",                                          Link: "https://ude.my/UC-0b9046a8-e078-4d69-823c-2facf122f3e6/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción a WordPress <br> - Sección 2: Instalación de XAMPP & WordPress <br> - Sección 3: Sistema de gestión de contenido <br> - Sección 4: Personalización con plugins y temas <br> - Sección 5: Instalación de Elementor y Gestion des outils <br> - Sección 6: Conclusión"},
            {Categoria: ["DesarrolloMovil", "Frameworks"],                      Nombre: "Curso de Android 14 con Kotlin: Intensivo y práctico",                              Link: "https://ude.my/UC-66f46ac4-cccd-4a95-9b26-b82eebd82b34/",TextLink: "(Ver certificado en Udemy)",          Contenido: "<strong>Temario: </strong><br> - Sección 1: Introducción<br> - Sección 2: Actualizaciones generales <br> - Sección 3: Primera app: Hola Kotlin <br> - Sección 4: Fundamentos de Kotlin <br> - Sección 5: POO en Kotlin <br> - Sección 6: Layouts <br> - Sección 7: Material Design Components <br> - Sección 8: Ciclo de vida en Android <br> - Sección 9: 1º Proyecto: Users SP <br> - Sección 10: 2º Proyecto: Stores <br> - Sección 11: 3º proyecto: Snapshots <br> - Sección 12: MVVM: Patrón de diseño <br> - Sección 13: API REST con Volley <br> - Sección 14: Coroutines <br> - Sección 15: Play Store <br> - Sección 16: 4º Proyecto: Coupons. Arquitectura recomendada <br> - Sección 17: Pruebas unitarias e instrumentadas para Android. <br> - Sección 18: Retrofit <br> - Sección 19: 5º Proyecto: Weather <br> - Sección 20: Jetpack Compose <br> - Sección 21: Extras <br> - Sección 22: Fin del curso, más material de android"},
            {Categoria: ["GitGitHub"],                                          Nombre: "Curso: Bases de GIT, GITHUB",                                                       Link: "https://cursos.desafiolatam.com/certificates/foip25war1",TextLink: "(Ver certificado en Desafío Latam)",  Contenido: ""},
            {Categoria: ["Frontend", "Backend"],                                Nombre: "Curso: Introducción al Desarrollo Web",                                             Link: "https://cursos.desafiolatam.com/certificates/9nncbxoeqs",TextLink: "(Ver certificado en Desafío Latam)",  Contenido: ""},
            {Categoria: ["Otros"],                                              Nombre: "Curso: Introducción a los Algoritmos",                                              Link: "",                                                       TextLink: "(Curso gratuito en TodoCode)",        Contenido: ""},
            {Categoria: ["Frameworks", "BasesDatos", "Backend", "PHP"],         Nombre: "Eloquent - ORM de Laravel",                                                         Link: "",                                                       TextLink: "(Curso gratuito en Udemy)",           Contenido: ""},
            {Categoria: ["Frameworks", "Frontend", "Backend"],                  Nombre: "Livewire 3 desde Cero",                                                             Link: "",                                                       TextLink: "(Curso gratuito en Udemy)",           Contenido: ""},
            {Categoria: ["Frameworks", "Backend", "PHP"],                       Nombre: "Laravel avanzado",                                                                  Link: "",                                                       TextLink: "(Curso gratuito en Udemy)",           Contenido: ""},
            {Categoria: ["Frameworks", "Backend", "PHP"],                       Nombre: "Laravel intermedio",                                                                Link: "",                                                       TextLink: "(Curso gratuito en Udemy)",           Contenido: ""},
            {Categoria: ["Frontend", "Backend"],                                Nombre: "Curso Definitivo de JavaScript",                                                    Link: "",                                                       TextLink: "(Curso gratuito en Platzi)",          Contenido: ""},
            {Categoria: ["Backend", "BasesDatos", "PHP"],                       Nombre: "Bases de datos en PHP 2023",                                                        Link: "",                                                       TextLink: "(Curso gratuito en EdTeam)",          Contenido: ""},
            {Categoria: ["Backend", "Frontend", "BasesDatos", "PHP"],           Nombre: "Desarrollo Web PHP POO, PDO, MySQL, JQuery Ajax",                                   Link: "",                                                       TextLink: "(Curso gratuito en WebTraining)",     Contenido: ""},
            {Categoria: ["Backend", "PHP"],                                     Nombre: "Curso Completo de PHP 8",                                                           Link: "",                                                       TextLink: "(Curso gratuito en EdTeam)",          Contenido: ""},
            {Categoria: ["Backend", "PHP"],                                     Nombre: "PHP Desde Cero",                                                                    Link: "",                                                       TextLink: "(Curso gratuito en EdTeam)",          Contenido: ""},
            {Categoria: ["Ciberseguridad", "BasesDatos"],                       Nombre: "SQL Injection (SQLI) - Explicado desde Cero",                                       Link: "",                                                       TextLink: "(Curso gratuito en PortSwigger)",     Contenido: ""},
            {Categoria: ["BasesDatos"],                                         Nombre: "Curso MySQL, Curso Intensivo y Práctico",                                           Link: "",                                                       TextLink: "(Curso gratuito en EdTeam)",          Contenido: ""},
            {Categoria: ["Otros"],                                              Nombre: "Estructuras de datos",                                                              Link: "",                                                       TextLink: "(Curso gratuito en Midulive)",        Contenido: ""},
            {Categoria: ["Otros"],                                              Nombre: "Fundamentos esenciales de la programación",                                         Link: "",                                                       TextLink: "(Curso gratuito en Udemy)",           Contenido: ""},
            {Categoria: ["Otros", "ArquitecturaSoftware"],                      Nombre: "Fundamentos de la POO",                                                             Link: "",                                                       TextLink: "(Curso gratuito en Udemy)",           Contenido: ""},
            {Categoria: ["Otros"],                                              Nombre: "Fundamentos de la programación",                                                    Link: "",                                                       TextLink: "(Curso gratuito en Udemy)",           Contenido: ""},
        ]
    },
    {
        Ano: "2022",
        Cursos : [
            {Categoria: ["DesarrolloMovil", "Frameworks", "BasesDatos"], Nombre: "Android y Kotlin desde cero a profesional",Link: "https://ude.my/UC-3a6ab591-fea2-415a-bea7-02fb2064c694/",TextLink: "(Ver certificado en Udemy)",Contenido: "<strong>Temario: </strong><br> - Manejo de lenguaje de programación Kotlin, diseño, creación y desarrollo de aplicaciones Android.<br> - Manejo del IDE Android Studio.<br> - Crear Aplicaciones para Android y entender como funcionan.<br> - Petición y administración de datos a servidores remotos.<br> - Base de datos SQLite<br> - Uso Firebase<br> - Creación de APIs<br> - Administración y ordenamiento de datos con listas y GridViews.<br> - Autenticación con Facebook<br> - Ubicación GPS y Google Maps.<br> - Autenticación Oauth.<br> - Encontrar errores y corregirlos."},
        ]
    },
    {
        Ano: "2021",
        Cursos : [
            {Categoria: ["Ingenieria", "Otros"],                                 Nombre: "Arduino con Simulink",                                       Link: "https://roboticoss.com/producto/arduino-con-simulink/",  TextLink: "(Curso gratuito en Roboticoss)",  Contenido: "<strong>Temario: </strong><br> - Control PID<br> - Filtros<br> - Control de motores<br> - Entradas y digitales<br> - Entradas y analógicas."},
            {Categoria: ["Ingenieria", "Otros"],                                 Nombre: "Introducción a Arduino, Sensores y Robótica",                Link: "",                                                       TextLink: "(Curso gratuito en Roboticoss)",  Contenido: "<strong>Temario: </strong><br> - Introducción Arduino<br> - Software de Trabajo y Materiales Básicos<br> - Introducción a Programación<br> - PWM: Modulación de ancho de Pulso/ AnalogWrite()/ Contadores FOR.<br> - Comunicación serial con otros programas (Puredata)<br> - Potenciómetros / Comunicación con Processing.<br> - Motores DC. Aplicación PWM<br> - Motores Servo. Aplicación PWM y Librerías #include<br> - Relés.<br> - Interacción entre Arduino y el mundo del sonido. Librerías locales, Función Tone"},
            {Categoria: ["Ingenieria", "Otros"],                                 Nombre: "Arduino desde cero",                                         Link: "https://roboticoss.com/producto/arduino-desde-cero/",    TextLink: "(Curso gratuito en Roboticoss)",  Contenido: "<strong>Temario: </strong><br> - Conceptos básicos<br> - Entradas digitales<br> - Salidas digitales<br> - Entradas analógicas<br> - Escalamiento de señales analógicas<br> - Salidas digitales.<br> - Funciones de tiempo<br> - Tiempo de ejecución<br> - Múltiples tareas a la vez"},
            {Categoria: ["Python", "Backend", "Frameworks"],                     Nombre: "Aprende Python desde cero",                                  Link: "https://ude.my/UC-4eedd131-2c5b-4de9-84e7-5fd009634a68/",TextLink: "(Ver certificado en Udemy)",      Contenido: "<strong>Temario: </strong><br> - Como empezar con Python<br> - Crear aplicaciones sencillas usando Python<br> - Entender la sintaxis de Python<br> - Reconocer las listas, tuplas y diccionarios en Python<br> - Como funciona la librería de interfaz gráfica llamada tkinter<br> - Flask, uno de los framework web realizados en python<br> - Tu primera aplicación de escritorio y tu primera aplicación web con python"},
            {Categoria: ["DesarrolloMovil", "Frameworks", "GitGitHub", "UXUI"],  Nombre: "Flutter, tu guía completa de desarrollo para IOS y Android", Link: "https://ude.my/UC-2d205455-96a4-4943-a6c4-61d35041add2/",TextLink: "(Ver certificado en Udemy)",      Contenido: "<strong>Temario: </strong><br> - Componentes básicos y avanzados de Flutter<br> - Firebase<br> - UX y UI<br> - Git y GitHub<br> - Google Auth<br> - Conocimientos básicos y avanzados del lenguaje Dart<br> - Como desarrollar una aplicación profesional en Flutter.<br> - Metodología profesional de trabajo."},
            {Categoria: ["DesarrolloMovil", "UXUI", "GitGitHub", "BasesDatos"],  Nombre: "Programación de Android desde Cero con Java",                Link: "https://ude.my/UC-7a3ecca8-4c1f-4711-96f9-73ee8a06085c/",TextLink: "(Ver certificado en Udemy)",      Contenido: "<strong>Temario: </strong><br> - Programar y publicar sus Aplicaciones para Android<br> - Desarrollar y publicar sus Juegos para Android<br> - Crear apps con Material Design y Responsive Design<br> - Administración de Base de Datos para las apps<br> - Administrar el hardware de los dispositivos (cámara, memoria, sensores...)<br> - Administración de GPS, Google Maps, etc<br> - Corregir y debuggear problemas<br> - Control de Versiones con Git y GitHub para proyectos en equipos de trabajo<br> - Crear Aplicaciones con soporte Multilenguage"},
            {Categoria: ["Ciberseguridad"],                                      Nombre: "Taller seguridad informática- El lado oscuro de la red",     Link: "",                                                       TextLink: "(Curso gratuito en Udemy)",       Contenido: ""},
        ]
    },
    {
        Ano: "2020",
        Cursos : [
            {Categoria: ["Ciberseguridad"],                        Nombre: "Hacking Wifi profesional",                                  Link: "",                                                                                       TextLink: "(Curso gratuito en Aprende64)",          Contenido: ""},
            {Categoria: ["Ciberseguridad"],                        Nombre: "Seguridad Informática",                                     Link: "",                                                                                       TextLink: "(Curso gratuito en Udemy)",              Contenido: ""},
            {Categoria: ["Ciberseguridad"],                        Nombre: "Hacking con Google",                                        Link: "",                                                                                       TextLink: "(Curso gratuito en Backtrack Academy)",  Contenido: ""},
            {Categoria: ["Ciberseguridad"],                        Nombre: "Hacking 0 a 100",                                           Link: "",                                                                                       TextLink: "(Curso gratuito en Udemy)",              Contenido: ""},
            {Categoria: ["Ciberseguridad", "BasesDatos"],          Nombre: "SQL injection",                                             Link: "",                                                                                       TextLink: "(Curso gratuito en Backtrack Academy)",  Contenido: ""},
            {Categoria: ["Ciberseguridad", "SistemasOperativos"],  Nombre: "Kali Linux Pruebas de Penetración y Hacking Ético Básico",  Link: "https://www.udemy.com/course/kali-linux-pruebas-de-penetracion-y-hacking-etico-basico/", TextLink: "(Curso gratuito en Udemy)",              Contenido: "<strong>Temario: </strong><br> - Introducción<br> - Preparando un Entorno de Pruebas<br> - Introducción a Kali Linux<br> - Uso de Herramientas Básicas<br> - Conclusión"},
            {Categoria: ["Ciberseguridad"],                        Nombre: "Análisis vulnerabilidades",                                 Link: "",                                                                                       TextLink: "(Curso gratuito en Backtrack Academy)",  Contenido: ""},
            {Categoria: ["SistemasOperativos", "DevOps"],          Nombre: "Manejo de Servidores Linux",                                Link: "",                                                                                       TextLink: "(Curso gratuito en DevCode)",            Contenido: ""},
            {Categoria: ["Otros"],                                 Nombre: "Armado y Reparación de PC",                                 Link: "",                                                                                       TextLink: "(Curso gratuito en Udemy)",              Contenido: ""},
        ]
    },
    {
        Ano: "2019",
        Cursos : [
            {Categoria: ["Ciberseguridad"], Nombre: "Seguridad Informática - Ciberseguridad", Link: "",TextLink: "(Curso gratuito en Udemy)",  Contenido: ""},
            {Categoria: ["Ciberseguridad"], Nombre: "Hacking Ético Profesional",              Link: "",TextLink: "(Curso gratuito en Udemy)",  Contenido: ""},
        ]
    },
    {
        Ano: "2014",
        Cursos : [
            {Categoria: ["GestionIndustrial", "Otros"],              Nombre: "Consultor Funcional Sap MM",                                  Link: "",                           TextLink: "(Cvosoft it academy)",                 Contenido: "<strong>Temario: </strong><br> - I.- Inducción a SAP<br> - Esta etapa incluye un análisis, del ERP SAP, con el objeto de nivelar los conocimientos de los participantes. (Duración 5 horas).<br> - II.- Contenido del Módulo<br> - A.- Centros de costos (Duración 20 Horas)<br> - A.1. Contabilidad de gestión de compra<br> - A.1.1. Proceso de compra<br> - A.1.2. Registro individual de materiales<br> - A.1.3. Datos Maestros de MM<br> - A.1.4. Documentos Logísticos<br> - A.1.5. Operaciones periódicas de MM<br> - A.1.6. Factura Logística<br> - A.1.7. Estrategias de liberación<br> - A.2. Gestión de Stock (Duración 5 Horas)<br> - A.2.1. Aprovisionamientos de Mercaderías<br> - A.2.2. Creación de centros logísticos<br> - A.2.3. Verificación de facturas Logísticas<br> - A.2.4. Disponibilidad<br> - A.2.5. Elementos de materiales<br> - B.- Comercio Exterior (Duración 5 Horas)<br> - B.1. Estrategia de cálculo para importaciones<br> - B.2. Cálculos aduaneros<br> - B.3. Contabilización factura de importación<br> - B.4. Liberación de pedidos<br> - B.5. Sistema de información<br> - C.- Proveedores (Duración 5 Horas)<br> - C.1. Evaluación de proveedores<br> - C.2. Devoluciones<br> - C.3. Compras de contrato Marco<br> - D.- MRP (Duración 5 Horas)<br> - D.1. Modelo de planificación de necesidades<br> - D.2.. Planificación v/s real en MM<br> - D.3.. Planificación en bodega y stock"},
            {Categoria: ["GestionIndustrial", "Otros"],              Nombre: "Logística, Vamos a lo Real",                                  Link: "https://ude.my/UC-CVBD156Q/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Definiciones y conceptos de almacén y control de inventarios<br> - Proyecciones en las capacidades de bodegas a 5 años o mas<br> - Entender el LIS (Logistic Information System)<br> - Aplicar la reposición de inventarios con la combinación de los diferentes sistemas ya existentes<br> - Clasificación de los artículosde acuerdo con su margen de ganancia, variabilidad y volumen de venta<br> - Conocer las tecnologías de manipulación en almacen mas conocidas"},
            {Categoria: ["Otros"],                                   Nombre: "How to install your own Sap Trial System",                    Link: "https://ude.my/UC-LV2AJFEN/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Give you your very own SAP development system<br> - Show you how to install SAP Systems"},
            {Categoria: ["DesarrolloMovil", "UXUI"],                 Nombre: "Como crear aplicaciones para Android",                        Link: "https://ude.my/UC-T6EYVY84/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Aprender como se diseñan las pantallas para los diferentes tipos de dispositivos ANDROID<br> - Programar aplicaciones para ANDROID"},
            {Categoria: ["Frontend"],                                Nombre: "Cómo Programar para Emprendedores - JavaScript",              Link: "https://ude.my/UC-L5H3LZDC/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Aprende conceptos de Javascript que te permitirán crear pequeñas aplicaciones, programas y algoritmos empleando Javascript!<br> - Desarrolla algoritmos en Javascript que te permitirán trabajar tu capacidad de resolución de problemas en Javascript.<br> - Entiende cómo utilizar Javascript a través de la creación de programas y aplicaciones reales!"},
            {Categoria: ["Ofimatica", "Productividad", "Backend"],   Nombre: "Visual Basic para oficinas",                                  Link: "https://ude.my/UC-CXYUZWH8/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Aprender a usar el entorno visual para crear pantallas de ingreso y presentación de datos<br> - Aprender de manera intuitiva como funciona el Modelo de Objetos del VBA<br> - Aprender a automatizar el Word creando cartas tipo y formularios<br> - Entender conceptos fundamentales como las variables, propiedades y eventos"},
            {Categoria: ["Frameworks", "Frontend"],                  Nombre: "Dominando Wordpress sin programación",                        Link: "https://ude.my/UC-R74FXYVC/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Utilización de la plataforma Wordpress al 100%.<br> - Construir un proyecto web propio desde cero.<br> - Administrar cualquier negocio digital o proyecto montado en WordPress.<br> - Creación de tus propias webs con estructura profesional.<br> - Dominar la instalación profesional de WordPress.<br> - Entender como generar y organizar el contenido web en WordPress.<br> - Trabajar con Temas en WordPress.<br> - Trabajar con Plugins en WordPress."},
            {Categoria: ["Herramientas"],                            Nombre: "Brackets & Edge Code - Fundamentos",                          Link: "https://ude.my/UC-E991Z25J/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Utilizar el editor de código de corchetes<br> - Agregar extensiones, editar código de manera más eficiente<br> - Mostrar vista previa en vivo del código mientras trabaja en él"},
            {Categoria: ["UXUI", "Herramientas"],                    Nombre: "Adobe Photoshop CS6 - Fundamentos",                           Link: "https://ude.my/UC-L8TWA1VC/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Diagnostica y mejora tus fotografías<br> - Dibuja y pinta sobre ellas<br> - Incluye texto y efectos<br> - Crea composiciones con varias imágenes<br> - Imprime o exporta tus imágenes para su utilización final"},
            {Categoria: ["Backend", "Frameworks", "DevOps"],         Nombre: "Instalación de symfony2",                                     Link: "https://ude.my/UC-4865WP7R/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Conocer cómo se compone y funciona este framework<br> - Descubrir cómo crear tu primera aplicación web<br> - Conocer los componentes esenciales que ofrece Symfony<br> - Conocimientos básicos de arquitectura de software por capas<br> - Crear un entorno de desarrollo local con Docker y Docker Compose<br> - Usar un archivo Makefile para lanzar tus servicios de forma fácil y rápida<br> - Crear tests unitarios y funcionales de tus aplicaciones"},
            {Categoria: ["Backend", "Frameworks", "BasesDatos"],     Nombre: "Introducción a CodeIgniter",                                  Link: "https://ude.my/UC-XUP23AH6/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - CodeIgniter 3<br> - Manejo de Forms<br> - Query Builder, Manejo de consultas SQL y MySQL"},
            {Categoria: ["Frameworks", "Frontend", "Herramientas"],  Nombre: "Crea, Promociona y optimiza tu página web sin programación",  Link: "https://ude.my/UC-X3IDLUYV/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Cómo obtener un dominio y hosting para crear tu sitio web.<br> - Cómo instalar WordPress y un certificado SSL para tu dominio.<br> - Cómo crear sitios web profesionales con WordPress y Elementor.<br> - Cómo personalizar el diseño de tu sitio web de forma profesional.<br> - Cómo crear una página de blog para tu sitio web.<br> - Cómo crear un formulario de contacto para tu sitio web.<br> - Cómo agregar el chat de Facebook Messenger en tu sitio web."},
            {Categoria: ["BusinessIntelligence", "Productividad"],   Nombre: "Analítica web con Google Analytics",                          Link: "",                           TextLink: "(Curso gratuito en Floqq)",            Contenido: "<strong>Temario: </strong><br> - 1. Definir los conceptos de analítica web y su vinculación con Google analytics.<br> - 1.1. Introducción a la analítica web.<br> - 1.1.1.La importancia de la analítica web.<br> - 1.1.2.Conceptos fundamentales.<br> - 1.1.3.Plan de analítica de datos.<br> - 1.1.4.Flujos de navegación.<br> - 1.1.5.Dimensiones y métricas.<br> - 1.1.6.Herramientas de analítica.<br> - 1.1.7.Google y la analítica digital.<br> - 2. Manejar la plataforma y herramientas de Google Analytics 4.<br> - 2.1. Creación y configuración de Google Analytics 4.<br> - 2.1.1.Creación de una cuenta.<br> - 2.1.2.Implementación del código de seguimiento (ver todas las formas).<br> - 2.1.3.Jerarquización de una cuenta.<br> - 2.1.4.Flujo de datos.<br> - 2.1.5.Datos demográficos y Google Signals.<br> - 2.1.6.Configuraciones relevantes.<br> - 2.1.7.Interfaz y página principal.<br> - 2.1.8.Comparaciones por fecha.<br> - 2.1.9.Comparaciones por condiciones.<br> - 3. Identificar los distintos tipos de informes que pone a disposición Google Analytics 4.<br> - 3.1. Informes de Google Analytics 4.<br> - 3.1.1.Informes predefinidos y personalizados.<br> - 3.1.2.Informes.<br> - 3.1.3.Resumen.<br> - 3.1.4.Tiempo Real.<br> - 3.1.5.Ciclo de vida.<br> - 3.1.6.Adquisición.<br> - 3.1.7.Interacción.<br> - 3.1.8.Monetización.<br> - 3.1.9.Retención.<br> - 3.1.10. Usuario.<br> - 3.1.11. Grupos demográficos.<br> - 3.1.12. Tecnología.<br> - 3.1.13. Biblioteca de informes.<br> - 3.1.14. Creación de nuevos informes.<br> - 3.1.15. Publicidad.<br> - 4. Emplear configuraciones avanzadas y herramientas complementarias en Google Analytics 4.<br> - 4.1. Configuraciones y herramientas complementarias.<br> - 4.1.1.Configuración de eventos.<br> - 4.1.2.Conversiones.<br> - 4.1.3.Creación de audiencias.<br> - 4.1.4.Definiciones personalizadas.<br> - 4.1.5.Debug View.<br> - 4.1.6.Administración avanzada de Analytics 4.<br> - 4.1.7.Gestión de usuarios.<br> - 4.1.8.Integraciones con Google Ads y Google Search Console.<br> - 4.1.9.Crear informes dinámicos con Data Studio.<br> - 4.1.10. Configurar Google Analytics con Google Tag Manager."},
            {Categoria: ["Frontend"],                                Nombre: "Geolocalización con HTML5 y Google Maps",                     Link: "https://ude.my/UC-TXGSB6Y1/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Podrás implementar mapas interactivos de Google Maps<br> - Sabrás utilizar las funciones de geolocalización de HTML5"},
            {Categoria: ["Frontend"],                                Nombre: "Bases de HTML5",                                              Link: "https://ude.my/UC-1DT9NHJG/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Crear plantillas Html desde cero<br> - Crear textos,encabezados en html<br> - Crear comentarios, listas, tablas<br> - Crear anclas e imágenes<br> - Crear formularios con html<br> - Crear videos y audios para plantillas html<br> - Crear plantillas con los estándares de html5"},
            {Categoria: ["Frontend"],                                Nombre: "Cómo Programar para Emprendedores - HTML y CSS",              Link: "https://ude.my/UC-8VQFBNF7/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Al final del curso, serás capaz de crear páginas web completas utilizando HTML y CSS, los lenguajes base de la programación web<br> - Tendrás un montón de ejemplos útiles para repasar lo estudiado.<br> - Asentarás las bases para iniciar una carrera como desarrollador web.<br> - Puedes empezar a ganar dinero con sólo unas horas de aprendizaje."},
            {Categoria: ["Frontend", "Backend"],                     Nombre: "Desarrollo de WebApps en HTML5, CSS y Javascript",            Link: "",                           TextLink: "(Universidad Politécnica de Madrid)",  Contenido: ""},
            {Categoria: ["BasesDatos"],                              Nombre: "Aprende MySQL sin dolor",                                     Link: "https://ude.my/UC-LC7CYM8K/",TextLink: "(Ver certificado en Udemy)",           Contenido: "<strong>Temario: </strong><br> - Comandos de SQL<br> - Términos básicos de bases de datos, tipos de columnas y conceptos generales<br> - Crear base de datos, una tabla, insertar un registro, importar datos desde un archivo, importar datos desde Excel, actualizar y borrar registros.<br> - Estructura de sentencias SELECT, WHERE, ORDER BY, GROUP BY, HAVING, LIMIT, etc.<br> - Manejo de fechas con las funciones básicas de MySQL<br> - Concatenar tablas con JOIN<br> - Modificar tablas con ALTER TABLE"},
        ]
    },
    {
        Ano: "2013",
        Cursos : [
            {Categoria: ["Otros"],                        Nombre: "Primeros auxilios",                    Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/Taller%20de%20Primeros%20auxilios.png", TextLink: "(Inacap)",                     Contenido: ""},
            {Categoria: ["Otros"],                        Nombre: "Prevención de Incendios",              Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/Prevenci%C3%B3n%20de%20Incendios.png",  TextLink: "(Inacap)",                     Contenido: ""},
            {Categoria: ["Ofimatica", "Productividad"],   Nombre: "Especialista en Microsoft Excel 2010", Link: "",                                                                                                                                       TextLink: "(Diplomados en Tecnologías)",  Contenido: "<strong>Temario: </strong><br> - Matrices y referencias externas<br> - Listas<br> - Filtros y tablas<br> - Subtotales<br> - Trabajo con fórmulas<br> - Temas avanzados sobre gráficos<br> - Acceso a datos externos (I)<br> - Acceso a datos externos (II)<br> - Tablas y gráficos dinámicos<br> - Análisis de datos y macros<br> - Plantillas y vistas<br> - Colaborar con otros usuarios"},
            {Categoria: ["Ingenieria", "Herramientas"],   Nombre: "Autocad",                              Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/Autocad.png",                           TextLink: "(AulaFormadores)",             Contenido: "<strong>Temario: </strong><br> - 1. ¿QUE ES AUTOCAD?<br> - 2. LA INTERFAZ DE PANTALLA DE AUTOCAD<br> - 3. UNIDADES Y COORDENADAS<br> - 4. PARAMETROS BASICOS DE DIBUJO<br> - 5. GEOMETRIA DE LOS OBJETOS BASICOS<br> - 6. OBJETOS COMPUESTOS<br> - 7. PROPIEDADES DE LOS OBJETOS<br> - 8. TEXTO<br> - 9. REFERENCIA A OBJETOS<br> - 10. RASTREO DE REFERENCIA A OBJETOS<br> - 11. RASTREO POLAR<br> - 12. RESTRICCIONES PARAMETRICAS<br> - 13. NAVEGACION 2D<br> - 14. ADMINISTRACION DE VISTAS<br> - 15. EL SISTEMA DE COORDENADAS PERSONALES<br> - 16. METODOS DE SELECCION<br> - 17. EDICION SIMPLE<br> - 18. EDICION AVANZADA<br> - 19. PINZAMIENTOS<br> - 20. SOMBREADOS, DEGRADADOS Y CONTORNOS<br> - 21. LA PALETA PROPIEDADES<br> - 22. CAPAS<br> - 23. BLOQUES<br> - 24. REFERENCIAS EXTERNAS<br> - 25. RECURSOS EN DIBUJOS<br> - 26. CONSULTAS<br> - 27. ACOTACION<br> - 28. NORMAS CAD<br> - 29. DISEÑO DE IMPRESION<br> - 30. CONFIGURACION DE LA IMPRESION<br> - 31. AUTOCAD E INTERNET<br> - 32. CONJUNTO DE PLANOS<br> - 33. EL ESPACIO MODELADO EN 3D<br> - 34. SCP EN 3D<br> - 35. VISUALIZACION EN 3D<br> - 36. OBJETOS 3D<br> - 37. SOLIDOS<br> - 38. SUPERFICIES<br> - 39. MALLAS<br> - 40. MODELIZADO<br> - 41. ¿QUE SIGUE?"},
            {Categoria: ["UXUI", "Ingenieria"],           Nombre: "3D Studio Max",                        Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/3D%20Studio%20Max.png",                 TextLink: "(AulaFormadores)",             Contenido: "<strong>Temario: </strong><br> - Curso para Diseño y Perspectivas Arquitectónicas."},
        ]
    },
    {
        Ano: "2012",
        Cursos : [
            {Categoria: ["Backend", "Frameworks", "BasesDatos"],  Nombre: "Visual Studio.Net",                     Link: "",                                                                                                                                                              TextLink: "(Universidad Cibernética de México)",  Contenido: "<strong>Temario: </strong><br> -  Parte 1 <br> -  Parte 2 - Variables y tipos de datos <br> -  Parte 3 <br> -  Parte 4 <br> -  Parte 5 <br> -  Parte 6 <br> -  Parte 7 <br> -  Parte 8 <br> -  Parte 9 <br> -  Parte 10 <br> -  Parte 11 <br> -  Parte 12 - Ciclo For<br> -  Parte 13 - Ciclos Do While<br> -  Parte 14 <br> -  Parte 15 - Menustrip <br> -  Parte 16 - TabControl<br> -  Parte 17 - Funciones sin parámetros <br> -  Parte 18 - Funciones con parámetros <br> -  Parte 19 - Evento clic del mouse <br> -  Parte 20 - Evento KeyPress de Textbox <br> -  Parte 21 - Función para recibir solo números <br> -  Parte 22 - Función para recibir solo caracteres <br> -  Parte 23 - Función de comparación de textos <br> -  Parte 24 - <br> -  Parte 25 - Conexión a bases de datos <br> -  Parte 26 - DataReader <br> -  Parte 27 - DataGridView <br> -  Parte 28 - Insertar Registros <br> -  Parte 29 - Actualizar registros <br> -  Parte 30 - Eliminar Registros <br> -  Parte 31 - Verificar para actualizar <br> -  Parte 32 - Validación para eliminar <br> -  Visual Basic .NET: Despedida del curso y ComboBox con Base de Datos"},
            {Categoria: ["Backend", "PHP"],                       Nombre: "Programación PHP",                      Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/Programaci%C3%B3n%20PHP.png",                                  TextLink: "(AulaFormadores)",                     Contenido: "<strong>Temario: </strong><br> - Objetivo 1: Comprender la importancia de PHP en la programación.<br> - Objetivo 2: Utilizar las variables y operadores.<br> - Objetivo 3: Utilizar los condicionales y ciclos.<br> - Objetivo 4: Utilizar las estructuras de datos.<br> - Objetivo 5: Trabajar con la programación orientada a objetos."},
            {Categoria: ["Frontend", "UXUI"],                     Nombre: "Diseño y administración de sitios Web", Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/Dise%C3%B1o%20y%20administraci%C3%B3n%20de%20sitios%20Web.png",TextLink: "(Digitever)",                          Contenido: "<strong>Temario: </strong><br> - Diseño y administración de sitios web<br> - Edición de fotografía<br> - Animaciones<br> - Blogs<br> - Incorporación a redes sociales<br> - Comercio electrónico<br> - Optimización en buscadores"},
            {Categoria: ["Otros"],                                Nombre: "Ingles Intermedio",                     Link: "",                                                                                                                                                              TextLink: "(World Training Center Santiago)",     Contenido: ""},
            {Categoria: ["BasesDatos"],                           Nombre: "SQL Server 2005",                       Link: "",                                                                                                                                                              TextLink: "(Instituto Profesional La Araucana)",  Contenido: "<strong>Temario: </strong><br> - 1. Diseño y programación.<br> - 1.1. Instalación.<br> - 1.2. Configurar la instalación.<br> - 1.3. Crear bases de datos.<br> - 1.4. Tablas.<br> - 1.5. Relaciones.<br> - 1.6. Propiedades de tabla.<br> - 1.7. Índices.<br> - 1.8. El lenguaje SQL (I).<br> - 1.9. El lenguaje SQL (II).<br> - 1.10. El lenguaje SQL (III).<br> - 1.11. Vistas.<br> - 1.12. Procedimientos almacenados (I).<br> - 1.13. Procedimientos almacenados (II).<br> - 1.14. Procedimientos almacenados (III).<br> - 1.15. Funciones definidas por el usuario.<br> - 1.16. Desencadenadores (triggers).<br> - 1.17. Integración CLR.<br> - 2. Administración.<br> - 2.1. Propiedades de servidor y de base de datos.<br> - 2.2. Esquemas.<br> - 2.3. Seguridad (I).<br> - 2.4. Seguridad (II).<br> - 2.5. Copias de seguridad."},
        ]
    },
    {
        Ano: "2011",
        Cursos : [
            {Categoria: ["Backend", "BasesDatos", "Otros"],  Nombre: "Desarrollo ABAP con Sap Netweaver",                                 Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/Desarrollo%20ABAP%20con%20SapNetweaver.png",                                            TextLink: "(DuocUC)",        Contenido: "<strong>Temario: </strong><br> - Introducción a SAP y Fundamentos ABAP<br>¿Qué es un sistema ERP?<br>¿Qué es SAP?<br>¿Qué es ABAP?<br>Login al sistema SAP, Transacciones Principales ABAP.<br>Navegación en el entorno de desarrollo ABAP.<br>El editor de ABAP y sus módulos.<br>Estructura de un programa.<br>Tipos de datos.<br>Declaración y proceso de datos.<br>Pantalla de selección.<br>Expresiones lógicas.<br>Instrucciones de Control de proceso.<br> - Diccionario de Datos y Open SQL<br>Tablas.<br>Elementos de datos.<br>Dominios.<br>Estructuras.<br>Vistas.<br>Índices.<br>Ayudas para búsqueda.<br>Programación SQL avanzada.<br>Instrucciones de modificación de BB.DD.<br> - Procesamiento de datos, modularización, reporting<br>Proceso de volúmenes grandes de datos: tablas internas.<br>Sentencias de salidas de reports.<br>Modularización.<br>Biblioteca de funciones.<br>Funciones RFC.<br>ALVs.<br>Debugging.<br> - Fundamentos de Workbench ABAP<br>Introducción a SAP y al Workbench de ABAP.<br>Elementos básicos del lenguaje SAP - ABAP.<br>Aprende a trabajar con el debugger de SAP - ABAP.<br>Modularización en ABAP.<br>Objetos de datos complejos.<br>Business Application Programming Interfaces (BAPI´s).<br>Modelado y obtención de datos.<br>Informe ABAP clásico.<br>Visor de listas ABAP (ALV).<br>Herramientas de análisis de programa.<br>Llamadas de programa y la gestión de memoria.<br>ABAP Open SQL.<br>Tablas en SAP - ABAP.<br>Diccionario de datos ABAP.<br>Rendimiento de tablas.<br>Dependencias de objectos del diccionario de datos ABAP.<br>Vistas y vistas de actualización.<br>Ayudas para la búsqueda.<br>Pantallas de selección.<br>La interfaz del programa.<br>Gestión de pantallas de error.<br>Subscreens.<br>Smartforms.<br> - Programación avanzada en ABAP<br>Introducción a la programación orientada a objetos.<br>Herencias y casting.<br>Eventos orientados a objetos.<br>Objetos de Repository orientados a objetos.<br>Patrónes de diseño orientados a objetos.<br>Tratamiento de excepciones orientadas a objetos.<br>Llamadas de programa y gestión de memoria.<br>Programación dinámica.<br> - Conceptos de Workbench de ABAP<br>Ajuste del estándar<br>Exits de cliente<br>Ampliaciones: Exits y BADIS.<br>WebDynpro<br>Implicaciones de SAP HANA en la programación ABAP."},
            {Categoria: ["GestionIndustrial", "Otros"],      Nombre: "Normativas sanitarias y ambientales en la industria de alimentos",  Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/Normativas%20sanitarias%20y%20ambientales%20en%20la%20industria%20de%20alimentos.png",  TextLink: "(GCL Capacita)",  Contenido: "<strong>Temario: </strong><br> - De acuerdo con este escenario, GCL-Fundación Chile, entrega las herramientas para lograr la mejora continua de las personas y por ende de las empresas. Para ello, dicha empresa realizará diversas capacitaciones durante el año, las cuales se enfocan principalmente a la industria alimentaria."},
        ]
    },
    {
        Ano: "2010",
        Cursos : [
            {Categoria: ["GestionIndustrial", "Productividad"],  Nombre: "Herramientas computacionales para la administración y planificación de la producción", Link: "",                                                                                                                                            TextLink: "(Usach)",                             Contenido: ""},
            {Categoria: ["GestionIndustrial", "Otros"],          Nombre: "Herramientas de producción limpia",                                                    Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/Herramientas%20de%20Produccion%20Limpia.png",TextLink: "(GCL Capacita)",                      Contenido: "<strong>Temario: </strong><br> - La actividad está dirigida a profesionales y técnicos de la industria de alimentos, y tiene por objetivo que los participantes puedan establecer las implicancias de la producción más limpia y distinguir los mecanismos existentes para la implementación de acuerdo con las necesidades de la empresa.<br> - Entre los contenidos que se abordarán, destacan las herramientas de gestión ambiental, los utensilios para realizar producción limpia y los mecanismos que apoyan el fomento de este tipo de producción."},
            {Categoria: ["Ofimatica", "Productividad"],          Nombre: "Excel 2007 intermedio",                                                                Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/excel%202007%20intermedio.png",              TextLink: "(Deluxe Frances Capacitación Ltda)",  Contenido: "<strong>Temario: </strong><br> - Funciones y herramientas esenciales para manejar datos.<br> - Usar Excel creando tablas, gráficos y reportes.<br> - Fórmulas y funciones de Excel.<br> - Funciones financieras y estadísticas de Excel.<br> - Crear Macros, para automatizar procesos complejos y reducir el tiempo y esfuerzo invertido en tareas repetitivas.<br> - Crear Dashboards interactivos y personalizados para visualizar información en tiempo real"},
            {Categoria: ["Ofimatica", "BasesDatos"],             Nombre: "Access 2007 intermedio",                                                               Link: "https://raw.githubusercontent.com/tenshi98/tenshi98/refs/heads/main/Certificados%20de%20estudios/access%202007%20intermedio.png",             TextLink: "(Deluxe Frances Capacitación Ltda)",  Contenido: "<strong>Temario: </strong><br> - Serás capaz de crear una Base de Datos completamente funcional desde cero.<br> - Podrás crear, diseñar los distintos objetos: Tablas, Consultas (Básicas y Avanzadas), Formularios<br> - Sabrás diseñar Tablas, Subtablas, Consultas de Selección y de Acción.<br> - Sabrás cómo Importar hojas de cálculo de Excel en Access"},
        ]
    },
    {
        Ano: "2009",
        Cursos : [
            {Categoria: ["GestionIndustrial", "Ingenieria"], Nombre: "Control y Planificación de la Producción",Link: "",TextLink: "(Usach)",  Contenido: "<strong>Temario: </strong><br> - Aplicar los parámetros y variables del programa de producción a casos de estudio y situaciones cotidianas observadas en producción.<br> - Aplicar el herramientas de estandarización a la medición del trabajo, operaciones productivas, tasas de producción y variables relacionadas.<br> - Elaborar un programa de producción discriminando entre un conjunto de reglas de priorización.<br> - Comprender los principios que rigen la Planificación del Requerimiento de Materiales para la Producción (MRP) como motor de los Sistemas MPC.<br> - Relacionar modelos de programación de producción con sus correspondientes sistemas de producción<br> - Evaluar la caracterización de un sistema de producción analizando la calidad de los resultados obtenidos."},
        ]
    },
    {
        Ano: "2006",
        Cursos : [
            {Categoria: ["Otros"], Nombre: "Armado y Configuración de PC",Link: "",TextLink: "(Instituto Ralum)",  Contenido: ""},
        ]
    },
    {
        Ano: "2005",
        Cursos : [
            {Categoria: ["Ofimatica", "Productividad", "BasesDatos"],  Nombre: "Access y Excel 2003 avanzado",                   Link: "",TextLink: "(Instituto Ralum, Puente Alto)",  Contenido: ""},
            {Categoria: ["GestionIndustrial", "Metodologias"],         Nombre: "Multiplicador TPM - Gestión de mejora enfocada", Link: "",TextLink: "(Viña Concha y Toro)",            Contenido: ""},
        ]
    }
];

/***********************************************/
var estudios = [
    {Fechas: "2012 - 2014", Colegio: "Uniacc",                                                               Titulo: "Ingeniería en Informática"},
    {Fechas: "1999 - 2002", Colegio: "Colegio Politécnico Particular Eyzaguirre<br/>Egresado como Contador", Titulo: "Enseñanza Media"},
    {Fechas: "1991 - 1998", Colegio: "Escuela Domingo Matte Mesías",                                         Titulo: "Enseñanza Básica"},
];

/***********************************************/
var experiencia = [
    {
        Fechas:      "Noviembre 2025 - Presente",
        Empresa:     "Gotruck SPA",
        Puesto:      "Full Stack Developer Mid-Senior",
        Descripcion:
                    "<br/><h3>Responsabilidades y funciones:</h3>"
                    + "<br/>•	Mantenimiento integral y evolución de la plataforma GoTruck, asegurando su estabilidad, disponibilidad y continuidad operativa."
                    + "<br/>•	Desarrollo, optimización y mejora continua de funcionalidades, procesos y servicios de la plataforma."
                    + "<br/>•	Análisis, diseño, desarrollo e implementación de nuevas funcionalidades e integraciones según los requerimientos del negocio y las necesidades de los clientes."
                    + "<br/>•	Diseño, desarrollo y mantenimiento de APIs REST e integración con servicios y plataformas externas."
                    + "<br/>•	Implementación e integración de sistemas de GPS, telemetría y seguimiento de flotas, permitiendo la recepción, procesamiento y sincronización de información de múltiples proveedores."
                    + "<br/>•	Integración con sistemas de facturación electrónica, SII y plataformas ERP, incluyendo envío de documentos tributarios electrónicos (DTE), validación de información y sincronización de datos."
                    + "<br/>•	Integración de servicios de geolocalización, cartografía, cálculo de rutas, matrices de distancias y optimización de recorridos."
                    + "<br/>•	Desarrollo de integraciones con plataformas de RRHH, finanzas, notificaciones y automatización de procesos empresariales mediante APIs y webhooks."
                    + "<br/>•	Administración e integración de servicios de almacenamiento y bases de datos asociados al ecosistema de aplicaciones."
                    + "<br/>•	Mantenimiento, soporte y evolución de aplicaciones web y móviles asociadas a GoTruck."
                    + "<br/>•	Diseño, desarrollo e implementación de nuevas aplicaciones para ampliar y fortalecer el ecosistema tecnológico de GoTruck."
                    + "<br/><br/><h3>Integraciones y tecnologías:</h3>"
                    + "<br/><strong>Inteligencia Artificial, Automatización y Sistemas de Decisión</strong>"
                    + "<br/>•	Desarrollo de servidores MCP para consultas e interacción con bases de datos mediante IA."
                    + "<br/>•	Agentes inteligentes para análisis y clasificación de correos, automatización de decisiones mediante reglas de negocio y memoria persistente con retroalimentación humana."
                    + "<br/><strong>GPS, telemetría y seguimiento de flotas</strong>"
                    + "<br/>•	Webfleet / TomTom, Berman GPS, GPS Chile, FleetUp, LineGPS, SkySat, Position, ControlPosition, Volvo Connect, Copiloto, CTAC, ConectateGPS, Websat, Scania rFMS, BTrak y Service24GPS."
                    + "<br/>•	Integración para recepción y envío de información con Maersk, Perrot / Wisetrack, QAnalytics, Cloux y Unigis."
                    + "<br/><strong>SII y facturación electrónica</strong>"
                    + "<br/>•	LibreDTE: firma electrónica, envío y consulta de estados de documentos tributarios electrónicos (DTE) ante el SII."
                    + "<br/>•	Integración con servicios del SII para consulta y validación del padrón de contribuyentes mediante scraping autenticado."
                    + "<br/><strong>ERP, finanzas y recursos humanos</strong>"
                    + "<br/>•	Defontana: integración para envío de facturas y sincronización de catálogos."
                    + "<br/>•	Nubox: integración con servicios de recursos humanos."
                    + "<br/>•	Previred: integración mediante API de Gael Cloud."
                    + "<br/>•	Sap: integración para el envío de facturas por centros de costos propios del cliente."
                    + "<br/><strong>Geolocalización, mapas y seguimiento marítimo</strong>"
                    + "<br/>•	Google Maps: geocodificación, normalización de direcciones, cálculo de rutas y matrices de distancias."
                    + "<br/>•	LocationIQ: servicios de matrices de distancias, búsqueda de ubicaciones cercanas (Nearest), optimización de rutas y direcciones."
                    + "<br/>•	Leaflet y OpenStreetMap: visualización cartográfica y mapas interactivos."
                    + "<br/>•	VesselFinder y FleetMon: seguimiento y consulta de información de naves."
                    + "<br/><strong>Notificaciones y automatización de procesos</strong>"
                    + "<br/>•	OneSignal: notificaciones push para aplicaciones móviles."
                    + "<br/>•	Zapier: automatización de procesos mediante webhooks."
                    + "<br/>•	Kissflow: integración mediante webhooks para creación y actualización de registros de rutas."
                    + "<br/>•	WhatsApp: generación de enlaces de comunicación directa mediante wa.me para el aviso de las cargas/descargas de Contenedores."
                    + "<br/><strong>Infraestructura y almacenamiento</strong>"
                    + "<br/>•	AWS S3: almacenamiento y gestión de archivos y recursos de la plataforma."
                    + "<br/>•	Oracle Database / Storage: gestión de bases de datos y almacenamiento de información del ecosistema GoTruck."
                    + "<br/><br/><h3>Herramientas y tecnologías:</h3>"
                    + "<br/>PHP, JavaScript, jQuery, HTML5, CSS3, Bootstrap 5.3, Flutter, SQL, Oracle Database, MySQL, APIs REST, JWT, Webhooks, JSON, XML, Google Maps API, LocationIQ, Leaflet, OpenStreetMap, AWS S3, LibreDTE, SII, Defontana, Nubox, Previred, OneSignal, Zapier y Kissflow."
                    ,
        proyectos : [
            {Link: "https://github.com/tenshi98/gotruckLite",        Nombre: "Plataforma GoTruck Lite - Core Engine Modular"},
            {Link: "https://github.com/tenshi98/ApiRestfull-demo",   Nombre: "ApiRestful - Backend para Power BI"},
            {Link: "https://github.com/tenshi98/flutter_test",       Nombre: "APP Movil - Proyecto base"},
        ]
    },
    {
        Fechas:      "Agosto 2025 - Octubre 2025",
        Empresa:     "1Tek. (Freelance)",
        Puesto:      "Full Stack Developer Senior + IoT Engineer",
        Descripcion:
                    "<br/><h3>Responsabilidades y funciones:</h3>"
                    + "<br/>•	Actualización de la interfaz de la plataforma de gestión modular, anteriormente perteneciente a Simplytech."
                    + "<br/>•	Mantenimiento y optimización de funcionalidades existentes, asegurando la estabilidad y continuidad operativa de la plataforma."
                    + "<br/>•	Diseño, desarrollo e integración de nuevas funcionalidades personalizadas según los requerimientos de los clientes."
                    + "<br/>•	Mejoras de experiencia de usuario y adaptación de módulos a nuevas necesidades operacionales."
                    + "<br/>•	Implementación de mejoras orientadas a incrementar la satisfacción y retención de usuarios clave."
                    ,
        proyectos : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Gesti%C3%B3n Modular",  Nombre: "Actualización plataforma Telemetría"},
            {Link: "https://web.1tek.cl/",                                                                    Nombre: "Creación sitio web 1Tek (En construcción)"},
        ]
    },
    {
        Fechas:      "Julio 2025 - Presente",
        Empresa:     "Frucomex - Frutihass. (Freelance)",
        Puesto:      "FullStack Developer",
        Descripcion:
                    "•	Diseño e implementación de sistema integral para la gestión de clientes, bodegas, productos, inventarios y documentos mercantiles de compra y venta. La plataforma está orientada al despacho de productos mediante campañas, permitiendo la asignación de costos y partidas, así como la programación de rutas por sectores."
                    + "<br/>•	Incluye funcionalidades como envío automatizado de notificaciones vía WhatsApp, generación de informes de utilidad por campaña, gestión de cobranza y registro de pagos."
                    ,
        proyectos : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20Campa%C3%B1as",  Nombre: "Plataforma Campañas"},
            {Link: "https://frucomex.cl/",                                                               Nombre: "Creación Sitio Web FrutiHass"},
        ]
    },
    {
        Fechas:      "Junio 2016 - Julio 2025",
        Empresa:     "Exilon 360 SPA - Crosstech - Simplytech",
        Puesto:      "Full Stack Developer Senior / Líder Técnico",
        Descripcion:
                    "<br/><h3>Responsabilidades y funciones:</h3>"
                    + "<br/>•	Liderazgo técnico y desarrollo de plataformas empresariales desde cero, participando en el análisis, diseño, arquitectura, implementación y mantenimiento de soluciones."
                    + "<br/>•	Desarrollo de plataformas de telemetría, geolocalización y monitoreo en tiempo real, utilizadas por más de 100 usuarios diarios."
                    + "<br/>•	Diseño e implementación de servicios backend para recepción y procesamiento de datos provenientes de dispositivos IoT."
                    + "<br/>•	Desarrollo de endpoints con capacidad de gestionar hasta 200 conexiones simultáneas por segundo."
                    + "<br/>•	Integración de dispositivos GPS, sensores especializados y equipos de telemetría basados en Arduino."
                    + "<br/>•	Desarrollo de dashboards y herramientas de visualización de información en tiempo real."
                    + "<br/>•	Implementación de sistemas de notificaciones masivas mediante WhatsApp Business API."
                    + "<br/>•	Desarrollo de modelos predictivos y soluciones de Machine Learning aplicadas al sector agrícola."
                    + "<br/>•	Integración de sistemas de facturación electrónica y automatización de procesos tributarios."
                    + "<br/>•	Desarrollo de soluciones para importación y exportación de información en múltiples formatos."
                    + "<br/>•	Desarrollo de aplicaciones móviles y de escritorio para requerimientos específicos de clientes."
                    + "<br/><br/><h3>Proyectos desarrollados:</h3>"
                    + "<br/><strong>Plataforma de Telemetría, IoT y Geolocalización</strong>"
                    + "<br/>•	Monitoreo de dispositivos y sensores en tiempo real."
                    + "<br/>•	Recepción y procesamiento de información de GPS, temperatura, niveles de flujo y tensión eléctrica."
                    + "<br/>•	Desarrollo de endpoints para recepción de datos con hasta 200 conexiones simultáneas por segundo."
                    + "<br/>•	Implementación de dashboards, visualización geográfica y gráficos estadísticos."
                    + "<br/><strong>Sistema de Notificaciones y Automatización vía WhatsApp</strong>"
                    + "<br/>•	Integración con WhatsApp Business API."
                    + "<br/>•	Desarrollo de notificaciones masivas y automatización de comunicaciones operativas."
                    + "<br/>•	Reducción de los tiempos de respuesta operativa al 30% del valor original, según métricas del cliente."
                    + "<br/><strong>Modelos de Predicción Climática</strong>"
                    + "<br/>•	Desarrollo de modelos de Machine Learning utilizando PHP-ML."
                    + "<br/>•	Procesamiento de información climática para plataformas agrícolas."
                    + "<br/>•	Implementación de alertas automatizadas."
                    + "<br/>•	Precisión predictiva reportada del 75% y reducción de pérdidas agrícolas del 30%, según reportes internos."
                    + "<br/><strong>Integración de Facturación Electrónica</strong>"
                    + "<br/>•	Integración con LibreDTE."
                    + "<br/>•	Automatización de procesos de facturación electrónica para múltiples clientes."
                    + "<br/>•	Comunicación con servicios tributarios y procesamiento de documentos electrónicos."
                    + "<br/><strong>Soluciones de Importación y Exportación de Datos</strong>"
                    + "<br/>•	Desarrollo de procesos de intercambio y transformación de información."
                    + "<br/>•	Generación y procesamiento de documentos en formatos PDF, Excel, Word, XML y CSV."
                    + "<br/><strong>Aplicaciones Móviles y de Escritorio</strong>"
                    + "<br/>•	Desarrollo de aplicaciones móviles para Android."
                    + "<br/>•	Desarrollo de aplicaciones de escritorio para clientes específicos."
                    + "<br/>•	Implementación de soluciones personalizadas según requerimientos operacionales."
                    + "<br/><br/><h3>Herramientas y tecnologías:</h3>"
                    + "<br/>PHP, MySQL, PHP-ML, Arduino, IoT, GPS, sensores especializados, Google Maps, Chart.js, LibreDTE, WhatsApp Business API, Android Studio, Visual Studio, APIs REST, XML, JSON, PDF, Excel, Word y CSV."
                    ,
        proyectos : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Gesti%C3%B3n Modular",  Nombre: "Creación plataforma Gestión Modular"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Agropraxis",            Nombre: "Creación plataforma Agropraxis"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Aguas EAPEC",           Nombre: "Creación plataforma Aguas EAPEC"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP Busafe",                       Nombre: "Creación APP Busafe"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP appCargo",                     Nombre: "Creación APP appCargo"},
            {Link: "https://github.com/tenshi98/proyectos_visual_studio/tree/main/CrossCrane",                Nombre: "Creación APP CrossCrane"},
            {Link: "https://www.simplytech.cl/",                                                              Nombre: "Creación sitio web Simplytech"},
        ]
    },
    {
        Fechas:      "Noviembre 2024 - Presente",
        Empresa:     "Servicios Electrónicos S.A. (Freelance)",
        Puesto:      "FullStack Developer",
        Descripcion:
                    "•	Creación y desarrollo de la plataforma de Bienestar Inacap enfocada en la administración de socios, sus préstamos y bonificaciones."
                    + "<br/>•	Implementación de sistema de notificaciones masivas."
                    + "<br/>•	Implementación exportación de datos (PDF, Excel, Word)."
                    ,
        proyectos : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Bienestar Inacap",Nombre: "Creación plataforma Bienestar Inacap"},
        ]
    },
    {
        Fechas:      "Noviembre 2024 - Presente",
        Empresa:     "Deimos Corp. (Freelance)",
        Puesto:      "FullStack Developer",
        Descripcion:
                    "•	Diseño, maquetación y programación de sitios web."
                    + "<br/>•	Diseño y retoque de imágenes, portadas y otras artes."
                    + "<br/>•	Implementación de SEO y SEM en los sitios.",
        proyectos : [
            {Link: "https://web-deimoscorp.digitalcreations.cl/",     Nombre: "Creación sitio web Deimos Corp"},
            {Link: "https://web-csjpro.digitalcreations.cl/",         Nombre: "Creación sitio web Comercial San Joaquin"},
            {Link: "https://web-deimosmetrics.digitalcreations.cl/",  Nombre: "Creación sitio web Deimos Metrics (Offline)"},
            {Link: "https://web-orionix.digitalcreations.cl/",        Nombre: "Creación sitio web Orionix (Offline)"},
            {Link: "https://web-inverpas.digitalcreations.cl/",       Nombre: "Creación sitio web Inverpas"},
            {Link: "https://web-stepclean.digitalcreations.cl/",      Nombre: "Creación sitio web Step Clean"},
        ]
    },
    {
        Fechas:      "Noviembre 2022 - Presente",
        Empresa:     "Polz Asociados. (Freelance)",
        Puesto:      "FullStack Developer",
        Descripcion:
                    "•	Creación de plataforma Terranía (plataformas de administración, compradores, vendedores, ejecutivos, corredores)."
                    + "<br/>•	Creación plataforma Somos Teatro (plataformas de administración, compañías de teatro y compradores)."
                    + "<br/>•	Implementación de sistema de notificaciones masivas a través de la API de WhatsApp Business."
                    + "<br/>•	Implementación de sistema de notificaciones de correo masivas a través de la API de Brevo."
                    + "<br/>•	Implementación de gráficos simples utilizando la librería charts.js."
                    + "<br/>•	Implementación exportación de datos (PDF, Excel, Word)."
                    + "<br/>•	Implementación importación de datos masivos (CVS o XML)."
                    + "<br/>•	Implementación de mapas dinámicos a través de la API de Google Maps, para la visualización de la ubicación de los terrenos."
                    ,
        proyectos : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Terrania",        Nombre: "Creación plataforma Terrania"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Somos Teatro",    Nombre: "Creación plataforma Somos Teatro"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Vendo mi Campo",  Nombre: "Creación Plataforma Vendo mi Campo"},
            {Link: "https://casascolmena.cl/",                                                          Nombre: "Creación sitio web Casas Colmena (Offline)"},
            {Link: "https://web.lomasdelambert.cl/",                                                    Nombre: "Creación sitio web Lomas de Lambert"},
            {Link: "https://web.terrania.cl/",                                                          Nombre: "Creación sitio web Terrania"},
            {Link: "https://web.somosteatro.cl/",                                                       Nombre: "Creación sitio web Somos Teatro (Offline)"},
        ]
    },
    {
        Fechas:      "Noviembre 2013 - Junio 2023",
        Empresa:     "Simyl S.A. (Freelance)",
        Puesto:      "FullStack Developer",
        Descripcion: "Actualización y mantención de las Plataformas Mantenlubric y Enap-Metro, implementando diversas mejoras y nuevas transacciones a estas plataformas.",
        proyectos : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Mantenlubric",Nombre: "Mantención Plataforma Mantenlubric"},
        ]
    },
    {
        Fechas:      "Junio 2020 - Noviembre 2023",
        Empresa:     "Aktion. (Freelance)",
        Puesto:      "Diseñador Web",
        Descripcion: "Desarrollo del nuevo sitio web, mantenimiento de las redes sociales y soporte en la gestion de los correos.",
        proyectos : [
            {Link: "https://web.aktion.cl/",  Nombre: "Creación sitio web Aktion"},
        ]
    },
    {
        Fechas:      "Mayo 2014 - Mayo 2016",
        Empresa:     "Natural Phone S.A.",
        Puesto:      "Jefe Departamento de Desarrollo de Aplicaciones",
        Descripcion:
                    "<br/><h3>Responsabilidades y funciones:</h3>"
                    + "<br/>•	Dirección y coordinación de proyectos tecnológicos para clientes de Chile, Perú, Colombia y Venezuela."
                    + "<br/>•	Análisis, diseño y desarrollo de soluciones de comunicación empresarial."
                    + "<br/>•	Integración de plataformas de telefonía IP mediante Asterisk."
                    + "<br/>•	Implementación de sistemas de videoconferencia y chat en vivo."
                    + "<br/>•	Desarrollo de aplicaciones móviles nativas para Android e iOS."
                    + "<br/>•	Diseño de aplicaciones orientadas a seguridad y redes sociales."
                    + "<br/>•	Asesoría técnica en adquisición de hardware y software."
                    + "<br/>•	Optimización de infraestructura tecnológica, logrando una reducción de costos del 25%."
                    + "<br/><br/><h3>Herramientas y tecnologías:</h3>"
                    + "<br/>PHP, Laravel 7.3, Android, iOS, Asterisk, telefonía IP, videoconferencias, chat en vivo, hardware y software empresarial."
                    ,
        proyectos : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma TodosComunicados",    Nombre: "Creación Plataforma TodosComunicados"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma ubica tu colectivo",  Nombre: "Creación Plataforma ubica tu colectivo"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Click2Call",                     Nombre: "Mantención Plataforma Click2Call"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/edukAmerica",                    Nombre: "Creación Plataforma EdukAmerica"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/edukclick",                      Nombre: "Creación Plataforma EdukClick"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/MisionEduca",                    Nombre: "Creación Plataforma MisionEduca"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/OIRS San Miguel",                Nombre: "Creación Plataforma OIRS San Miguel"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP Aaazu",                      Nombre: "Creación APP Aaazu"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP AppBuss",                    Nombre: "Creación APP AppBus"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP Approbar",                   Nombre: "Creación APP Approbar"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP AppSeguridad",               Nombre: "Creación APP AppSeguridad"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP Bussan",                     Nombre: "Creación APP Bussan"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP ClickFarma",                 Nombre: "Creación APP Click Farma"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP ClubAmerica",                Nombre: "Creación APP ClubAmerica"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP EasyPago",                   Nombre: "Creación APP Easy Pago"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP Jootes",                     Nombre: "Creación APP Jootes"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP JuntosSomosMas",             Nombre: "Creación APP Juntos Somos Mas"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP Llappa",                     Nombre: "Creación APP Llappa"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP PSVirtual",                  Nombre: "Creación APP PSVirtual"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP RPMClick",                   Nombre: "Creación APP RPMClick"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP SOSAmerica",                 Nombre: "Creación APP SOSAmérica"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP SOSBuin",                    Nombre: "Creación APP SOSBuin"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP SOSClick",                   Nombre: "Creación APP SOSClick"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP SOSLaFlorida",               Nombre: "Creación APP SOSLaFlorida"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP SOSTaxi",                    Nombre: "Creación APP SOSTaxi"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP Supega",                     Nombre: "Creación APP Supega"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP VinaSomosTodos",             Nombre: "Creación APP ViñaSomosTodos"},
            {Link: "http://www.conatacoch.cl/",                                                             Nombre: "Creación Sitio web Conatacoch"},
        ]
    },
    {
        Fechas:      "Enero 2014 - Febrero 2014",
        Empresa:     "Novafoods S.A.",
        Puesto:      "Programador PHP",
        Descripcion:
                    "<br/><h3>Responsabilidades y funciones:</h3>"
                    + "<br/>•	Análisis, diseño y desarrollo de sistemas de gestión empresarial (ERP)."
                    + "<br/>•	Desarrollo e implementación de módulos para administración de compras, ventas, bodegas, producción y planificación."
                    + "<br/>•	Automatización de procesos administrativos y operacionales mediante workflows."
                    + "<br/>•	Desarrollo de sistemas de planificación y control de producción."
                    + "<br/>•	Implementación de soluciones para administración logística y control de inventarios."
                    + "<br/>•	Centralización de información y optimización de procesos internos."
                    + "<br/><br/><h3>Proyectos desarrollados:</h3>"
                    + "<br/><strong>Novasystem ERP</strong>"
                    + "<br/>•	Desarrollo de un sistema ERP para centralizar la gestión de compras y ventas."
                    + "<br/>•	Implementación de módulos de gestión de bodegas, producción y planificación."
                    + "<br/>•	Automatización de procesos mediante workflows predefinidos."
                    + "<br/>•	Reducción de errores administrativos del 40%, según reportes internos."
                    + "<br/><strong>Sistema de Planificación de Producción</strong>"
                    + "<br/>•	Desarrollo de herramientas para planificación y coordinación de procesos productivos."
                    + "<br/>•	Optimización de la gestión interna y tiempos de respuesta."
                    + "<br/>•	Reducción de tiempos de respuesta del 25%, según reportes internos."
                    + "<br/><strong>Mercotáctica – Plataforma Logística</strong>"
                    + "<br/>•	Desarrollo de una plataforma nacional para administración de múltiples bodegas."
                    + "<br/>•	Implementación de inventario en tiempo real."
                    + "<br/>•	Gestión y control de distribución entre bodega central y sucursales."
                    + "<br/>•	Precisión de stock superior al 95%."
                    + "<br/><br/><h3>Herramientas y tecnologías:</h3>"
                    + "<br/>PHP, MySQL, SQL, JavaScript, ERP, Workflows, gestión de inventarios y planificación de producción."
                    ,
    },
    {
        Fechas:      "Octubre 2013 - Diciembre 2013",
        Empresa:     "Chile Digital Limitada",
        Puesto:      "Diseñador Web Wordpress",
        Descripcion:
                    "•	Diseño, maquetación y programación de sitios web basados en Wordpress."
                    + "<br/>•	Diseño y retoque de imágenes, portadas y otras artes."
                    + "<br/>•	Implementación de SEO y SEM en los sitios.",
    },
    {
        Fechas:      "Mayo 2013 - Octubre 2013",
        Empresa:     "Simyl S.A.",
        Puesto:      "Programador PHP",
        Descripcion:
                    "•	Creación del sistema Enap-Metro, el cual es un sistema orientado a la administración de los servicios entregados por Simyl a través de las distintas ordenes de trabajos previamente fijadas en el contrato de servicios."
                    + "<br/>•	Creación del sistema Mantenlubric, el cual es un sistema orientado a la gestión de los puntos de lubricación de las maquinas al interior de las empresas, además de gestionar las bodegas, las cotizaciones y las ventas de la empresa Simyl.",
        proyectos : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Mantenlubric",   Nombre: "Creación y mantención plataforma Enap"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Mantenlubric",   Nombre: "Creación y mantención plataforma Metro"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Mantenlubric",   Nombre: "Creación y mantención plataforma Mantenlubric"},
            {Link: "https://gestionmodular.cl/",                                                       Nombre: "Creación sitio web gestionmodular"},
            {Link: "https://www.simyl.cl/",                                                            Nombre: "Creación sitio web simyl"},
        ]
    },
    {
        Fechas:      "Diciembre 2011 - Abril 2013",
        Empresa:     "Acuarela Digital. (Freelance)",
        Puesto:      "Diseñador de Sitios Web",
        Descripcion: "Responsable del diseño de distintas páginas web dependiendo de las solicitudes de los clientes",
        proyectos : [
            {Link: "https://www.pizzeriadelsol.cl/",               Nombre: "Creación sitio web Pizzería del Sol"},
            {Link: "https://toquededulzura.cl/",                   Nombre: "Mantención sitio web Un toque de dulzura"},
            {Link: "https://www.mcmajustadores.cl/presentacion/",  Nombre: "Creación sitio web MCM Ajustadores Ltda"},
            {Link: "https://www.payasitocascabel.cl/",             Nombre: "Creación sitio web Animaciones infantiles Payasito Cascabel"},
            {Link: "https://www.rifoseguros.cl/",                  Nombre: "Creación sitio web Rifo y Compañía Ltda"},
            {Link: "https://www.vluzpvc.cl/",                      Nombre: "Creación sitio web Proyectos en PVC"},
            {Link: "https://www.inesbengoa.com/",                  Nombre: "Mantención del sitio web Inés Bengoa - Narración Infantil"},
            {Link: "https://www.muralismopublico.com/",            Nombre: "Creación sitio web Itinerario muralistico"},
            {Link: "https://tierrasdeiranzu.com/",                 Nombre: "Creación sitio web Turismo Rural en Navarra"},
            {Link: "https://www.mundoraintxe.com/",                Nombre: "Creación sitio web Mundo raintxe"},
            {Link: "https://cosamiweb.com/",                       Nombre: "Creación sitio web Cosami"},
            {Link: "https://fondacarrera.com/",                    Nombre: "Creación sitio web Fonda Carrera"},
        ]
    },
    {
        Fechas:      "Diciembre 2011 - Abril 2013",
        Empresa:     "Nielsoft Informática Ltda",
        Puesto:      "Analista Datos sección Atención de empleadores",
        Descripcion:
                    "•	Revisión y mantención base de datos sistema PU de Provida."
                    + "<br/>•	Implementación del nuevo informe para el control de Moras presuntas, Rezagos Obligatorios y Voluntarias."
                    + "<br/>•	Creación de informe de control de los ingresos de causas de mora y rezagos de empleadores, con validación y cruce de información del sistema SARINA y PU.",
    },
    {
        Fechas:      "Julio 2011 - Noviembre 2011",
        Empresa:     "Automotora Patricio Hidalgo S.A.",
        Puesto:      "Tesorero General",
        Descripcion:
                    "Ejecución de tareas relacionadas al puesto a través de la plataforma SAP."
                    + "<br/><strong>Tareas:</strong>"
                    + "<br/>•	Ingreso de facturas y cheques al sistema SAP."
                    + "<br/>•	Generación de cheques para pago de proveedores vía SAP."
                    + "<br/>•	Generación de reportes varios a Gerencia.",
    },
    {
        Fechas:      "Marzo 2003 - Junio 2011",
        Empresa:     "Viña Concha y Toro",
        Puesto:      "Puestos Variados",
        Descripcion:
                    "<strong>Analista de tiempos:</strong>"
                    + "<br/>•	Responsable del ingreso de datos en sistema Sap de la empresa."
                    + "<br/>•	Notificación, anulación y retención de las órdenes producidas en las líneas."
                    + "<br/>•	Ingreso de datos a bases de datos Access a través de planillas Excel."
                    + "<br/>•	Administración de base de datos Access."
                    + "<br/>•	Participación en distintos proyectos con metodología TPM."
                    + "<br/><strong>Analista Gestión y Control de la Producción:</strong>"
                    + "<br/>•	Responsable del control de la producción."
                    + "<br/>•	Responsable de la creación de reportes de indicadores de Gestión Total (OEE)."
                    + "<br/>•	Responsable del cierre del periodo de las plantas productivas."
                    + "<br/>•	Responsable del gasto de la actividad, validación de status y cierre técnico de las of del periodo ledger."
                    + "<br/>•	Mantención del sistema de control de tiempos de la empresa, con el cual se controla todo el proceso productivo de la planta, mediante planillas Excel optimizadas con Visual Basic para poder guardar y extraer datos de bases de datos Access."
                    + "<br/>•	Implementación de nuevos informes gerenciales (Resúmenes, Gráficos dinámicos, KPI, OE, OEE, Infoturno) con cruce de información Sap-Access."
                    + "<br/><strong>Analista Mermas proceso productivo:</strong>"
                    + "<br/>•	Responsable de la revisión diaria de las mermas generadas en las líneas."
                    + "<br/>•	Cuadrar informes de winpack y empack en relación a la producción de las líneas."
                    + "<br/>•	Generar y enviar los reportes de las mermas imputadas a las líneas a las distintas aéreas."
                    + "<br/>•	Supervisar y administrar el sistema de productos no conformes vía Sap."
                    + "<br/>•	Generar, analizar y controlar el proceso estadístico de los productos terminados en forma cuantitativa y cualitativa."
                    + "<br/><strong>Soporte Gerencia:</strong>"
                    + "<br/>•	Responsable de la creación de distintas mejoras para la optimización de la información de los distintos departamentos."
                    + "<br/>•	Responsable de la mantención y optimización de las distintas bases de datos usadas en la planta."
                    + "<br/>•	Relator de cursos de capacitación en relación a las mejoras implementadas."
                    + "<br/>•	Gestión del orden en que las órdenes de fabricación son liberadas en relación a la disponibilidad de materiales y el índice de liberación de las órdenes."
                    + "<br/>•	Responsable de la creación de reportes-informes (KPI) de nivel Táctico y Operativo."
                    + "<br/>•	Creación de sistema para llevar el control de las horas extras informadas por el personal, reduciendo en un 70% el tiempo invertido en esto."
                    + "<br/>•	Creación de un sistema de control de las horas extras, bonos por turnos y costo de las horas extras de las distintas empresas externas dentro de la empresa."
                    ,
        proyectos : [
            {Link: "https://github.com/tenshi98/InfoTurno",                                Nombre: "Mantención del sistema InfoTurno"},
            {Link: "https://github.com/tenshi98/InfoTurno",                                Nombre: "Mantención del informe 5 Minutos"},
            {Link: "https://github.com/tenshi98/Descontinuados-Excel/tree/master/horas",   Nombre: "Creación y mantención del sistema de horas extras personal de planta"},
            {Link: "https://github.com/tenshi98/Descontinuados-Excel/tree/master/horas",   Nombre: "Creación y mantención del sistema de horas extras personal externo"},
            {Link: "https://github.com/tenshi98/Descontinuados-Excel/tree/master/mermas",  Nombre: "Creación y mantención del sistema de merma operativa planta"},
            {Link: "https://github.com/tenshi98/Descontinuados-Excel/tree/master/Setup",   Nombre: "Creación y mantención del sistema de tiempos de setup planta"},
            {Link: "https://github.com/tenshi98/InfoTurno",                                Nombre: "Creación y mantención de informes KPI tácticos y operativos"},
            {Link: "https://github.com/tenshi98/InfoTurno",                                Nombre: "Creación de reportes en base a las distintas solicitudes de Gerencia"},
            {Link: "https://github.com/tenshi98/InfoTurno",                                Nombre: "Creación de informes en base a las solicitudes de los departamentos"},
        ]
    },

];

/***********************************************/
var proyectos = [
    {
        IMG:         "assets/project/img_72.jpg",
        Titulo:      "Sitio Web Inverpas",
        Descripcion: "Sitio web la empresa Inverpas Ingeniería SpA desarrolla soluciones IoT y de telemetría para la gestión inteligente del agua, integrando ingeniería especializada, automatización, plataforma cloud propia y monitoreo en tiempo real. Sus sistemas garantizan cumplimiento normativo ante la DGA, alta disponibilidad, seguridad física y digital, respaldo de información, operación autónoma y herramientas de análisis que permiten optimizar la administración de los recursos hídricos con máxima confiabilidad.",
        DatosTec:    "Página web programada sobre el Framework PHP Fat Free Framework, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"Utiliza el servicio interno del servidor para el envio de los correos del formulario de contacto.",
        DescCorta:   "Sitio web la empresa Inverpas Ingeniería SpA desarrolla soluciones IoT y de telemetría para la gestión inteligente del agua, integrando ingeniería especializada, automatización, plataforma cloud propia y monitoreo en tiempo real.",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",              Text: "Servidor Apache"},
            {Img: "assets/icons/fat-free-framework.png",  Text: "Fat Free Framework"},
            {Img: "assets/icons/php.svg",                 Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",              Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",               Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",           Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",                  Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",              Text: "Jquery"},
            {Img: "assets/icons/email.svg",               Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/proyecto_inverpas",   Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://web-inverpas.digitalcreations.cl/",       Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_71.jpg",
        Titulo:      "Sitio Web StepClean",
        Descripcion: "Sitio web la empresa StepClean es una empresa especializada en higiene profesional, sanitización de calzado y aseo industrial para los sectores alimenticio y farmacéutico. Combinamos tecnología especializada, personal altamente capacitado y protocolos alineados con normas como ISO 22000, GMP y POES para garantizar procesos seguros, auditables y libres de contaminación. Nuestro objetivo es ayudar a las organizaciones a proteger la salud de las personas, cumplir con las exigencias regulatorias y mantener los más altos estándares de calidad e inocuidad.",
        DatosTec:    "Página web programada sobre el Framework PHP Fat Free Framework, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"Utiliza el servicio interno del servidor para el envio de los correos del formulario de contacto.",
        DescCorta:   "Sitio web la empresa StepClean es una empresa especializada en higiene profesional, sanitización de calzado y aseo industrial para los sectores alimenticio y farmacéutico.",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",              Text: "Servidor Apache"},
            {Img: "assets/icons/fat-free-framework.png",  Text: "Fat Free Framework"},
            {Img: "assets/icons/php.svg",                 Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",              Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",               Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",           Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",                  Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",              Text: "Jquery"},
            {Img: "assets/icons/email.svg",               Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sitio_web_StepClean",   Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://web-stepclean.digitalcreations.cl/",        Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_70.jpg",
        Titulo:      "Sitio Web Orionix",
        Descripcion: "Sitio web de una empresa PMO Digital Completa que integra una plataforma tecnológica PMI-compliant, consultoría estratégica de expertos PMP e Inteligencia Artificial predictiva. Optimiza tus proyectos, reduce riesgos y escala tu madurez organizacional sin los costos ni tiempos de una oficina de proyectos tradicional.",
        DatosTec:    "Página web programada sobre el Framework PHP Fat Free Framework, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"Utiliza el servicio interno del servidor para el envio de los correos del formulario de contacto.",
        DescCorta:   "Sitio web de una empresa PMO Digital Completa que integra una plataforma tecnológica PMI-compliant, consultoría estratégica de expertos PMP e Inteligencia Artificial predictiva.",
        Tipo:        "SitioWeb",
        Visibilidad: "Ocultar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",              Text: "Servidor Apache"},
            {Img: "assets/icons/fat-free-framework.png",  Text: "Fat Free Framework"},
            {Img: "assets/icons/php.svg",                 Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",              Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",               Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",           Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",                  Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",              Text: "Jquery"},
            {Img: "assets/icons/email.svg",               Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sitio_web_Orionix",   Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://web-orionix.digitalcreations.cl/",        Icon: "fas fa-link", Text: "Sitio Web (Offline)"},
        ]
    },
    {
        IMG:         "assets/project/img_69.jpg",
        Titulo:      "Sitio Web Deimos Metrics (Incompleto por parte del cliente)",
        Descripcion: "Sitio web de una empresa especializada en soluciones integrales de metrología, enfocada en garantizar precisión, confiabilidad y cumplimiento normativo para la industria. Cuenta con amplia experiencia en servicios de calibración en 5 magnitudes metrológicas, ejecutados conforme a normas nacionales e internacionales, asegurando trazabilidad y exactitud en cada proceso.",
        DatosTec:    "Página web programada sobre el Framework PHP Fat Free Framework, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"El sitio se encuentra incompleto debido a que no han brindado toda la informacion solicitada para poder terminarlo.",
        DescCorta:   "Sitio web de una empresa especializada en soluciones integrales de metrología, enfocada en garantizar precisión, confiabilidad y cumplimiento normativo para la industria.",
        Tipo:        "SitioWeb",
        Visibilidad: "Ocultar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",              Text: "Servidor Apache"},
            {Img: "assets/icons/fat-free-framework.png",  Text: "Fat Free Framework"},
            {Img: "assets/icons/php.svg",                 Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",              Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",               Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",           Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",                  Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",              Text: "Jquery"},
            {Img: "assets/icons/email.svg",               Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sitio_web_DeimosMetrics",  Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://web-deimosmetrics.digitalcreations.cl//",      Icon: "fas fa-link", Text: "Sitio Web (Offline)"},
        ]
    },
    {
        IMG:         "assets/project/img_66.jpg",
        Titulo:      "Plataforma Campañas",
        Descripcion:
                    "Plataforma de administración enfocada en la administración de clientes, bodegas, productos, stocks, documentos mercantiles de compra y venta, campañas y partidas."
                    +"Ésta plataforma se centra en el negocio despacho de productos mediante campañas, ingresando sus costos y las partidas a dichas campañas, la generacion de las partidas permite la programacion de rutas por sectores gracias al envio de whatsapp personalizados a cada cliente para su previa confirmacion o rechazo de la reserva de cantidades de producto dentro de la partida."
                    +"La plataforma cuenta con informes que permiten ver las utilidades generadas de cada campaña, gestionar el envio de notificaciones de cobranza y gestionar el ingreso de pagos entre otras caracteristicas.",
        DatosTec:   "Plataforma monolítica programada sobre el Framework PHP Fat Free Framework, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>La Plataforma tiene un sistema de notificaciones a traves de whatsapp."
                    +"Tambien permite la exportación de datos (PDF, Excel, Word).",
        DescCorta:  "Plataforma de administración enfocada en la administración de clientes, bodegas, productos, stocks, documentos mercantiles de compra y venta, campañas y partidas.",
        Tipo:       "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",              Text: "Servidor Apache"},
            {Img: "assets/icons/fat-free-framework.png",  Text: "Fat Free Framework"},
            {Img: "assets/icons/php.svg",                 Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",               Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",              Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",               Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",           Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",                  Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",              Text: "Jquery"},
            {Img: "assets/icons/email.svg",               Text: "Email"},
            {Img: "assets/icons/whatsapp.svg",            Text: "Whatsapp"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20Campa%C3%B1as", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_65.jpg",
        Titulo:      "Sitio Web FrutiHass",
        Descripcion: "Sitio web de una empresa familiar que distribuye y vende productos hortofruticolas de excelencia, con parámetros de calidad y condiciones de alto nivel.",
        DatosTec:    "Página web programada sobre el Framework PHP Fat Free Framework, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"El sitio esta conectado a la plataforma de Gestion interna, la cual es accedida gracias a un mensaje via whatsapp en el cual se consulta la reserva de paltas, una vez aceptado se envia correo automatico al administrador avisando de la reserva.Utiliza el servicio interno del servidor para el envio de los correos del formulario de contacto.",
        DescCorta:   "Sitio web de una empresa familiar que distribuye y vende productos hortofruticolas de excelencia, con parámetros de calidad y condiciones de alto nivel.",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",              Text: "Servidor Apache"},
            {Img: "assets/icons/fat-free-framework.png",  Text: "Fat Free Framework"},
            {Img: "assets/icons/php.svg",                 Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",               Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",              Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",               Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",           Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",                  Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",              Text: "Jquery"},
            {Img: "assets/icons/email.svg",               Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sitio_web_Frutihass", Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://frucomex.cl/",                            Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_64.jpg",
        Titulo:      "Sitio Web Comercial San Joaquin",
        Descripcion: "Sitio web de Soluciones técnicas de alto rendimiento en automatización, metrología y control industrial.",
        DatosTec:    "Página web programada sobre el Framework PHP Fat Free Framework, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"Utiliza el servicio interno del servidor para el envio de los correos del formulario de contacto.",
        DescCorta:   "Sitio web de Soluciones técnicas de alto rendimiento en automatización, metrología y control industrial.",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",              Text: "Servidor Apache"},
            {Img: "assets/icons/fat-free-framework.png",  Text: "Fat Free Framework"},
            {Img: "assets/icons/php.svg",                 Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",              Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",               Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",           Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",                  Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",              Text: "Jquery"},
            {Img: "assets/icons/email.svg",               Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sitio_web_ComercialSanJoaquin",  Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://web-csjpro.digitalcreations.cl/",                    Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_68.jpg",
        Titulo:      "Sitio Web 1Tek",
        Descripcion: "Sitio con información de la empresa, da acceso directo a los clientes a su plataforma, posee funcionamiento estandar de un sitio web de este tipo.",
        DatosTec:    "Página web programada sobre el Framework PHP Fat Free Framework, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"El sitio se encuentra incompleto debido a que no han brindado toda la informacion solicitada para poder terminarlo.",
        DescCorta:   "Sitio con información de la empresa, da acceso directo a los clientes a su plataforma, posee funcionamiento estandar de un sitio web de este tipo.",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",              Text: "Servidor Apache"},
            {Img: "assets/icons/fat-free-framework.png",  Text: "Fat Free Framework"},
            {Img: "assets/icons/php.svg",                 Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",               Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",              Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",               Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",           Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",                  Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",              Text: "Jquery"},
            {Img: "assets/icons/email.svg",               Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sitio_web_1Tek", Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://web.1tek.cl/",                       Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_67.jpg",
        Titulo:      "Plataforma Telemetría",
        Descripcion: "Plataforma enfocada a gestionar las mediciones de telemetría a través de sus distintas interfaces para cada clientes de la empresa. Ofrece la administración de usuarios, de equipos de telemetría, gestión de mantenciones preventivas y de urgencia a los equipos de telemetría, informes agrupados al tipo de servicio ofrecido (medición temperaturas, GPS y niveles de riego en los campos, voltajes de equipo, etc.), entre otras características.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>La Plataforma implementa tecnologías como telemetría y geolocalización GPS en tiempo real basado en tecnología propia (placas Arduino y sensores GPS)"
                    +", notificación masiva con whatsapp a través de la API de WhatsApp Business"
                    +", envío de emails masivos a través del servicio de correos del servidor"
                    +", utilización gráficos simples utilizando la librería charts.js"
                    +", gráficos de mayor complejidad utilizando la librería plotly.js para crear gráficos con unos 10.000 datos a mostrar"
                    +", visualización de los límites de los campos de arado, áreas fumigadas, ruta de los tractores u otros vehículos, etc. gracias a los mapas dinámicos a través de la API de Google Maps"
                    +", previsión meteorológica utilizando la librería PHP ML (Machine Learning)"
                    +", exportación de los datos a archivos (PDF, Excel, Word, Xml)"
                    +", importación de datos masivos a través de archivos CVS o XML"
                    +" y la integración con el SII a través de la API de LibreDTE.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",      Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",         Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",       Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",      Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",       Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",   Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",          Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",      Text: "Jquery"},
            {Img: "assets/icons/android.svg",     Text: "Android"},
            {Img: "assets/icons/chartjs.svg",     Text: "Chart js"},
            {Img: "assets/icons/plotly.svg",      Text: "Plotly js"},
            {Img: "assets/icons/php-ml.png",      Text: "PHP ML"},
            {Img: "assets/icons/arduino.svg",     Text: "Arduino"},
            {Img: "assets/icons/whatsapp.svg",    Text: "Whatsapp"},
            {Img: "assets/icons/email.svg",       Text: "Email"},
            {Img: "assets/icons/php-office.jpg",  Text: "PHP office"},
            {Img: "assets/icons/cplusplus.svg",   Text: "C++"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_1tek",                                               Icon: "fas fa-code",   Text: "Código Fuente"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Gesti%C3%B3n Modular", Icon: "fab fa-github", Text: "Documentación"},
            {Link: "https://web.1tek.cl/",                                                                   Icon: "fas fa-link",   Text: "Sitio web de la empresa"},
        ]
    },
    {
        IMG:         "assets/project/img_27.jpg",
        Titulo:      "Plataforma Bienestar Inacap",
        Descripcion:
                    "Plataforma de administración enfocada en la administración de socios, sus préstamos y bonificaciones, se subdivide en 2 plataformas:"
                    +"<br/><strong> - Plataforma Administración:</strong> Plataforma hecha para administrar a los socios, sus préstamos solicitados, las bonificaciones entregadas, los respectivos pagos, etc."
                    +"<br/><strong> - Plataforma Socios:</strong> Plataforma donde los socios pueden ver solo sus datos, sus prestamos, bonificaciones y sus próximos pagos.",
        DatosTec:   "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>La Plataforma tiene un sistema de notificaciones masivas utilizando el servicio correo interno del servidor."
                    +"Tambien permite la exportación de datos (PDF, Excel, Word).",
        DescCorta:  "Plataforma de administración enfocada en la administración de socios, sus préstamos y bonificaciones.",
        Tipo:       "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
            {Img: "assets/icons/email.svg",      Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20Bienestar%20Inacap", Icon: "fab fa-github", Text: "Documentación"},
            {Link: "https://github.com/tenshi98/Trabajo_Propios_Demos/tree/main/Bienestar_Inacap",           Icon: "fas fa-cogs",   Text: "Demo"},
        ]
    },
    {
        IMG:         "assets/project/img_26.jpg",
        Titulo:      "Sitio Web Deimos Corp",
        Descripcion: "Sitio web de Soluciones de ingeniería y gestión de proyectos para diversas industrias.",
        DatosTec:    "Página web programada sobre el Framework PHP Fat Free Framework, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"Utiliza el servicio interno del servidor para el envio de los correos del formulario de contacto.",
        DescCorta:   "Sitio web de Soluciones de ingeniería y gestión de proyectos para diversas industrias.",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",              Text: "Servidor Apache"},
            {Img: "assets/icons/fat-free-framework.png",  Text: "Fat Free Framework"},
            {Img: "assets/icons/php.svg",                 Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",              Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",               Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",           Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",                  Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",              Text: "Jquery"},
            {Img: "assets/icons/email.svg",               Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sites_deimoscorp", Icon: "fas fa-code", Text: "Código Fuente (Version antigua)"},
            {Link: "https://web-deimoscorp.digitalcreations.cl/",  Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_7.jpg",
        Titulo:      "Plataforma SimpliVet",
        Descripcion:
                    "Plataforma de negocios enfocada a ofrecer el servicio de gestión de veterinarias, esta plataforma se subdivide en 3 plataformas:"
                    +"<br/><strong> - Plataforma Administración:</strong> Plataforma hecha para administrar a los clientes, en este caso las veterinarias y hacer las facturaciones mensuales por los servicios."
                    +"<br/><strong> - Plataforma Clientes:</strong> Plataforma de atención de mascotas, llevando el detalle de las vacunas, atenciones, hospitalizaciones y cirugías. También permite administrar los centros, losservicios, los productos a la venta, los empleados y las bodegas, dependiendo de la configuración de la cuenta, puede enviar notificaciones por email y por whatsapp."
                    +"<br/><strong> - Plataforma Tutores:</strong> Plataforma que permite al tutor ver todos sus datos y sus mascotas, el detalle de cada mascota, sus vacunas, sus cirugías, calendario de vacunas, etc.",
        DatosTec:   "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>La Plataforma implementa tecnologías como notificación masiva con whatsapp a través de la API de WhatsApp Business"
                    +", envío de emails masivos a través del servicio de correos del servidor"
                    +", utilización gráficos simples utilizando la librería charts.js"
                    +" y la exportación de los datos a archivos (PDF, Excel, Word, Xml)",
        DescCorta:   "Plataforma de negocios enfocada a ofrecer el servicio de gestión de veterinarias.",
        Tipo:        "Plataforma",
        Visibilidad: "Ocultar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
            {Img: "assets/icons/whatsapp.svg",   Text: "Whatsapp"},
            {Img: "assets/icons/email.svg",      Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20SimpliVet", Icon: "fab fa-github", Text: "Documentación"},
            {Link: "https://simplivet.cl/",                                                         Icon: "fas fa-link",   Text: "Sitio web de la empresa (Offline)"},
            {Link: "https://github.com/tenshi98/Trabajo_Propios_Demos/tree/main/SimpliVet",         Icon: "fas fa-cogs",   Text: "Demo"},
        ]
    },
    {
        IMG:         "assets/project/img_18.jpg",
        Titulo:      "Sitio Web SimpliVet",
        Descripcion: "Sitio web de presentación del software de gestión para centros veterinarios.",
        DatosTec:    "Página web programada en PHP puro, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Ocultar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://simplivet.cl/", Icon: "fas fa-link", Text: "Sitio Web (Offline)"},
        ]
    },
    {
        IMG:         "assets/project/img_8.jpg",
        Titulo:      "Sitio Web Simplytech",
        Descripcion: "Sitio con información de la empresa, da acceso directo a los clientes a su plataforma, posee funcionamiento estandar de un sitio web de este tipo.",
        DatosTec:    "Página web programada en PHP puro, se utiliza Bootstrap 5 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://www.simplytech.cl/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_1.jpg",
        Titulo:      "Plataforma Gestión Modular",
        Descripcion: "Plataforma enfocada a gestionar las mediciones de telemetría a través de sus distintas interfaces para cada clientes de la empresa. Ofrece la administración de usuarios, de equipos de telemetría, gestión de mantenciones preventivas y de urgencia a los equipos de telemetría, informes agrupados al tipo de servicio ofrecido (medición temperaturas, GPS y niveles de riego en los campos, voltajes de equipo, etc.), entre otras características.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>La Plataforma implementa tecnologías como telemetría y geolocalización GPS en tiempo real basado en tecnología propia (placas Arduino y sensores GPS)"
                    +", notificación masiva con whatsapp a través de la API de WhatsApp Business"
                    +", envío de emails masivos a través del servicio de correos del servidor"
                    +", utilización gráficos simples utilizando la librería charts.js"
                    +", gráficos de mayor complejidad utilizando la librería plotly.js para crear gráficos con unos 10.000 datos a mostrar"
                    +", visualización de los límites de los campos de arado, áreas fumigadas, ruta de los tractores u otros vehículos, etc. gracias a los mapas dinámicos a través de la API de Google Maps"
                    +", previsión meteorológica utilizando la librería PHP ML (Machine Learning)"
                    +", exportación de los datos a archivos (PDF, Excel, Word, Xml)"
                    +", importación de datos masivos a través de archivos CVS o XML"
                    +" y la integración con el SII a través de la API de LibreDTE.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",      Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",         Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",       Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",      Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",       Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",   Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",          Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",      Text: "Jquery"},
            {Img: "assets/icons/android.svg",     Text: "Android"},
            {Img: "assets/icons/chartjs.svg",     Text: "Chart js"},
            {Img: "assets/icons/plotly.svg",      Text: "Plotly js"},
            {Img: "assets/icons/php-ml.png",      Text: "PHP ML"},
            {Img: "assets/icons/arduino.svg",     Text: "Arduino"},
            {Img: "assets/icons/whatsapp.svg",    Text: "Whatsapp"},
            {Img: "assets/icons/email.svg",       Text: "Email"},
            {Img: "assets/icons/php-office.jpg",  Text: "PHP office"},
            {Img: "assets/icons/cplusplus.svg",   Text: "C++"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Simplytech",                                         Icon: "fas fa-code",   Text: "Código Fuente"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Gesti%C3%B3n Modular", Icon: "fab fa-github", Text: "Documentación"},
            {Link: "https://www.simplytech.cl/",                                                             Icon: "fas fa-link",   Text: "Sitio web de la empresa"},
        ]
    },
    {
        IMG:         "assets/project/img_4.jpg",
        Titulo:      "Plataforma Terranía",
        Descripcion: "Plataforma enfocada en la gestión de venta de los terrenos para cada línea de negocios, gestionando de principio a fin cada negociación con las empresas interesadas de forma separada para cada terreno.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>La Plataforma implementa tecnologías como notificación masiva de correo masivas a través de la API de Brevo"
                    +", exportación de los datos a archivos (PDF, Excel, Word)"
                    +", importación de datos masivos a través de archivos CVS o XML"
                    +" y la visualización de terrenos a través de la API de Google Maps.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
            {Img: "assets/icons/email.svg",      Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma Terrania", Icon: "fab fa-github", Text: "Documentación"},
            {Link: "https://web.terrania.cl/",                                                   Icon: "fas fa-link",   Text: "Sitio web de la empresa"},
        ]
    },
    {
        IMG:         "assets/project/img_11.jpg",
        Titulo:      "Sitio Web Terranía",
        Descripcion:
                    "Sitio web que muestra un listado de terrenos disponibles para la compra, separandolos por lineas de negocios, por region y comuna.",
        DatosTec:    "Página web programada en PHP puro, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>El sitio web obtiene los datos mostrados a través de un webservice donde se utiliza la direccion IP el usuario que accede al sitio, "
                    +"muestra 4 terrenos destacados cerca de la ubicación entregada por dicha IP, para el caso en que no encuentre terrenos cerca, "
                    +"mostrará 4 terrenos de Chile seleccionados de forma aleatoria.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",       Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",          Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",       Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",        Text: "CSS-3"},
            {Img: "assets/icons/js.svg",           Text: "Javascript"},
            {Img: "assets/icons/bootstrap.svg",    Text: "Bootstrap 5"},
            {Img: "assets/icons/jquery.svg",       Text: "Jquery"},
            {Img: "assets/icons/web-transfer.svg", Text: "Web Services"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sitio_web_Terrania", Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://web.terrania.cl/",                       Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_0.jpg",
        Titulo:      "Plataforma Vendo mi Campo",
        Descripcion: "Plataforma que sirve como base de datos y gestión en la venta o arriendo de los terrenos en la línea de negocios Campos (aquellos que solo permiten el cultivo, no la construcción), esta base de datos es mostrada en el sitio web de la empresa vendomicampo.cl a través de varios webservices.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar"
                    +"<br>La plataforma hace el envío de correos masivos a través del servicio de Brevo.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
            {Img: "assets/icons/email.svg",      Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20Vendo%20mi%20Campo", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_5.jpg",
        Titulo:      "Plataforma Somos Teatro",
        Descripcion: "Plataforma enfocada en la gestión de venta de obras de teatro a las empresas interesadas, gestionando de principio a fin cada negociación con las empresas de forma separada para cada caso.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>La plataforma hace el envío de correos masivos a través del servicio de Brevo.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Ocultar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
            {Img: "assets/icons/email.svg",      Text: "Email"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20Somos%20Teatro", Icon: "fab fa-github", Text: "Documentación"},
            {Link: "https://web.somosteatro.cl/",                                                        Icon: "fas fa-link",   Text: "Sitio web de la empresa (Offline)"},
        ]
    },
    {
        IMG:         "assets/project/img_12.jpg",
        Titulo:      "Sitio Web Somos Teatro",
        Descripcion: "Sitio web de la empresa, esta se conecta con la plataforma de administración a través de Web Services para obtener las obras y su detalle.",
        DatosTec:    "Página web programada en PHP puro, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>Esta Página web obtiene los datos a mostrar a partir de un webservice programado en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, este webservice esta montado en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Ocultar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://web.somosteatro.cl/", Icon: "fas fa-link", Text: "Sitio Web (Offline)"},
        ]
    },
    {
        IMG:         "assets/project/img_9.jpg",
        Titulo:      "Sitio Web Casas Colmena",
        Descripcion: "Sitio web de acceso a los interesados en kit de casas prefabricadas, posee funcionamiento estandar de un sitio web de este tipo.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://casascolmena.cl/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_10.jpg",
        Titulo:      "Sitio Web Lomas de Lambert",
        Descripcion: "Sitio web de acceso para los interesados en comprar una parcela en esta zona, muestra todos los datos de las personas que conforman dicha empresa y posee un formulario de contacto para poder solicitar más información.",
        DatosTec:    "Página web programada en PHP puro, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",    Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",     Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg", Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",        Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",    Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sitio_web_LomasLambert", Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://web.lomasdelambert.cl/",                     Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_13.jpg",
        Titulo:      "Sitio Web Aktion",
        Descripcion: "Sitio web con información de esta firma de contadores, contiene informacion de la empresa, sus trabajadores y posee un formulario de contacto con el cual se puede solicitar los servicios.",
        DatosTec:    "Página web programada en PHP puro, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/html-5.svg",    Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",     Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg", Text: "Bootstrap 5"},
            {Img: "assets/icons/js.svg",        Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",    Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/sitio_web_aktion", Icon: "fas fa-code", Text: "Código Fuente"},
            {Link: "https://web.aktion.cl/",                       Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_0.jpg",
        Titulo:      "Plataforma Agropraxis",
        Descripcion: "Servicio de consolidación de la carga Frutícola embarcada en contenedores. Se controla el cumplimiento de las instrucciones de carga (cargas específicas). Control de las condiciones de transporte instruidas a la naviera, estiba, sellado y registro de temperaturas. Terminada la faena se emite informe oficial de la actividad desarrollada, documento que será requerido por el seguro de carga en caso de algún siniestro.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20Agropraxis", Icon: "fab fa-github", Text: "Documentación"},
            {Link: "https://agropraxisgroup.cl/",                                                    Icon: "fas fa-link",   Text: "Sitio web de la empresa"},
        ]
    },
    {
        IMG:         "assets/project/img_3.jpg",
        Titulo:      "Plataforma Aguas EAPEC",
        Descripcion:
                    "Plataforma diseñada para gestionar la facturación de los medidores de aguas, entre sus características se encuentran la gestión de los clientes, la gestión del medidor o los remarcadores instalados en su propiedad, historial de mediciones, facturaciones, pagos, cortes, reposiciones y retiro de medidores, además de los distintos informes."
                    +"<br/> Corre en un servidor con PHP 5.3 y no ha tenido mantención desde el 2019, pero sigue funcionando correctamente y no han reportado ninguna falla.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar."
                    +"<br>La plataforma permite importar los datos de las mediciones a través de un archivo CSV ya estructurado, también permite exportar archivos de índole legal en los distintos formatos solicitados por las entidades."
                    +"<br>Facturación directa de las boletas electrónica con el SII a través del servicio LibreDTE."
                    +"<br>Notificación y envío automático de correos a los clientes (entrega de factura y aviso de término del periodo de pago).",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
            {Img: "assets/icons/email.svg",      Text: "Email"},
            {Img: "assets/icons/php-office.jpg", Text: "PHP office"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20Aguas%20EAPEC", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_28.jpg",
        Titulo:      "APP Busafe",
        Descripcion: "Aplicación Android diseñada para la gestión de los pasajeros y conductores de furgones escolares, se encarga de notificar al apoderado del niño cuando el furgón está cerca y de notificarlo cuando llega a su colegio, mientras que para el chofer del furgón se encarga de notificarle los niños que no asistirán dándole nuevas rutas alternativas por el pasajero faltante.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20Busafe", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_29.jpg",
        Titulo:      "APP appCargo",
        Descripcion:
                    "Aplicación Android diseñada para la gestión de los contenedores desocupados en el viaje de vuelta de los camiones, ofreciendo la posibilidad de mover cargas a un costo inferior al arrendamiento de un contenedor completo."
                    +"<br/>Desgraciadamente nunca vio la luz debido a que no se ponían de acuerdo con las tasas de participación del transportista, la empresa que ofrece la APP y los socios del negocio.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20appCargo", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_0.jpg",
        Titulo:      "APP CrossCrane",
        Descripcion: "Aplicación de escritorio diseñada para mostrar el estado de las grúas plumas de la plataforma gestión modular.",
        DatosTec:    "Aplicación nativa Windows hecha con Visual Studio utilizando .NET como lenguaje de programación."
                    +"<br>Esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/dotnet.svg",          Text: ".NET"},
            {Img: "assets/icons/visual-studio.svg",   Text: "Visual Studio"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/proyectos_visual_studio/tree/main/CrossCrane", Icon: "fas fa-code", Text: "Código Fuente"},
        ]
    },
    {
        IMG:         "assets/project/img_14.jpg",
        Titulo:      "Sitio Web Conatacoch",
        Descripcion: "Sitio web del gremio de colectivos, es una fusión de sitio web con un blog y otros servicios. La administra el presidente del gremio.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "http://www.conatacoch.cl/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_0.jpg",
        Titulo:      "Plataforma TodosComunicados",
        Descripcion:
                    "Plataforma que haciendo uso de las tecnologías (HTML5, CS3, Jquery, html sockets, etc.) implementaba la videoconferencia grupal hasta 4 participantes, antes de la llegada de Zoom o Google Meet."
                    +"<br/>Desgraciadamente no dispongo de ninguna captura de pantalla ni tampoco se encuentra en uso actualmente.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20TodosComunicados", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_0.jpg",
        Titulo:      "Plataforma ubica tu colectivo",
        Descripcion:
                    "Plataforma enfocada en indicar el tiempo de espera de llegada a un paradero del próximo colectivo mas cercano a este."
                    +"<br/>Desgraciadamente no dispongo de ninguna captura de pantalla ni tampoco se encuentra en uso actualmente.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20ubica%20tu%20colectivo", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_30.jpg",
        Titulo:      "Click2Call",
        Descripcion: "Plataforma diseñada para conectar una pagina web a un llamado telefónico (teléfono físico) configurado previamente, permitía varias instancias.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "Otros",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-PHP/tree/main/click2call_v2", Icon: "fas fa-code",   Text: "Código Fuente v2"},
            {Link: "https://github.com/tenshi98/Descontinuados-PHP/tree/main/click2call_v3", Icon: "fas fa-code",   Text: "Código Fuente v3"},
            {Link: "https://github.com/tenshi98/Descontinuados-PHP/tree/main/click2call_v4", Icon: "fas fa-code",   Text: "Código Fuente v4"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Click2Call",      Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_31.jpg",
        Titulo:      "Plataforma edukAmerica",
        Descripcion: "Plataforma clon de edukclick, donde se ofrecían cursos impartidos por las estrellas del canal América TV.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/edukAmerica", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_32.jpg",
        Titulo:      "Plataforma edukclick",
        Descripcion: "Plataforma de educación tipo Moddle.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/edukclick", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_33.jpg",
        Titulo:      "Plataforma MisionEduca",
        Descripcion: "Plataforma clon de edukclick, donde se ofrecían cursos impartidos por los pastores.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/MisionEduca", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_34.jpg",
        Titulo:      "OIRS San Miguel",
        Descripcion:
                    "Plataforma diseñada para hacer la solicitud de información a la municipalidad, mantenía un registro de las solicitudes y las respuestas a estas."
                    +"<br/>También ofrece toda la información de la persona procesada en la municipalidad.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "Otros",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",     Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",        Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",      Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",     Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",      Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg",  Text: "Bootstrap 2"},
            {Img: "assets/icons/js.svg",         Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",     Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-PHP/tree/main/sm_OIRS",           Icon: "fas fa-code",   Text: "Código Fuente"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/OIRS%20San%20Miguel", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_35.jpg",
        Titulo:      "APP Aaazu",
        Descripcion: "Aplicación Android hecha para poder pagar con el celular en los puntos de la red de Pago Efectivo, además tenía una interacción con la app ClubAmerica, en donde se podían hacer apuestas utilizando el saldo de la APP.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Aplicación nativa IOS hecha con Xcode utilizando C++ como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Estas aplicaciones obtienen los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/ios.svg",             Text: "IOS"},
            {Img: "assets/icons/xcode.svg",           Text: "Xcode"},
            {Img: "assets/icons/cplusplus.svg",       Text: "Frontend - C++"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20Aaazu", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_36.jpg",
        Titulo:      "APP appBuss",
        Descripcion: "Aplicación Android hecha para que el transporte público pudiera enviarse alertas de emergencia entre ellos creando una red de seguridad, lamentablemente solo conservo los logos de la APP.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20AppBuss", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_37.jpg",
        Titulo:      "APP Approbar",
        Descripcion:
                    "Aplicación Android hecha para poder acceder a la información de cualquier producto de un supermercado adherido solo escaneando su código de barras, una vez escaneado mostraría su aporte energético, si tiene preservantes, etc."
                    +"<br/>El proyecto fracaso porque los supermercados no estaban interesados y porque no se podía implementar el tema de la base de datos en base al código de barras del producto, ya que, para un mismo producto, dependiendo de la zona (hablando de Perú), llevaba un código de barras distinto.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20Approbar", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_0.jpg",
        Titulo:      "APP AppSeguridad",
        Descripcion:
                    "Aplicación Android de seguridad ofrecida para el público en general que se encargaba de registrar eventos en un mapa, con niveles de peligro del evento y un registro de éste, permitía indicar mediante vibraciones del celular si uno estaba entrando a un área conflictiva."
                    +"<br/>Desgraciadamente no dispongo de ninguna captura de pantalla ni tampoco se encuentra en uso actualmente.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Android/tree/master/AppSeguridad", Icon: "fas fa-code",   Text: "Código Fuente"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20AppSeguridad",   Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_38.jpg",
        Titulo:      "APP Bussan",
        Descripcion:
                    "Aplicación Android que podría ser la evolución de la APP Busafe, mezcla las características de dicha aplicación, mas las características de la aplicación SOSClick y la aplicacion AppBuss para obtener esta aplicación."
                    +"<br/>Además, ofrecía una aplicación para tablets para los choferes, con la idea de que fueran utilizadas en el Transantiago para reemplazar el sistema de seguridad que en ese tiempo lo ofrecía la empresa Sonda."
                    +"<br/>Fracaso porque en ese tiempo, Carlos Valenzuela, le presento la idea completa, más sus flujos y la lógica de funcionamiento y procesos a la persona que unos meses más tarde crearía la APP Sosafe, apoyada por el gobierno de ese entonces, matando por completo esta APP.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20Bussan", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_39.jpg",
        Titulo:      "APP ClickFarma",
        Descripcion:
                    "Aplicación Android que permitía acceder a un vademecum de un determinado remedio solo escaneando su código de barras con la cámara del celular, ver el stock de un determinado remedio de la farmacia mas cercana a tu ubicación y una agenda que te recordaba con una alarma el remedio que te tocaba."
                    +"<br/>La APP fracaso porque todas sus funciones eran irreales, la base de datos con códigos de barras iba a ser enorme, cada farmacia gestiona su stock con programas diferentes entre una y otra, por lo que se debía hacer una implementación nueva para cada una, además de que se tenía que negociar con cada una para ver si permitían el acceso a sus bases de datos, y el tema de las alarmas podía ser fácilmente reemplazado con la alarma del celular.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Android/tree/master/click_farma", Icon: "fas fa-code",   Text: "Código Fuente"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20ClickFarma",    Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_40.jpg",
        Titulo:      "APP ClubAmerica",
        Descripcion: "Aplicación Android hecha para poder participar en el programa del mismo nombre en el canal peruano América TV.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Aplicación nativa IOS hecha con Xcode utilizando C++ como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Estas aplicaciones obtienen los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/ios.svg",             Text: "IOS"},
            {Img: "assets/icons/xcode.svg",           Text: "Xcode"},
            {Img: "assets/icons/cplusplus.svg",       Text: "Frontend - C++"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20ClubAmerica", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_41.jpg",
        Titulo:      "APP EasyPago",
        Descripcion: "Aplicación Android que permitía pagar con el celular en todos los almacenes y bazares del Perú conectados al servicio de Pago Fácil, después se transformó en la APP Aaazu.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Aplicación nativa IOS hecha con Xcode utilizando C++ como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Estas aplicaciones obtienen los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/ios.svg",             Text: "IOS"},
            {Img: "assets/icons/xcode.svg",           Text: "Xcode"},
            {Img: "assets/icons/cplusplus.svg",       Text: "Frontend - C++"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Android/tree/master/EasyPago", Icon: "fas fa-code",   Text: "Código Fuente"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20EasyPago",   Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_42.jpg",
        Titulo:      "APP Jootes",
        Descripcion: "Aplicación Android Chat Roulette para conversar con personas del sexo opuesto durante 30 segundos.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Android/tree/master/Jootes",     Icon: "fas fa-code",   Text: "Código Fuente v1"},
            {Link: "https://github.com/tenshi98/Descontinuados-Android/tree/master/Jootes%202", Icon: "fas fa-code",   Text: "Código Fuente v2"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20Jootes",       Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_43.jpg",
        Titulo:      "APP Juntos Somos Mas",
        Descripcion: "Aplicación Android de opinión para el partido político PS, funcionaba de forma similar a un foro con algunas ligeras modificaciones.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20JuntosSomosMas", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_44.jpg",
        Titulo:      "APP Llappa",
        Descripcion: "Aplicación Android mutante que mezclaba la opción de tener una sim virtual para poder hacer llamadas a un costo inferior al de las empresas chilenas y una aplicación de concursos, nunca vio la luz debido a que no se definió qué tipo de aplicación era.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Aplicación nativa IOS hecha con Xcode utilizando C++ como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Estas aplicaciones obtienen los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/ios.svg",             Text: "IOS"},
            {Img: "assets/icons/xcode.svg",           Text: "Xcode"},
            {Img: "assets/icons/cplusplus.svg",       Text: "Frontend - C++"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20Llappa", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_45.jpg",
        Titulo:      "APP PSVirtual",
        Descripcion: "Aplicación Android clon de la app Juntos Somos Mas, ofrecía exactamente lo mismo.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20PSVirtual", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_46.jpg",
        Titulo:      "APP RPMClick",
        Descripcion: "Aplicación Android clon de la APP SOSClick, tiene mas o menos las mismas características.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20RPMClick", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_47.jpg",
        Titulo:      "APP SOSAmerica",
        Descripcion: "Aplicación Android de seguridad ofrecida por el canal de Perú América TV.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Aplicación nativa IOS hecha con Xcode utilizando C++ como lenguaje de programación y Sqlite como base de datos local."
                    +"<br>Estas aplicaciones obtienen los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/ios.svg",             Text: "IOS"},
            {Img: "assets/icons/xcode.svg",           Text: "Xcode"},
            {Img: "assets/icons/cplusplus.svg",       Text: "Frontend - C++"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Android/tree/master/SosAmerica", Icon: "fas fa-code",   Text: "Código Fuente"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20SOSAmerica",   Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_48.jpg",
        Titulo:      "APP SOSBuin",
        Descripcion: "Aplicación Android clon de la APP SOSClick, ofrecida en exclusiva para la comuna de Buin.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20SOSBuin", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_49.jpg",
        Titulo:      "APP SOSClick",
        Descripcion:
                    "Aplicación Android de seguridad ofrecida para el público en general, entre sus características estaban la de crear redes de seguridad, envío de notificaciones de seguridad y encontrar mi dispositivo."
                    +"<br/>Actualmente se le han agregado mas funcionalidades, pero mantiene las definidas en un inicio.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20SOSClick", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_50.jpg",
        Titulo:      "APP SOSLaFlorida",
        Descripcion: "Aplicación Android clon de la APP SOSClick, ofrecida en exclusiva para la comuna de la Florida.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20SOSLaFlorida", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_51.jpg",
        Titulo:      "APP SOSTaxi",
        Descripcion: "Aplicación Android hecha para la seguridad de los taxistas, también existe una aplicación para los pasajeros, su funcionamiento asemeja lo que hace Didi o Uber.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20SOSTaxi", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_52.jpg",
        Titulo:      "APP Supega",
        Descripcion: "Aplicación Android que permite generar y aceptar ofertas de trabajo.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Android/tree/master/supega_ofertador",  Icon: "fas fa-code",   Text: "Código Fuente Ofertador"},
            {Link: "https://github.com/tenshi98/Descontinuados-Android/tree/master/supega_trabajador", Icon: "fas fa-code",   Text: "Código Fuente Trabajador"},
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20Supega",              Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_53.jpg",
        Titulo:      "APP VinaSomosTodos",
        Descripcion: "Aplicación Android clon de la APP SOSClick, ofrecida en exclusiva para la comuna de Viña del Mar.",
        DatosTec:    "Aplicación nativa android hecha con Android Studio utilizando Java como lenguaje de programación y Sqlite como base de datos local, esta aplicación obtiene los datos a mostrar a partir de una REST Api programada en PHP puro, utilizando una base de datos MYSQL para almacenar los datos utilizados, esta REST Api esta montada en un servidor Apache.",
        DescCorta:   "",
        Tipo:        "APP",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/android.svg",         Text: "Android"},
            {Img: "assets/icons/android-studio.svg",  Text: "Android Studio"},
            {Img: "assets/icons/java.svg",            Text: "Frontend - Java"},
            {Img: "assets/icons/sqlite.svg",          Text: "Frontend - Sqlite"},
            {Img: "assets/icons/apache.svg",          Text: "Backend - Servidor Apache"},
            {Img: "assets/icons/php.svg",             Text: "Backend - PHP"},
            {Img: "assets/icons/mysql.svg",           Text: "Backend - MYSQL"},
            {Img: "assets/icons/rest-api.svg",        Text: "Backend - REST Api"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/APP%20VinaSomosTodos", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_15.jpg",
        Titulo:      "Sitio Web Inés Bengoa - Narración Infantil",
        Descripcion:
                    "En este sitio solo hice una mantención de plugins y correcciones visuales debido a algunas incompatibilidades entre plugins."
                    +"<br/> Actualmente fue rediseñada sobre otra arquitectura.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://www.inesbengoa.com/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_16.jpg",
        Titulo:      "Sitio Web Itinerario muralístico",
        Descripcion: "Creación del sitio en wordpress a partir de la versión antigua hecha en html y javascript.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://www.muralismopublico.com/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_17.jpg",
        Titulo:      "Sitio Web Turismo Rural en Navarra",
        Descripcion:
                    "Creación del sitio en wordpress a partir de la versión antigua hecha en joomla."
                    +"<br/> Actualmente fue rediseñada sobre otra arquitectura manteniendo casi todas sus caracteristicas.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://tierrasdeiranzu.com/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_19.jpg",
        Titulo:      "Sitio Web Pizzeria del Sol",
        Descripcion: "Creación del sitio en wordpress a partir de la versión antigua hecha en HTML.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://www.pizzeriadelsol.cl/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_23.jpg",
        Titulo:      "Sitio Web Mundo raintxe",
        Descripcion: "Creación del sitio en wordpress a partir de la versión antigua hecha en wordpress, pero esta versión antigua tenia incompatibilidades con los plugins instalados, por lo que se solicitó una version hecha desde 0.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://www.mundoraintxe.com", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_24.jpg",
        Titulo:      "Sitio Web Cosami",
        Descripcion: "Creación del sitio en wordpress a partir de una maqueta y utilizando otros sitios del mismo tipo como referencia.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://cosamiweb.com/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_21.jpg",
        Titulo:      "Sitio Web Rifo y Compañía Ltda",
        Descripcion: "Creación del sitio en wordpress clonando lo que ya tenia hecho en HTML.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://www.rifoseguros.cl/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_20.jpg",
        Titulo:      "Sitio Web Animaciones infantiles Payasito Cascabel",
        Descripcion: "Creación del sitio en wordpress a partir de una maqueta en jpg.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://www.payasitocascabel.cl/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_25.jpg",
        Titulo:      "Sitio Web Fonda Carrera",
        Descripcion: "Creación del sitio en wordpress a partir de reuniones y solicitudes del cliente, se reciben los bosquejos y una especie de maqueta con lo que se había negociado.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://fondacarrera.com/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_6.jpg",
        Titulo:      "Plataforma Mantenlubric",
        Descripcion: "Este sistema está enfocado a la gestión de lubricación de las máquinas y sus puntos, todo se gestiona a través de contratos donde se indica el número de lubricaciones dentro del año, además poder programas mantenciones preventivas o de emergencia. Posee transacciones para gestionar a los usuarios (con un control de permisos según sus roles), las máquinas, los trabajadores, las bodegas, las compras y ventas, los vendedores y sus negociaciones, entre otras.",
        DatosTec:    "Plataforma monolítica programada en PHP puro, utiliza una base de datos MYSQL para guardar los datos, se utiliza Bootstrap 3 para el apartado visual, javascript, jquery y otras librerías similares para la parte funcional, el sistema esta montado en un servidor Apache Estandar.",
        DescCorta:   "",
        Tipo:        "Plataforma",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
            {Img: "assets/icons/html-5.svg",    Text: "HTML-5"},
            {Img: "assets/icons/css-3.svg",     Text: "CSS-3"},
            {Img: "assets/icons/bootstrap.svg", Text: "Bootstrap 3"},
            {Img: "assets/icons/js.svg",        Text: "Javascript"},
            {Img: "assets/icons/jquery.svg",    Text: "Jquery"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Trabajo_Imagenes/tree/main/Plataforma%20Mantenlubric", Icon: "fab fa-github", Text: "Documentación"},
            {Link: "https://www.simyl.cl/",                                                            Icon: "fas fa-link",   Text: "Sitio web de la empresa"},
        ]
    },
    {
        IMG:         "assets/project/img_22.jpg",
        Titulo:      "Sitio Web Simyl",
        Descripcion: "Creación del sitio en wordpress a partir de la versión antigua hecha también en wordpress.",
        DatosTec:    "Sistema de gestión de contenidos (CMS), montado en un servidor Apache, esta programado utilizando PHP como base, tambien utiliza MYSQL como base de datos.",
        DescCorta:   "",
        Tipo:        "SitioWeb",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/wordpress.svg", Text: "CMS WordPress"},
            {Img: "assets/icons/apache.svg",    Text: "Servidor Apache"},
            {Img: "assets/icons/php.svg",       Text: "Sistema programado en PHP"},
            {Img: "assets/icons/mysql.svg",     Text: "Base de datos MYSQL"},
        ],
        Links : [
            {Link: "https://www.simyl.cl/", Icon: "fas fa-link", Text: "Sitio Web"},
        ]
    },
    {
        IMG:         "assets/project/img_54.jpg",
        Titulo:      "Informe 5 Minutos",
        Descripcion: "Informe que permite descargar la información en bruto generada por la plantilla Inforturno, para su posterior uso en la generación de tablas dinámicas y gráficos, este archivo se conecta a una base de datos access a través del servicio de Origenes de bases de Datos (ODBC) del sistema operativo para obtener los datos.",
        DatosTec:    "Planilla que obtiene sus datos desde una base de datos access a través del ODBC de windows, luego organiza los datos, crea graficos, tablas y otras funcionalidades programadas utilizando Visual Basic.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/access.svg",  Text: "Conexion de BD Access"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/InfoTurno", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_55.jpg",
        Titulo:      "Horas extras",
        Descripcion: "Archivo para cotejar las horas extras informadas con las horas extras de la plataforma de marcaje, este archivo se conecta a una base de datos access a través del servicio de Origenes de bases de Datos (ODBC) del sistema operativo para obtener los datos.",
        DatosTec:    "Planilla que obtiene sus datos desde una base de datos access a través del ODBC de windows, luego organiza los datos, crea graficos, tablas y otras funcionalidades programadas utilizando Visual Basic.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/access.svg",  Text: "Conexion de BD Access"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/InfoTurno", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_56.jpg",
        Titulo:      "Info Roquefort",
        Descripcion: "Archivo con el cual la empresa Roquefort le facturaba a Viña Concha y Toro.",
        DatosTec:    "Planilla resumen que entrega resumenes en base de los datos ingresados manualmente.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/InfoTurno", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_57.jpg",
        Titulo:      "Infoturno",
        Descripcion: "Plantilla para hacer el ingreso de las detenciones de las lineas de produccion al interior de la planta, este archivo se conecta a una base de datos access a través del servicio de Origenes de bases de Datos (ODBC) del sistema operativo para obtener y guardar los datos.",
        DatosTec:    "Planilla que obtiene sus datos desde una base de datos access a través del ODBC de windows, luego organiza los datos, crea graficos, tablas y otras funcionalidades programadas utilizando Visual Basic.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/access.svg",  Text: "Conexion de BD Access"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/InfoTurno", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_58.jpg",
        Titulo:      "Resumen",
        Descripcion: "Informe de analisis gerencial con distintas vistas, donde muestra gráficos por tipo de detenciones, por tipos de cambios, producción por tipo de envase, etc. Este archivo se conecta a una base de datos access a través del servicio de Origenes de bases de Datos (ODBC) del sistema operativo para obtener los datos.",
        DatosTec:    "Planilla que obtiene sus datos desde una base de datos access a través del ODBC de windows, luego organiza los datos, crea graficos, tablas y otras funcionalidades programadas utilizando Visual Basic.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/access.svg",  Text: "Conexion de BD Access"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/InfoTurno", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_59.jpg",
        Titulo:      "Resumen Linea",
        Descripcion: "Informe de análisis gerencial, muestra los datos agrupados de distintas formas (tipos de tiempo, tipo de produccion, tipo de enevase, tipo de caja, etc) representado en valores y porcentajes. . Este archivo se conecta a una base de datos access a través del servicio de Origenes de bases de Datos (ODBC) del sistema operativo para obtener los datos.",
        DatosTec:    "Planilla que obtiene sus datos desde una base de datos access a través del ODBC de windows, luego organiza los datos, crea graficos, tablas y otras funcionalidades programadas utilizando Visual Basic.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/access.svg",  Text: "Conexion de BD Access"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/InfoTurno", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_60.jpg",
        Titulo:      "Informe Supervisión",
        Descripcion: "Informe con varios resúmenes orientados a la supervisión, básicamente muestra resúmenes de velocidades, produccion, tiempos de cambios, tiempos muertos y las distintas mermas generadas durante la producción.",
        DatosTec:    "Planilla que obtiene sus datos desde una base de datos access a través del ODBC de windows, luego organiza los datos, crea graficos, tablas y otras funcionalidades programadas utilizando Visual Basic.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/access.svg",  Text: "Conexion de BD Access"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Excel", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_61.jpg",
        Titulo:      "Informe MTBC",
        Descripcion: "Informe enfocado en los atrasos en la producción respecto a la planificación de programación.",
        DatosTec:    "Planilla que obtiene sus datos desde una base de datos access a través del ODBC de windows, luego organiza los datos, crea graficos, tablas y otras funcionalidades programadas utilizando Visual Basic.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/access.svg",  Text: "Conexion de BD Access"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Excel", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_62.jpg",
        Titulo:      "Informe IPP",
        Descripcion: "Informe con el indice de pedido perfecto, es un informe enfocado en la gestión de los pedidos completos y los pedidos incompletos, verificando el motivo por el cual no pudieron ser completados, para asi a futuro no volver a cometer ese error (relacionado a la metodologia TPM).",
        DatosTec:    "Planilla que obtiene sus datos desde una base de datos access a través del ODBC de windows, luego organiza los datos, crea graficos, tablas y otras funcionalidades programadas utilizando Visual Basic.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/access.svg",  Text: "Conexion de BD Access"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Excel", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },
    {
        IMG:         "assets/project/img_63.jpg",
        Titulo:      "Resumen Averias",
        Descripcion: "Informe hecho para el área de taller mecánico y eléctrico, mostrando la cantidad de tiempos por avería, el motivo y su solución.",
        DatosTec:    "Planilla que obtiene sus datos desde una base de datos access a través del ODBC de windows, luego organiza los datos, crea graficos, tablas y otras funcionalidades programadas utilizando Visual Basic.",
        DescCorta:   "",
        Tipo:        "Excel",
        Visibilidad: "Mostrar",
        Tecnologias : [
            {Img: "assets/icons/excel.svg",   Text: "Excel"},
            {Img: "assets/icons/access.svg",  Text: "Conexion de BD Access"},
            {Img: "assets/icons/macros.svg",  Text: "Uso de Macros"},
            {Img: "assets/icons/vb.svg",      Text: "Funcionalidad programada en Visual Basic"},
        ],
        Links : [
            {Link: "https://github.com/tenshi98/Descontinuados-Excel", Icon: "fab fa-github", Text: "Documentación"},
        ]
    },



];
