export const profile = {
  name: 'Orlando Julio López',
  role: 'Desarrollador Full Stack',
  location: 'Soledad, Atlántico, Colombia',
  email: 'orlandoj313@hotmail.com',
  phone: '+57 300 298 8296',
  whatsapp: 'https://wa.me/573002988296',
  linkedin: 'https://www.linkedin.com/in/orlando-julio-33b6ab277/',
  github: 'https://github.com/orlandojulio12',
  cv: '/cv-orlando-julio.pdf',
  // Pon tu foto en public/foto.jpg y cambia esta línea a: photo: '/foto.jpg'
  photo: null,
};

export const wa = (text) => `${profile.whatsapp}?text=${encodeURIComponent(text)}`;

export const roles = ['Aplicaciones móviles', 'Plataformas web', 'CRM a la medida', 'Automatización e IA'];

const img = (n) => `/projects/${n}.webp`;
const p = (id, name, kind, cat, summary, points, tech, images, extra = {}) =>
  ({ id, name, kind, cat, summary, points, tech, images: images.map(img), ...extra });

// cat: web | movil | datos
export const projects = [
  p('crm', 'CRM Moollish', 'CRM y marketing multiempresa', ['web', 'datos'],
    'CRM completo que desarrollé para Moollish y Sat2Farm: contactos, secuencias de correo, agenda y métricas.',
    ['Ficha de contacto con historial, notas, llamadas, WhatsApp, correo y tareas con recordatorio.', 'Secuencias de correo automáticas con cupo diario y detección de respuestas y rebotes.', 'Dashboard con pendientes del día, tendencia semanal y embudo.', 'Importación de leads desde Excel sin duplicados y exportación.', 'Agenda pública con enlace de Meet y recordatorios automáticos.'],
    ['NestJS', 'PostgreSQL', 'Arquitectura hexagonal', 'BullMQ', 'Redis', 'React', 'n8n'],
    ['crm-dashboard', 'crm-contactos'], { featured: true, note: 'Capturas con datos de demostración.' }),
  p('invicto', 'Invicto', 'App iOS y Android · En desarrollo', ['movil'],
    'Red social que conecta jugadores, ojeadores y clubes de fútbol.',
    ['Participo en el diseño de la arquitectura.', 'Implemento el backend y desarrollo la app móvil.', 'Infraestructura y despliegue sobre AWS.'],
    ['React Native', 'NestJS', 'Arquitectura hexagonal', 'AWS'], ['invicto'], { featured: true, url: 'https://invictoapp.com/' }),
  p('moollish', 'Moollish', 'Software ganadero · Web y móvil', ['web', 'movil'],
    'Gestión integral de fincas ganaderas: operación, productividad y trazabilidad.',
    ['Desarrollo funciones de la plataforma web y la app móvil.', 'La app trabaja con y sin conexión.', 'Integración entre web y móvil.'],
    ['Web', 'App móvil', 'Modo offline'], ['moollish'], { featured: true, url: 'https://moollish.com/' }),
  p('tally', 'TallyButton', 'Producción textil · Colaboración', ['web', 'datos'],
    'Plataforma para talleres de confección: registra prendas terminadas con un clic y mide la producción.',
    ['Colaboro en el frontend y su integración con la API.', 'Módulos de producción, operarias, prendas, calidad y estadísticas.', 'Usuarios con roles y permisos.'],
    ['React', 'Tailwind CSS', 'Zustand', 'Framer Motion', 'API REST'], ['tally', 'tally-2'], { featured: true }),
  p('caribeson', 'Caribeson', 'App móvil y plataforma web', ['web', 'movil'],
    'La historia de la música del Caribe colombiano en una experiencia educativa.',
    ['App móvil alimentada por una plataforma web de contenidos.'], ['App móvil', 'Plataforma web'], ['caribeson'], { url: 'https://caribesonn.com/' }),
  p('memorias', 'Memorias Musicales de Barranquilla', 'Archivo cultural digital', ['web'],
    'Programas de mano históricos digitalizados, consultables en línea.',
    ['Visor de documentos PDF.', 'Administrador de contenidos para publicar el archivo.'], ['Plataforma web', 'Gestor de contenidos', 'PDF'], ['memorias'], { url: 'https://memoriasmusicalesdebarranquilla.com/' }),
  p('segagro', 'SEGAGRO', 'Gestión institucional · SENA', ['web', 'datos'],
    'Seguimiento de las dependencias de la institución y sus fases de gestión.',
    ['Centraliza la información y registra procesos.', 'Tableros para monitorear cada fase.'], ['Plataforma web', 'Tableros'], ['segagro']),
  p('pyomo', 'Optimización energética', 'Modelos matemáticos', ['datos'],
    'Asigna ofertas de energía a la demanda y exporta los resultados a Excel.',
    ['Colaboración como desarrollador.', 'Proyección de indexadores y evaluación de criterios.'], ['Python', 'Pyomo', 'Pandas', 'CBC'], ['pyomo'], { url: 'https://github.com/Josetapia23/AutomatizacionPyomo' }),
  p('sinriesgo', 'Sin Riesgo', 'Seguridad vial laboral', ['web'],
    'Módulos para gestionar riesgos de movilidad, capacitación y cumplimiento.',
    ['Seguimiento de normas de seguridad vial.', 'Evaluación de condiciones de riesgo.'], ['Plataforma web'], ['sinriesgo'], { url: 'https://sinriesgo.co/' }),
  p('ccys', 'CCYS Market', 'Marketplace · SENA', ['web'], 'Marketplace que conecta compradores y vendedores.',
    ['Gestión de productos, pagos integrados y búsqueda avanzada.'], ['Marketplace web'], ['ccys']),
  p('ambientes', 'Inspección de ambientes', 'Calidad y seguridad · SENA', ['web', 'datos'], 'Evaluación de ambientes para detectar riesgos e incumplimientos.',
    ['Registro de inspecciones y reportes gráficos.'], ['Plataforma web', 'Reportes'], ['ambientes']),
  p('novedades', 'Novedades y ausentismo', 'Talento Humano · SENA', ['web', 'datos'], 'Registro de ausencias con notificaciones, historial y reportes.',
    ['Reportes para Talento Humano e identificación de patrones.'], ['Plataforma web', 'Reportes'], ['novedades']),
  p('santaveronica', 'Restaurantes de Santa Verónica', 'Promoción local', ['web'], 'Menús interactivos y promociones de restaurantes locales.',
    ['Catálogo de establecimientos y panel de administración.'], ['Plataforma web'], ['santaveronica'], { url: 'https://github.com/orlandojulio12/Santa-Veronica' }),
  p('siar', 'SIAR · Documentos', 'Automatización documental', ['datos'], 'Divide PDF, aplica OCR, convierte a PDF/A y organiza las rutas en base de datos.',
    ['Herramienta en Python para archivo a largo plazo.'], ['Python', 'OCR', 'PDF/A'], []),
];

