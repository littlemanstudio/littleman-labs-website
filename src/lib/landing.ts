import type { LangCode } from "./site";

/* Copy for the main landing page (/ and /en). `*word*` marks the italic navy word inside a headline.
   Spanish uses "usted". Every fact here comes from the live site's own copy (i18n.ts) or Allan's reel.
   No prices, no counts, no testimonials: those need real data first. */
export const landing = {
  es: {
    skip: "Saltar al contenido",
    header: { book: "Agendar llamada", lang: "EN", langLabel: "Switch to English" },
    hero: {
      eyebrow: "Littleman Labs · Ponce, Puerto Rico",
      title: "Convierta sus mensajes en *clientes*.",
      body: "Un sitio web que convence, anuncios en Meta que traen a la gente correcta y seguimiento a cada mensaje. Un solo sistema, hecho para negocios en Puerto Rico.",
      cta: "Agendar llamada gratis",
      wa: "Escribir por WhatsApp",
      note: "20 minutos. Sin guion de ventas. Sin compromiso.",
      filmLabel: "Video: Allan explica dónde se pierden los clientes",
      sound: "Activar sonido",
      mute: "Silenciar",
    },
    facts: [
      { n: "20 min", l: "Llamada gratis para entender su negocio" },
      { n: "3 a 7 días", l: "Laborables para tener su sitio en línea" },
      { n: "ES / EN", l: "Bilingüe desde el primer día" },
    ],
    problem: {
      label: "Lo que se repite",
      title: "El anuncio no es el problema. Lo que pasa *después* del mensaje, sí.",
      body: "Hay negocios con muy buen trabajo que reciben solicitudes y aun así no cierran clientes. Al revisar cómo las atienden, se repite lo mismo.",
      items: [
        { t: "Horas entre cada mensaje", d: "Quien escribe hoy se enfría mañana. Una respuesta lenta pierde a gente que ya había decidido." },
        { t: "Nadie da seguimiento", d: "Una llamada perdida o un formulario sin contestar no queda anotado en ningún sitio, y el cliente se va con otro." },
        { t: "Un sitio que informa y no convierte", d: "Las visitas llegan, leen y se van, porque la página nunca les dijo qué hacer después." },
      ],
      close: "Eso se arregla con un sistema. No con más anuncios.",
    },
    system: {
      label: "El sistema",
      title: "Dos piezas, *conectadas*.",
      body: "Empiece con el sitio web. Sume el sistema de crecimiento cuando esté listo, o empiece con los dos.",
      web: {
        k: "Sitio web",
        title: "Un sitio hecho para que la gente actúe.",
        body: "Sitios bilingües a la medida, rápidos en el teléfono y pensados para convertir visitas en llamadas, mensajes y citas. Un solo pago, y es suyo.",
        points: ["3 a 5 páginas, según su negocio", "Español e inglés desde el primer día", "En línea en 3 a 7 días laborables"],
      },
      growth: {
        k: "Sistema de crecimiento",
        title: "Anuncios, CRM y seguimiento a cada lead.",
        body: "Anuncios en Meta administrados cada semana, un CRM donde queda cada llamada, formulario y mensaje de WhatsApp, y un plan de estrategia. Plan mensual.",
        points: ["Anuncios en Meta cada semana", "Seguimiento a cada lead", "Informe mensual de lo que entró"],
      },
      report: {
        title: "Informe mensual",
        sample: "Formato de ejemplo. Su informe usa sus números reales.",
        metrics: ["Gasto en anuncios", "Leads", "Costo por lead", "Citas agendadas"],
      },
    },
    process: {
      label: "Cómo empezamos",
      title: "Claro y *directo*.",
      steps: [
        { t: "Escuchar", d: "Una llamada gratis de 20 minutos para entender su negocio, sin guion de ventas." },
        { t: "Diseñar", d: "Una dirección clara, que usted ve temprano y afinamos juntos." },
        { t: "Construir", d: "Su sitio en línea en 3 a 7 días laborables, con avances reales en el camino." },
        { t: "Crecer", d: "Con el sistema de crecimiento, anuncios, CRM y seguimiento corren mes a mes, con un informe claro." },
      ],
    },
    work: {
      label: "Trabajo reciente",
      title: "Sitios reales, *en línea*.",
      items: [
        {
          n: "AGAVE Landscaping PR",
          k: "Diseño de jardines, Ponce",
          d: "Sitio bilingüe con estimados gratis por WhatsApp y teléfono, y una portada construida sobre las fotos de los proyectos del propio cliente.",
          img: "/work/agave.webp",
          alt: "Página principal del sitio de AGAVE Landscaping PR con un jardín moderno",
        },
        {
          n: "Xstatic Fit",
          k: "Tienda en línea, equipo de entrenamiento",
          d: "Tienda reconstruida desde Webflow a un sitio propio y rápido, con páginas de producto, carrito y un pago listo para Stripe.",
          img: "/work/xstatic.webp",
          alt: "Página principal de la tienda en línea de Xstatic Fit",
        },
      ],
    },
    about: {
      label: "La persona detrás",
      title: "Conozca a *Allan*.",
      role: "Allan Gianni Rosario Bobet, fundador de Littleman Labs, Ponce, Puerto Rico",
      body: "Littleman Labs nació de una frustración sencilla: ver negocios en Ponce pagar a una empresa por el sitio web, a otra por los anuncios, y no recibir seguimiento de los clientes que sí escribieron. Allan armó el estudio para hacerlo como un solo sistema.",
      body2: "Todo proyecto empieza con una llamada gratis de 20 minutos. El objetivo es entender qué tiene, qué falta y si tiene sentido trabajar juntos.",
      alt: "Allan Rosario, fundador de Littleman Labs",
    },
    faq: {
      label: "Preguntas",
      title: "Antes de agendar.",
      items: [
        { q: "¿Qué pasa en la llamada gratis?", a: "Veinte minutos para entender qué tiene su negocio hoy, qué le falta y si tiene sentido trabajar juntos. Sin guion de ventas y sin compromiso." },
        { q: "¿Cuánto tarda en estar listo mi sitio web?", a: "Entre 3 y 7 días laborables, según las páginas y el contenido que tengamos que preparar." },
        { q: "¿Puedo empezar solo con el sitio web?", a: "Sí. El sitio web es un proyecto de pago único. El sistema de crecimiento, con anuncios, CRM y seguimiento, es un plan mensual que se puede sumar después." },
        { q: "¿Qué incluye el sistema de crecimiento?", a: "Anuncios en Meta administrados cada semana, un CRM donde queda cada llamada, formulario y mensaje de WhatsApp con su seguimiento, un plan de estrategia y un informe mensual de lo que entró." },
        { q: "¿Cuánto cuesta?", a: "Depende del alcance: cuántas páginas necesita y si quiere sumar el sistema de crecimiento. En la llamada vemos su presupuesto y el alcance, y le damos una cifra clara." },
        { q: "¿Trabajan con negocios fuera de Ponce?", a: "Estamos en Ponce y trabajamos con negocios de todo Puerto Rico. La llamada es por teléfono o WhatsApp, así que la distancia no cambia nada." },
        { q: "¿El sitio estará en español e inglés?", a: "Sí. Todos los sitios son bilingües desde el primer día, con un cambio de idioma visible para el visitante." },
      ],
    },
    book: {
      label: "Agendar",
      title: "Agende su llamada *gratis*.",
      body: "Cuéntenos en tres preguntas qué necesita. Luego le contactamos para coordinar la llamada de 20 minutos.",
      steps: ["Usted responde tres preguntas cortas.", "Coordinamos el día y la hora de la llamada.", "Hablamos 20 minutos, sin compromiso."],
      form: {
        step: "Pregunta {n} de {t}",
        msg: "¿Qué necesita su negocio?",
        msgHint: "Una frase basta. Por ejemplo: un sitio nuevo, más clientes por anuncios, o dar seguimiento a los mensajes.",
        phone: "¿A qué número le escribimos?",
        phoneHint: "Le contactamos para coordinar la llamada.",
        phonePlaceholder: "787 000 0000",
        name: "¿Cómo se llama?",
        next: "Continuar",
        back: "Atrás",
        send: "Agendar mi llamada",
        sending: "Enviando",
        needMsg: "Cuéntenos en una frase qué necesita.",
        needPhone: "Escriba un número de teléfono válido.",
        needName: "Escriba su nombre.",
        success: "Recibido. Le contactamos para coordinar la llamada.",
        error: "No se pudo enviar. Escríbanos por WhatsApp o llámenos y lo resolvemos.",
        whatsapp: "WhatsApp",
        call: "Llamar",
      },
    },
    footer: {
      tag: "Sitios web, anuncios y seguimiento en un solo sistema. Ponce, Puerto Rico.",
      connect: "Contacto",
      legal: "Legal",
      privacy: "Privacidad",
      terms: "Términos",
      rights: "Todos los derechos reservados.",
    },
    sticky: "Agendar llamada gratis",
    transcript: {
      title: "Leer lo que dice el video",
      lines:
        "Nada más estás viendo la mitad de la historia. Me puse a pensar: negociantes que hacen un buen trabajo, los solicitan, pero no convierten clientes. ¿Cómo eso tiene sentido? ¿Qué estarán haciendo mal? Yo no entiendo. Me puse a analizar sus sistemas, tratar de entender lo que estaban haciendo mal. Y me vino: se tardan horas entre cada mensaje. Ah, y además no tienen un sistema de conversión. So, si quieres convertir tus clientes, escríbeme al DM.",
      note: "",
    },
    video: {
      name: "Dónde se pierden los clientes: Allan Rosario, Littleman Labs",
      description: "Allan Rosario explica por qué negocios con buen trabajo no convierten sus solicitudes en clientes: respuestas lentas y falta de un sistema de conversión.",
    },
  },
  en: {
    skip: "Skip to content",
    header: { book: "Book a call", lang: "ES", langLabel: "Cambiar a español" },
    hero: {
      eyebrow: "Littleman Labs · Ponce, Puerto Rico",
      title: "Turn your messages into *customers*.",
      body: "A website that convinces, Meta ads that bring the right people, and follow-up on every message. One system, built for businesses in Puerto Rico.",
      cta: "Book a free call",
      wa: "Message on WhatsApp",
      note: "20 minutes. No sales script. No obligation.",
      filmLabel: "Video: Allan explains where customers get lost",
      sound: "Turn sound on",
      mute: "Mute",
    },
    facts: [
      { n: "20 min", l: "Free call to understand your business" },
      { n: "3 to 7 days", l: "Business days to get your site live" },
      { n: "ES / EN", l: "Bilingual from day one" },
    ],
    problem: {
      label: "What keeps repeating",
      title: "The ad is not the problem. What happens *after* the message is.",
      body: "Some businesses do very good work, get plenty of requests, and still do not close customers. When you look at how they handle those requests, the same things repeat.",
      items: [
        { t: "Hours between messages", d: "Someone who writes today goes cold by tomorrow. A slow reply loses people who had already decided." },
        { t: "Nobody follows up", d: "A missed call or an unanswered form is not written down anywhere, and the customer goes to someone else." },
        { t: "A site that informs and does not convert", d: "Visitors arrive, read and leave, because the page never told them what to do next." },
      ],
      close: "That is fixed with a system. Not with more ads.",
    },
    system: {
      label: "The system",
      title: "Two pieces, *connected*.",
      body: "Start with the website. Add the growth system when you are ready, or start with both.",
      web: {
        k: "Website",
        title: "A site built so people take action.",
        body: "Custom bilingual sites, fast on a phone and designed to turn visitors into calls, messages and bookings. One payment, and it is yours.",
        points: ["3 to 5 pages, based on your business", "Spanish and English from day one", "Live in 3 to 7 business days"],
      },
      growth: {
        k: "Growth system",
        title: "Ads, a CRM and follow-up on every lead.",
        body: "Meta ads managed every week, a CRM where every call, form and WhatsApp message is logged, and a strategy plan. A monthly plan.",
        points: ["Meta ads every week", "Follow-up on every lead", "A monthly report of what came in"],
      },
      report: {
        title: "Monthly report",
        sample: "Sample layout. Your report uses your real numbers.",
        metrics: ["Ad spend", "Leads", "Cost per lead", "Booked jobs"],
      },
    },
    process: {
      label: "How we start",
      title: "Clear and *straightforward*.",
      steps: [
        { t: "Listen", d: "A free 20-minute call to understand your business, with no sales script." },
        { t: "Design", d: "One clear direction, shown early and refined with you." },
        { t: "Build", d: "Your site live in 3 to 7 business days, with real progress along the way." },
        { t: "Grow", d: "With the growth system, ads, CRM and follow-up run month to month, with a clear report." },
      ],
    },
    work: {
      label: "Recent work",
      title: "Real sites, *live*.",
      items: [
        {
          n: "AGAVE Landscaping PR",
          k: "Landscape design, Ponce",
          d: "A bilingual site with free estimates by WhatsApp and phone, and a hero built around the client's own project photography.",
          img: "/work/agave.webp",
          alt: "Home page of the AGAVE Landscaping PR site showing a modern garden",
        },
        {
          n: "Xstatic Fit",
          k: "Online store, training gear",
          d: "A store rebuilt from Webflow into a fast standalone site, with product pages, a cart and a checkout ready for Stripe.",
          img: "/work/xstatic.webp",
          alt: "Home page of the Xstatic Fit online store",
        },
      ],
    },
    about: {
      label: "The person behind it",
      title: "Meet *Allan*.",
      role: "Allan Gianni Rosario Bobet, founder of Littleman Labs, Ponce, Puerto Rico",
      body: "Littleman Labs started from a simple frustration: seeing businesses in Ponce pay one company for a website, another for ads, and get no follow-up on the customers who actually reached out. Allan built the studio to do it as one system.",
      body2: "Every project begins with a free 20-minute call. The point is to understand what you have, what is missing and whether working together makes sense.",
      alt: "Allan Rosario, founder of Littleman Labs",
    },
    faq: {
      label: "Questions",
      title: "Before you book.",
      items: [
        { q: "What happens on the free call?", a: "Twenty minutes to understand what your business has today, what is missing and whether working together makes sense. No sales script and no obligation." },
        { q: "How long until my website is ready?", a: "Between 3 and 7 business days, depending on the pages and the content we have to prepare." },
        { q: "Can I start with just the website?", a: "Yes. The website is a one-time project. The growth system, with ads, a CRM and follow-up, is a monthly plan you can add later." },
        { q: "What does the growth system include?", a: "Meta ads managed every week, a CRM where every call, form and WhatsApp message is logged and followed up, a strategy plan and a monthly report of what came in." },
        { q: "How much does it cost?", a: "It depends on scope: how many pages you need and whether you want to add the growth system. On the call we look at your budget and the scope, and give you a clear number." },
        { q: "Do you work with businesses outside Ponce?", a: "We are based in Ponce and work with businesses across Puerto Rico. The call is by phone or WhatsApp, so distance changes nothing." },
        { q: "Will the site be in Spanish and English?", a: "Yes. Every site is bilingual from day one, with a visible language switch for the visitor." },
      ],
    },
    book: {
      label: "Book",
      title: "Book your free *call*.",
      body: "Tell us what you need in three short questions. Then we contact you to set up the 20-minute call.",
      steps: ["You answer three short questions.", "We set the day and time of the call.", "We talk for 20 minutes, no obligation."],
      form: {
        step: "Question {n} of {t}",
        msg: "What does your business need?",
        msgHint: "One sentence is enough. For example: a new site, more customers from ads, or follow-up on your messages.",
        phone: "What number should we message?",
        phoneHint: "We contact you to set up the call.",
        phonePlaceholder: "787 000 0000",
        name: "What is your name?",
        next: "Continue",
        back: "Back",
        send: "Book my call",
        sending: "Sending",
        needMsg: "Tell us in one sentence what you need.",
        needPhone: "Enter a valid phone number.",
        needName: "Enter your name.",
        success: "Received. We will contact you to set up the call.",
        error: "It could not be sent. Message us on WhatsApp or call and we will sort it out.",
        whatsapp: "WhatsApp",
        call: "Call",
      },
    },
    footer: {
      tag: "Websites, ads and follow-up as one system. Ponce, Puerto Rico.",
      connect: "Contact",
      legal: "Legal",
      privacy: "Privacy",
      terms: "Terms",
      rights: "All rights reserved.",
    },
    sticky: "Book a free call",
    transcript: {
      title: "Read what the video says",
      lines:
        "You are only seeing half of the story. I started thinking: businesses that do good work, people ask for them, but they do not convert customers. How does that make sense? What could they be doing wrong? I do not understand. I started analyzing their systems, trying to understand what they were doing wrong. And it hit me: they take hours between every message. Oh, and they do not have a conversion system either. So, if you want to convert your customers, message me on DM.",
      note: "Spoken in Spanish, translated here.",
    },
    video: {
      name: "Where customers get lost: Allan Rosario, Littleman Labs",
      description: "Allan Rosario explains why businesses with good work do not turn their requests into customers: slow replies and no conversion system.",
    },
  },
} as const;

export type LandingCopy = (typeof landing)[LangCode];

/* Split "text with *emphasis* inside" into plain and emphasised parts. */
export function parts(s: string): { t: string; em: boolean }[] {
  return s.split("*").map((t, i) => ({ t, em: i % 2 === 1 })).filter((p) => p.t);
}