const s = (icon, title, short, includes, tech = []) => ({ icon, title, short, includes, tech });

export const mainServices = [
  s('mobile', 'Apps móviles', 'Tu app en Android y iPhone, rápida, moderna y lista para las tiendas.',
    ['Diseño de pantallas antes de programar.', 'Un solo código para Android y iOS.', 'Inicio de sesión con correo, Google o Apple.', 'Modo sin conexión con sincronización.', 'Notificaciones, mapas, cámara y lector QR.', 'Entrego código fuente, documentación y capacitación.'], ['React Native', 'Expo', 'TypeScript', 'Firebase']),
  s('store', 'Publicación en tiendas', 'Subo tu app a App Store y Google Play sin complicaciones.',
    ['Cuentas de desarrollador a tu nombre.', 'Ficha de tienda: textos, palabras clave, íconos y capturas.', 'Política de privacidad.', 'Firma, envío a revisión y atención de rechazos.', 'Publicación de actualizaciones.'], ['Expo EAS', 'App Store Connect', 'Play Console']),
  s('web', 'Páginas y plataformas web', 'Sitios y plataformas que se ven bien en cualquier pantalla y venden por ti.',
    ['Páginas corporativas y landing pages.', 'Tiendas virtuales y marketplaces.', 'Plataformas con panel, usuarios, roles y permisos.', 'Gestor de contenidos para actualizar sin programar.', 'SEO básico y Google Analytics.'], ['React', 'Next.js', 'Laravel', 'NestJS', 'Tailwind CSS']),
  s('custom', 'Software a la medida', 'El sistema exacto que tu empresa necesita: inventario, CRM, personal, trazabilidad.',
    ['Levantamiento de requerimientos.', 'Diseño de arquitectura y base de datos.', 'Módulos, reportes, alertas y roles.', 'Integración con facturación, ERP o terceros.', 'Migración desde Excel, capacitación y garantía.'], ['NestJS', 'Laravel', 'React', 'PostgreSQL', 'MySQL']),
  s('desktop', 'Aplicaciones de escritorio', 'Programas para tu equipo de trabajo, incluso sin internet.',
    ['Aplicaciones para Windows.', 'Procesamiento masivo de PDF, Excel, Word e imágenes.', 'Base local con sincronización opcional.', 'Impresoras y lectores de códigos.', 'Instalador y manual.'], ['Python', 'Electron', 'SQLite']),
  s('auto', 'Automatización con Python', 'Lo que hoy te toma horas, en minutos y sin errores.',
    ['Reportes automáticos en Excel y PDF.', 'OCR sobre documentos escaneados.', 'División y conversión de PDF, incluido PDF/A.', 'Consolidación de datos de varias fuentes.', 'Tareas programadas y flujos con n8n.'], ['Python', 'Pandas', 'Tesseract', 'n8n']),
  s('ai', 'Inteligencia Artificial', 'Asistentes que atienden clientes y leen documentos, 24/7.',
    ['Chatbots para web y WhatsApp con la información del negocio.', 'Lectura y clasificación de facturas, contratos y formularios.', 'Agentes conectados a tu base de datos.', 'Panel para revisar conversaciones.'], ['APIs de IA', 'Python', 'NestJS', 'n8n']),
  s('db', 'Bases de datos', 'Tu información segura, ordenada y siempre disponible.',
    ['Diseño y modelado desde cero.', 'Optimización de consultas lentas.', 'Migración desde Excel o sistemas antiguos.', 'Copias de seguridad y control de accesos.'], ['PostgreSQL', 'MySQL', 'SQLite']),
  s('chart', 'Analítica y optimización', 'Decisiones basadas en datos, no en suposiciones.',
    ['Tableros con indicadores clave.', 'Limpieza y análisis de datos.', 'Reportes exportables.', 'Modelos de optimización de recursos y costos.'], ['Python', 'Pandas', 'NumPy', 'Pyomo']),
];

export const extraServices = [
  s('support', 'Mantenimiento y soporte', 'Plan mensual para que todo funcione, actualizado y seguro.', ['Corrección de errores.', 'Actualizaciones de seguridad.', 'Copias de respaldo y monitoreo.', 'Pequeñas mejoras cada mes.']),
  s('cloud', 'Hosting y despliegue', 'Tu página y tu app en línea 24/7, con dominio y correo propio.', ['Dominio y certificado SSL.', 'Servidores en AWS o VPS.', 'Correos corporativos.', 'Monitoreo y escalamiento.']),
  s('chat', 'Chatbot de WhatsApp', 'Tu WhatsApp responde, agenda y vende mientras duermes.', ['Preguntas frecuentes.', 'Citas y pedidos.', 'Catálogos y precios.', 'Paso a un asesor humano.']),
  s('design', 'Diseño UI/UX', 'Mira cómo se verá tu app antes de construirla.', ['Flujo de navegación.', 'Diseño según tu marca.', 'Prototipo navegable en Figma.']),
  s('pay', 'Pagos en línea', 'Recibe pagos con tarjeta, PSE y Nequi.', ['Wompi, PayU, Mercado Pago o Stripe.', 'Confirmación automática.', 'Reportes de transacciones.']),
  s('api', 'APIs e integraciones', 'Haz que tus sistemas hablen entre sí.', ['APIs propias.', 'Facturación electrónica, ERP o CRM.', 'Mensajería, mapas y pagos.']),
  s('modern', 'Modernización', 'Del Excel y el sistema viejo a una plataforma moderna.', ['Análisis del sistema actual.', 'Migración de la información.', 'Nueva versión web o móvil.']),
  s('consult', 'Consultoría', 'Te ayudo a decidir qué construir antes de invertir.', ['Diagnóstico.', 'Recomendación de tecnología.', 'Estimación de tiempos y costos.', 'Revisión de seguridad y rendimiento.']),
];

export const steps = [
  ['Diagnóstico', 'Reunión para entender tu necesidad y tus objetivos.'],
  ['Propuesta', 'Alcance, tiempos y costo por escrito.'],
  ['Diseño', 'Prototipo navegable que apruebas antes de programar.'],
  ['Desarrollo', 'Entregas por etapas para que pruebes los avances.'],
  ['Entrega', 'Pruebas, publicación y capacitación.'],
  ['Soporte', 'Garantía y plan de mantenimiento opcional.'],
];

export const modes = [
  ['Proyecto cerrado', 'Precio y tiempo fijos para un alcance definido.'],
  ['Por etapas', 'Se paga y entrega cada fase.'],
  ['Plan mensual', 'Soporte, hosting y mejoras con cuota fija.'],
  ['Por horas', 'Cambios, asesoría o tareas puntuales.'],
];

export const faqs = [
  ['¿Cuánto cuesta una app o una página web?', 'Depende de las funciones. Después de una reunión de diagnóstico entrego una propuesta con precio y tiempos, sin compromiso.'],
  ['¿Cuánto tarda el desarrollo?', 'Una página corporativa puede estar en pocas semanas; una app o un sistema toma más según su tamaño. El tiempo queda definido en la propuesta.'],
  ['¿El producto queda a mi nombre?', 'Sí. Las cuentas de las tiendas, el dominio y el producto final quedan a tu nombre.'],
  ['¿Puedo ver avances?', 'Sí. Trabajo por etapas y entrego versiones de prueba para que revises.'],
  ['¿Qué pasa si algo falla después de la entrega?', 'Todo proyecto incluye un periodo de garantía y hay planes de mantenimiento mensual.'],
  ['¿Puedes mejorar un sistema que ya tengo?', 'Sí. Reviso el sistema y propongo mejoras, funciones nuevas o una modernización.'],
];

export const experience = [
  { period: '2025 – 2026', role: 'Instructor de software', place: 'SENA · Centro para el Desarrollo Agroecológico y Agroindustrial', points: ['Formo aprendices de ADSO y de Desarrollo Multimedia y Web, presencial y virtual.', 'Acompaño proyectos formativos: programación, interfaces, bases de datos y metodologías.', 'Elaboro guías, evalúo y participo en proyectos de I+D.'] },
  { period: '2024 – Actualidad', role: 'Desarrollador de software', place: 'Moollish S.A.S.', points: ['Desarrollo funciones de la plataforma web y la app móvil.', 'Construí el CRM de mercadeo de la empresa.', 'Integro web y móvil para consultar la finca de forma remota.'] },
  { period: '2023 – 2024', role: 'Desarrollador', place: 'Tecnoparque Atlántico', points: ['Soluciones web y móviles a medida: CCYS Market, Caribeson y SIAR.', 'Otros proyectos para el SENA bajo acuerdo de confidencialidad.'] },
];

export const skills = [
  ['Backend', ['PHP', 'Laravel', 'NestJS', 'Python', 'Java', 'APIs REST', 'Arquitectura hexagonal']],
  ['Frontend', ['JavaScript', 'React', 'Next.js', 'Tailwind CSS']],
  ['Móvil', ['React Native', 'Expo', 'Modo offline']],
  ['Datos y nube', ['PostgreSQL', 'MySQL', 'SQL Server', 'Redis', 'AWS', 'n8n']],
];

export const education = [
  ['2026', 'Ingeniería de Sistemas (9.º semestre)', 'Corporación Unificada Nacional (CUN)'],
  ['2026', 'Desarrollo de Software', 'IU Digital de Antioquia'],
  ['2024', 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información', 'SENA'],
  ['2023', 'Técnico en Análisis y Programación de Sistemas', 'Corpotec del Caribe'],
];
