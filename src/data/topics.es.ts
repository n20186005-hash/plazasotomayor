import { travelMap } from './travelMap';
import type { TopicContent } from './topics';

/**
 * Contenido en español de las páginas temáticas de Plaza Sotomayor.
 * Es la versión de referencia: las versiones en inglés (`topics.en.ts`) y
 * portugués (`topics.pt.ts`) son traducciones 1:1 de esta.
 *
 * Nota editorial: no se inventan datos. Los comercios, tarifas, cupos y
 * horarios no verificados se presentan como orientación y se pide confirmarlos.
 */
export const topicsEs: Record<string, TopicContent> = {
  'travel-map': travelMap('es', {
    "h1": "Mapa de Valparaíso desde Plaza Sotomayor",
    "title": "Valparaíso en 5 rutas | Mapa desde Plaza Sotomayor",
    "description": "Elige entre cerros, bosque, costa, puerto en familia y viñedos. Compara tiempos, traslados y reservas desde Plaza Sotomayor.",
    "lead": "¿Te queda una hora antes de almorzar o tienes toda la mañana? Sigue los pasos de una familia hasta el muelle, sube a ver pintura chilena o toma el tren junto al mar. El bosque y las viñas merecen salidas aparte.",
    "answer": "Elige una línea. Los tiempos estimados incluyen el regreso a la plaza y un margen para esperas. Sigue los desvíos señalizados si hay obras. Los puntos del jardín y de la viña muestran el orden de visita, sin escala.",
    "themes": [
      "Patrimonio",
      "Bosque",
      "Costa",
      "En familia",
      "Viña"
    ],
    "routes": [
      [
        "1 · Arte en Cerro Alegre · 2–3 h",
        "Para mirar el puerto desde arriba y luego buscarlo en los cuadros. Consulta el museo antes de subir. Si el ascensor se detiene, pide un taxi hasta el paseo.",
        "Mañana · Camina 5–10 min desde la plaza por Plaza Justicia. Reserva 10–20 min para la fila y la subida de pago. Lleva sencillo.",
        "Media mañana · A 2 min a pie de la estación superior. Dedica 15–25 min a localizar los muelles desde la baranda de acceso libre.",
        "Antes de almorzar · A 1–3 min a pie por el paseo. Deja 45–60 min para las salas con entrada. Confirma horario y tarifa o quédate con la fachada y baja por El Peral."
      ],
      [
        "2 · Sendero del Jardín Botánico de Viña del Mar · 4–5 h",
        "Para caminar a la sombra. Confirma la apertura y la tarifa del jardín antes de pedir el auto. Una entrada cubre este paseo a pie. Acuerda la recogida en portería.",
        "Temprano · Calcula 35–60 min en auto hasta Camino El Olivar 305 y 10–15 min para entrar y buscar la F del plano.",
        "Mañana · Sigue las marcas del sendero peatonal entre árboles durante 25–40 min. Descansa 10 min entre las palmeras.",
        "Antes del mediodía · Camina 5–10 min más. Observa los reflejos durante 20–30 min. Son 1,19 km desde portería. Vuelve por el mismo camino en 30–45 min y deja hasta una hora para el auto."
      ],
      [
        "3 · Del embarcadero a la caleta · 2–3 h",
        "Para ver cómo cambia el trabajo junto al agua. Hazlo por tierra sin reservar lancha. Comprueba el servicio de tren y la forma de pago antes de salir.",
        "Por la mañana · Camina 5–10 min desde la plaza. Mira las lanchas desde el sector público gratuito durante 15–20 min.",
        "Media mañana · En 5–10 min a pie llegarás a la estación. Dedica 10–20 min a ubicar la vía hacia Limache y pagar el viaje.",
        "Antes de comer · Calcula 20–35 min con espera, tren hasta Portales y caminata a la caleta. Pasa 35–50 min en el borde público sin entrada, lejos de la descarga. Reserva 45 min para volver en tren y a pie."
      ],
      [
        "4 · Tres búsquedas con niños · 60–90 min",
        "Para piernas pequeñas, sin escaleras de cerro. Los tres exteriores son gratuitos y no requieren reserva. Si hay vallas, juega desde la vereda.",
        "Primera hora · Desde la plaza camina 2–5 min hacia el edificio. Busquen ventanas gemelas durante 10 min sin entrar.",
        "Mañana · Crucen por el paso habilitado en 3–8 min. Dediquen 10–15 min a buscar a Prat desde el perímetro.",
        "Antes del almuerzo · Caminen 5–10 min hacia el mar. Cuenten los colores de las lanchas durante 15–20 min detrás de la barrera. Vuelvan a la plaza en 5–10 min."
      ],
      [
        "5 · Campo de Casablanca en Casas del Bosque · 3–4 h",
        "Para adultos interesados en el paisaje agrícola. Reserva el Mirador Premium con un vehículo y conductor que no beba. Las tres paradas son parte de una visita pagada de unos 60 min. El guía distribuye el tiempo.",
        "Mañana · Deja 45–65 min en auto por la Ruta 68 y llega 15 min antes. Calcula 15 min a pie entre hileras con el guía.",
        "En el mismo turno · Camina unos 5 min con el grupo y dedica unos 10 min a observar las barricas.",
        "Al final del turno · Prevé 5–10 min en tu vehículo por tierra y unos 20 min para la vista y la cata. Vuelve a la plaza por carretera en 45–65 min."
      ]
    ],
    "tips": [
      "Antes de salir",
      "En verano adelanta la caminata y lleva agua. En invierno con lluvia prioriza las salas del museo y evita las escaleras mojadas. Confirma el cupo de la viña antes de contratar el traslado.",
      "Revisa los requisitos de pasaporte y visa para tu nacionalidad. Guarda seguro, billetes y mapa sin conexión. Lleva tarjeta y pesos chilenos para gastos pequeños, adaptador C/L y datos móviles. Pregunta si la cuenta incluye propina sugerida.",
      "Guarda el teléfono al cruzar y respeta las zonas portuarias restringidas. Carabineros 133 · Emergencias marítimas 137."
    ],
    "faq": [
      {
        "q": "¿Alcanza una hora en la plaza?",
        "a": "Sí, recorta el juego a diez minutos por parada y omite el muelle si hay desvíos."
      },
      {
        "q": "¿Puedo ir sin auto?",
        "a": "Sí para las rutas 1, 3 y 4. Para el jardín acuerda un traslado de vuelta. La visita Mirador requiere vehículo dentro del predio."
      },
      {
        "q": "¿Y si no salen lanchas?",
        "a": "Puedes seguir la costa en tren. Si el muelle está cerrado, empieza en Estación Puerto."
      },
      {
        "q": "¿Conviene juntar jardín y viña?",
        "a": "Dedícales mañanas distintas. La vuelta desde la laguna puede hacerte perder la hora reservada en Casablanca."
      }
    ],
    "labels": [
      "Mapa esquemático",
      "Transporte público",
      "Con niños",
      "Seguridad"
    ]
  }),
  // ── A · Ubicación y cómo llegar ───────────────────────────────────────────
  ubicacion: {
    key: 'ubicacion',
    kicker: 'Ubicación',
    h1: 'Dónde está Plaza Sotomayor',
    title: 'Ubicación de Plaza Sotomayor, Valparaíso: dirección, mapa y coordenadas',
    description:
      'Dónde queda Plaza Sotomayor en Valparaíso: dirección, coordenadas, mapa y cómo ubicarla en el plan de la ciudad, frente a Muelle Prat y el Barrio Puerto.',
    lead: 'La plaza ocupa la planicie costera de la bahía, frente a Muelle Prat, en el corazón del Barrio Puerto de Valparaíso.',
    answer:
      'Plaza Sotomayor está en Sotomayor, Valparaíso, Región de Valparaíso, Chile, frente a Muelle Prat. Coordenadas aproximadas: −33.0385622, −71.6287555.',
    sections: [
      {
        h2: 'Dirección y coordenadas',
        paragraphs: [
          'La dirección publicada para la plaza es <strong>Sotomayor, Valparaíso, Chile</strong>. Se encuentra en el llamado “plan” de la ciudad, la franja baja y plana entre el pie de los cerros y el borde portuario.',
          'Las coordenadas de referencia son <strong>−33.0385622, −71.6287555</strong> (latitud, longitud). El código Plus de Google Maps para el lugar es X96C+HF.',
          'El código Plus <strong>X96C+HF</strong> permite localizar el punto exacto en Google Maps y en otras aplicaciones que lo admitan. Como la dirección postal de la plaza es genérica, apoyarse en las coordenadas o en el monumento central ayuda a no confundirla con otras plazas de la ciudad. En la práctica, basta con buscar “Plaza Sotomayor, Valparaíso” en la aplicación de mapas y confirmar que el punto cae frente al muelle. Ante direcciones genéricas, verificar la ubicación antes de salir ahorra desvíos.'
        ]
      },
      {
        h2: 'Cómo ubicarla en el plan',
        paragraphs: [
          'La plaza mira al mar por el lado de Muelle Prat y cierra su lado opuesto con la antigua Intendencia, hoy sede de la Armada de Chile. Alrededor se despliegan el Barrio Puerto, la Estación Puerto y el acceso a los ascensores que suben a los cerros Alegre y Concepción.',
          'En pocos metros se encadenan la plaza, la estación y el muelle, así que es fácil orientarse: la bahía marca el norte de tu recorrido y los cerros quedan a la espalda del frente portuario.',
          'Otra forma de orientarse es tomar el <strong>monumento central</strong> como referencia: la plaza se ordena a su alrededor, con el mar hacia Muelle Prat y la fachada de la antigua Intendencia al lado opuesto. La señalización del sector puerto ayuda a ubicarse si llegas por el eje del Barrio Puerto. La plaza sirve además de referencia para el resto del barrio: hacia el norte quedan el muelle y la bahía, y hacia el sur, las calles que llevan a los cerros. Situarse primero en ella facilita moverse después por el plan.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuál es la dirección de Plaza Sotomayor?',
        a: 'Sotomayor, Valparaíso, Región de Valparaíso, Chile. Está en el plan de la ciudad, frente a Muelle Prat.'
      },
      {
        q: '¿Cuáles son las coordenadas de Plaza Sotomayor?',
        a: 'Aproximadamente −33.0385622 de latitud y −71.6287555 de longitud. Puedes abrir la ficha del lugar en Google Maps para verlas al detalle.'
      },
      {
        q: '¿La plaza está en el centro de Valparaíso?',
        a: 'Está en el plan del Barrio Puerto, el núcleo cívico y portuario histórico de la ciudad, no en los cerros. Es un punto de partida habitual para recorrer Valparaíso.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Cómo llegar' },
      { key: 'transporte-publico', label: 'Transporte público' },
      { key: 'muelle-prat', label: 'Muelle Prat' }
    ],
    heroPhoto: 0,
    showMap: true
  },

  'desde-terminal-buses': {
    key: 'desde-terminal-buses',
    kicker: 'Llegada',
    h1: 'Cómo llegar desde el terminal de buses',
    title: 'De la terminal de buses de Valparaíso a Plaza Sotomayor',
    description:
      'Cómo ir del terminal de buses de Valparaíso a Plaza Sotomayor: tiempos estimados en taxi, opciones de transporte urbano y consejos para el trayecto.',
    lead: 'Si llegas en bus interurbano, la plaza queda a un trayecto corto del terminal. Estas son las opciones habituales.',
    answer:
      'Desde el terminal de buses de Valparaíso, Chile Travel estima unos 10 a 15 minutos en taxi o vehículo hasta la plaza, según el tránsito. También puedes combinar transporte urbano o caminar por el plan.',
    sections: [
      {
        h2: 'En taxi o vehículo',
        paragraphs: [
          'El trayecto entre el terminal de buses y Plaza Sotomayor es corto dentro del plan de la ciudad. Chile Travel estima aproximadamente <strong>10 a 15 minutos</strong> en taxi o vehículo particular, un rango orientativo que depende del tránsito y de las obras en curso.',
          'No se ha verificado una tarifa concreta: conviene consultar el precio antes de subir o usar una aplicación.',
          'Según la hora, el trayecto entre el terminal y el plan puede atravesar avenidas con más tránsito. Si viajas con equipaje, pedir al conductor que te acerque al lado de la plaza que prefieras —junto al monumento o junto al muelle— reduce el trecho a pie. El rango de 10 a 15 minutos corresponde a un trayecto con tránsito fluido; en horas punta puede alargarse. Si el equipaje es pesado o el grupo numeroso, conviene reservar un margen adicional antes de fijar una hora de llegada.'
        ]
      },
      {
        h2: 'En transporte urbano',
        paragraphs: [
          'Buses urbanos y trolebuses recorren el plan de Valparaíso y conectan el sector del terminal con el eje del Barrio Puerto. La <strong>Estación Puerto</strong>, junto a la plaza, forma parte del tren de cercanías Valparaíso–Limache.',
          'Si viajas con equipaje, revisa la distancia entre el paradero y la plaza antes de decidir; las aceras y pendientes del plan no siempre son cómodas con maletas.',
          'La red del plan conecta el sector del terminal con el eje del puerto, así que basta identificar el paradero más cercano a la plaza antes de subir. Como los recorridos pueden cambiar, conviene confirmar el destino en la parada o con el propio conductor. Conviene comprobar si el paradero más cercano a la plaza queda en el mismo sentido de la marcha, para no cruzar el eje portuario con maletas. Si hay dudas, el tren hasta la Estación Puerto suele ser una alternativa directa.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuánto se tarda del terminal de buses a Plaza Sotomayor?',
        a: 'Chile Travel estima unos 10 a 15 minutos en taxi o vehículo particular, según el tránsito. En transporte urbano el tiempo depende de la ruta y las paradas.'
      },
      {
        q: '¿Se puede ir caminando desde el terminal?',
        a: 'Es posible recorrer el plan a pie, pero la distancia y el equipaje influyen. Si llevas maletas o el día está lluvioso, el taxi o el transporte urbano suelen ser más cómodos.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Cómo llegar' },
      { key: 'transporte-publico', label: 'Transporte público' },
      { key: 'ubicacion', label: 'Ubicación' }
    ],
    heroPhoto: 3
  },

  'desde-santiago': {
    key: 'desde-santiago',
    kicker: 'Llegada',
    h1: 'Cómo llegar desde Santiago',
    title: 'De Santiago a Plaza Sotomayor, Valparaíso: ruta y opciones',
    description:
      'Cómo llegar de Santiago a Plaza Sotomayor en Valparaíso: distancia por Ruta 68, bus interurbano, transfer y vehículo particular, con consejos para el tramo final.',
    lead: 'Valparaíso está a unos 120 km de Santiago por Ruta 68. La plaza queda en el plan, frente al puerto.',
    answer:
      'El trayecto ronda los 120 km desde Santiago por Ruta 68. Puedes llegar en bus interurbano, transfer o vehículo particular; desde la estación de buses, el plan del puerto queda a pocos minutos.',
    sections: [
      {
        h2: 'Distancia y ruta',
        paragraphs: [
          'El trayecto Santiago–Valparaíso se hace habitualmente por la <strong>Ruta 68</strong>, con una distancia cercana a los <strong>120 km</strong> más el tramo final hasta el plan de la ciudad.',
          'Los tiempos varían según el tránsito y la hora de salida. En fines de semana y periodos de vacaciones la ruta puede congestionarse, sobre todo a la salida de Santiago.',
          'El tramo final por el plan suele ser el más lento del viaje por el tránsito urbano. Salir fuera de los horarios punta acerca el trayecto al tiempo estimado y hace más llevadera la llegada a la ciudad. La distancia de unos 120 km se mide solo hasta el acceso a la ciudad; el tramo urbano hasta el plan suma tiempo adicional. Por eso conviene calcular el viaje con holgura si se quiere llegar a una hora concreta.'
        ]
      },
      {
        h2: 'Bus interurbano, transfer o auto',
        paragraphs: [
          'El <strong>bus interurbano</strong> llega al terminal de buses de Valparaíso; desde allí el trayecto hasta la plaza es corto. Los <strong>servicios de transfer</strong> y el <strong>vehículo particular</strong> permiten dejar el equipaje y llegar directo al sector puerto.',
          'Si conduces, considera que el plan tiene calles estrechas y estacionamiento limitado, y revisa los accesos por obras antes de salir.',
          'El bus interurbano suele ser la opción más económica y evita conducir, aunque depende de la frecuencia y del terminal de destino. El vehículo propio aporta flexibilidad, siempre que se resuelva el estacionamiento en un plan de calles estrechas. Sea cual sea el medio, el último tramo termina siempre en el plan, donde la velocidad baja por el tránsito y las calles estrechas. Prever ese detalle ayuda a elegir la hora de salida desde Santiago.'
        ]
      }
    ],
    faq: [
      {
        q: '¿A cuántos kilómetros está Valparaíso de Santiago?',
        a: 'Aproximadamente 120 km por Ruta 68, más el tramo final hasta el plan de la ciudad.'
      },
      {
        q: '¿Cómo se llega de Santiago a Plaza Sotomayor sin auto?',
        a: 'En bus interurbano hasta el terminal de Valparaíso y, desde allí, taxi o transporte urbano hasta la plaza. También existen servicios de transfer.'
      }
    ],
    related: [
      { key: 'desde-terminal-buses', label: 'Desde el terminal de buses' },
      { key: 'como-llegar', label: 'Cómo llegar' },
      { key: 'estacionamiento', label: 'Estacionamiento' }
    ],
    heroPhoto: 0
  },

  'transporte-publico': {
    key: 'transporte-publico',
    kicker: 'Moverse',
    h1: 'Cómo llegar en transporte público',
    title: 'Transporte público a Plaza Sotomayor: metro, buses y trolebús',
    description:
      'Cómo llegar a Plaza Sotomayor en transporte público: Estación Puerto (tren Valparaíso–Limache), buses urbanos y trolebús, y cómo bajar desde los cerros.',
    lead: 'La plaza tiene una estación de tren a pocos pasos y conexiones de bus urbano y trolebús por todo el plan.',
    answer:
      'La forma más directa es la Estación Puerto, que queda en el sector inmediato a la plaza y forma parte del tren de cercanías Valparaíso–Limache (Merval). También llegan buses urbanos y el trolebús por el plan.',
    sections: [
      {
        h2: 'Tren de cercanías y Estación Puerto',
        paragraphs: [
          'La <strong>Estación Puerto</strong> está en el entorno inmediato de la plaza, dentro del sistema de tren de cercanías Valparaíso–Limache, conocido localmente como Metro Valparaíso o Merval. Es una de las llegadas más directas para moverse por el plan.',
          'Comprueba los horarios y las condiciones de servicio vigentes antes de depender de este medio, sobre todo en días festivos.',
          'La Estación Puerto funciona como cabecera urbana del tren de cercanías que sube hacia el interior de la región. Al bajar, el monumento y el frente portuario quedan a pocos metros, lo que simplifica el primer contacto con el plan. Conviene tratar la estación como punto de referencia: desde ella, la plaza, el muelle y el barrio quedan a distancias cortas. Si el servicio presenta interrupciones, los buses urbanos del plan son la alternativa inmediata.'
        ]
      },
      {
        h2: 'Buses urbanos y trolebús',
        paragraphs: [
          'Distintos <strong>buses urbanos</strong> recorren el plan y el eje del Barrio Puerto. El <strong>trolebús</strong> de Valparaíso forma parte del paisaje de transporte histórico de la ciudad y también circula por el sector.',
          'Los recorridos y paraderos pueden cambiar; confirma la ruta en el momento de viajar.',
          'El trolebús, por su antigüedad y su recorrido, es también un rasgo reconocible del transporte porteño. Para moverse entre la plaza y otros puntos del plan, basta con localizar los paraderos del eje portuario y confirmar el sentido de la marcha. Recorrer el plan en transporte público permite observar el propio paisaje urbano, con el puerto y los cerros como telón de fondo. Para trayectos cortos, sin embargo, caminar suele ser igual de rápido.'
        ]
      },
      {
        h2: 'Bajar desde los cerros',
        paragraphs: [
          'Desde los cerros Alegre y Concepción puedes usar ascensores como el <strong>Ascensor El Peral</strong> o el Ascensor Concepción y continuar a pie por el Barrio Puerto hasta la plaza.',
          'No se garantiza el funcionamiento de cada ascensor ni una ruta sin escalones: consulta el estado del servicio antes de subir.',
          'Bajar desde los cerros a pie es posible por varias calles y escaleras del Barrio Puerto, pero exige cuidado por los desniveles y el suelo irregular. Alternar ascensor y caminata según el estado del servicio ayuda a ajustar el recorrido. Si se baja andando, conviene elegir calles con menos pendiente y evitar las escaleras cuando se lleven bolsos o se vaya con niños. En todos los casos, el tramo final desemboca en el plan, junto a la plaza.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Hay metro o tren cerca de Plaza Sotomayor?',
        a: 'Sí. La Estación Puerto queda junto a la plaza y pertenece al tren de cercanías Valparaíso–Limache, conocido como Merval o Metro Valparaíso.'
      },
      {
        q: '¿Se puede llegar en trolebús?',
        a: 'El trolebús circula por el plan de Valparaíso y forma parte del paisaje de transporte histórico de la ciudad. Confirma el recorrido vigente al momento de viajar.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Cómo llegar' },
      { key: 'ascensor-el-peral', label: 'Ascensor El Peral' },
      { key: 'ubicacion', label: 'Ubicación' }
    ],
    heroPhoto: 3
  },

  estacionamiento: {
    key: 'estacionamiento',
    kicker: 'En auto',
    h1: 'Estacionamiento y llegada en auto',
    title: 'Estacionamiento en Plaza Sotomayor, Valparaíso: qué considerar',
    description:
      'Qué considerar para llegar en auto a Plaza Sotomayor en Valparaíso: estacionamiento en el sector puerto, calles estrechas y recomendaciones durante las obras.',
    lead: 'El plan de Valparaíso tiene calles estrechas y estacionamiento limitado. Si tu plan incluye cerros, dejar el auto y seguir a pie suele simplificar el recorrido.',
    answer:
      'No se ha verificado un estacionamiento concreto, sus tarifas ni cupos en el sector de Plaza Sotomayor. Consulta directamente antes de conducir y revisa los accesos por obras.',
    sections: [
      {
        h2: 'Estacionamiento en el sector',
        paragraphs: [
          'No se ha verificado un operador de estacionamiento específico, ni sus precios o disponibilidad de cupos, en el entorno inmediato de la plaza. Conviene consultar al momento de llegar y prever alternativas.',
          'Los anuncios de obras municipales describen cierres acotados de bandejones centrales y cambios en los pasos peatonales, así que los accesos pueden variar respecto de lo habitual.',
          'Ante la falta de datos confirmados, una alternativa prudente es dejar el vehículo en el plan y completar el recorrido a pie o en transporte urbano. Revisar la señalización y las restricciones locales evita multas y sorpresas. Si se encuentra espacio para estacionar en el sector, conviene comprobar las condiciones del lugar antes de dejarlo. Para visitas cortas, el transporte público del plan puede resultar más práctico que buscar sitio.'
        ]
      },
      {
        h2: 'Conducir por el plan',
        paragraphs: [
          'El plan combina calles estrechas, tránsito de buses y pendientes hacia los cerros. Si tu recorrido incluye ascensores, miradores y cerros, dejar el auto y continuar a pie suele ser más simple.',
          'Calzado cómodo hace una diferencia real en Valparaíso: hay desniveles fuertes y aceras irregulares.',
          'El plan no está pensado para el automóvil: hay calles de sentido único, tránsito de buses y cruces frecuentes. Conducir despacio y anticipar los cruces peatonales ayuda tanto al visitante como a quienes viven en el sector. Recorrer el plan a pie, después de dejar el auto, suele ser la forma más cómoda de visitar la plaza y el muelle. Los trayectos entre ellos son cortos, así que no se pierde gran cosa por no conducir dentro del sector.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Hay estacionamiento junto a Plaza Sotomayor?',
        a: 'No se ha verificado un estacionamiento concreto con tarifas o cupos confirmados. Consulta directamente al llegar y revisa las restricciones por obras.'
      },
      {
        q: '¿Conviene ir en auto a la plaza?',
        a: 'Si tu plan incluye los cerros y los ascensores, dejar el auto y continuar a pie suele simplificar el recorrido, dado lo estrecho del plan y las pendientes.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Cómo llegar' },
      { key: 'desde-santiago', label: 'Desde Santiago' },
      { key: 'transporte-publico', label: 'Transporte público' }
    ],
    heroPhoto: 2
  },

  'horarios-y-entrada': {
    key: 'horarios-y-entrada',
    kicker: 'Antes de ir',
    h1: 'Horarios y entrada',
    title: 'Horarios y entrada de Plaza Sotomayor: qué saber',
    description:
      'Horarios y entrada de Plaza Sotomayor en Valparaíso: la plaza como espacio público, el dato de “24 horas” de Maps y las condiciones que pueden limitar el acceso.',
    lead: 'La plaza es un espacio público abierto. El acceso puede limitarse por obras, actos o el funcionamiento de recintos interiores.',
    answer:
      'La plaza es un espacio público; no se ha encontrado una entrada general para recorrer su exterior. Google Maps mostraba “24 horas” y 4,5/5 con 19.359 reseñas el 29 de octubre de 2026, pero eso no garantiza el acceso durante obras o actos.',
    sections: [
      {
        h2: 'La plaza como espacio público',
        paragraphs: [
          'Recorrer el exterior de Plaza Sotomayor no requiere comprar una entrada general. Los precios de tours que se anuncian corresponden a servicios separados y no a una entrada a la plaza.',
          'La <strong>cripta</strong> del monumento, los museos y los <strong>paseos en lancha</strong> desde Muelle Prat tienen condiciones propias: horarios, tarifas y disponibilidad que conviene confirmar por separado.',
          'Como espacio público, la plaza se comparte con la vida cotidiana del barrio: vecinos que cruzan hacia el muelle, trabajadores del sector y visitantes. Esa convivencia explica que no exista un horario de taquilla, sino condiciones ligadas a la actividad del lugar. Esa condición de espacio abierto significa que no hay torniquetes ni control de acceso en la plaza. La visita se organiza, por tanto, según la actividad del lugar y no según un horario de apertura fijo.'
        ]
      },
      {
        h2: 'Qué puede limitar el acceso',
        paragraphs: [
          'Google Maps mostraba <strong>“24 horas”</strong> como dato de terceros el 29 de octubre de 2026. Ese dato no garantiza el acceso durante <strong>obras</strong>, actos cívicos o ceremonias navales, ni la apertura de recintos interiores.',
          'El municipio anunció una primera etapa de renovación desde el 1 de noviembre de 2026, prevista para 150 días, con cierres acotados de bandejones centrales. Revisa los pasos peatonales antes de ir.',
          'Antes de viajar, conviene revisar los canales oficiales del municipio y de la Armada de Chile, que suelen anunciar obras y actos con antelación. Así se evita llegar en medio de un cierre o de una ceremonia que limite el acceso. Si la visita depende de un recinto concreto —la cripta, un museo o un paseo en lancha—, conviene confirmar sus condiciones por separado, ya que no siguen el mismo régimen que la plaza.'
        ]
      }
    ],
    faq: [
      {
        q: '¿La entrada a Plaza Sotomayor es gratuita?',
        a: 'La plaza es un espacio público y no se ha encontrado una entrada general para recorrer su exterior. Los tours anunciados son servicios aparte, y la cripta, los museos y los paseos tienen condiciones propias.'
      },
      {
        q: '¿La plaza abre 24 horas?',
        a: 'Google Maps mostraba “24 horas” como dato de terceros el 29 de octubre de 2026. No garantiza el acceso durante obras, actos o ceremonias, ni la apertura de recintos interiores.'
      }
    ],
    related: [
      { key: 'vale-la-pena', label: '¿Vale la pena?' },
      { key: 'consejos-visita', label: 'Consejos de visita' },
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' }
    ],
    heroPhoto: 1,
    showVisitNotice: true
  },

  accesibilidad: {
    key: 'accesibilidad',
    kicker: 'Accesibilidad',
    h1: 'Accesibilidad en la visita',
    title: 'Accesibilidad en Plaza Sotomayor: lo que conviene saber',
    description:
      'Accesibilidad en Plaza Sotomayor y su entorno: terreno del plan, aceras, ascensores patrimoniales y recomendaciones prácticas para personas con movilidad reducida.',
    lead: 'El plan de la plaza es relativamente llano, pero el entorno combina aceras irregulares, tránsito y pendientes hacia los cerros.',
    answer:
      'La plaza está en el plan llano de Valparaíso, junto a la Estación Puerto, lo que facilita el acceso general. Ten en cuenta las aceras irregulares, el tránsito del entorno y que los ascensores patrimoniales no garantizan un recorrido sin escalones.',
    sections: [
      {
        h2: 'Terreno y entorno',
        paragraphs: [
          'La plaza ocupa la planicie costera y su superficie principal es llana, lo que ayuda a desplazarse. Sin embargo, las calles del Barrio Puerto combinan <strong>aceras irregulares</strong>, cruces con tránsito y algunos desniveles.',
          'Las obras de renovación anunciadas por el municipio pueden alterar temporalmente los pasos peatonales. Conviene revisar el estado de los accesos antes de la visita.',
          'Para quien usa silla de ruedas o carrito, el terreno llano del plan permite desplazarse con relativa comodidad, siempre que se eviten los tramos en obra. Consultar el estado de los accesos el mismo día ayuda a elegir un itinerario sin sorpresas. Los tramos llanos permiten además usar el entorno de la plaza como punto de encuentro y descanso. Conviene, eso sí, planificar los cruces en los pasos señalados, donde el tránsito se interrumpe.'
        ]
      },
      {
        h2: 'Ascensores y cerros',
        paragraphs: [
          'Los <strong>ascensores patrimoniales</strong> que suben a los cerros son parte del atractivo de Valparaíso, pero su operación no está garantizada y no necesariamente ofrecen un trayecto sin escalones hasta el mirador.',
          'Si la visita se concentra en la plaza, el muelle y el plan, el recorrido puede mantenerse en terreno llano; subir a los cerros implica pendientes y escaleras.',
          'Si la prioridad es la accesibilidad, una visita limitada al plan, el monumento y el frente portuario concentra lo esencial sin afrontar las pendientes de los cerros. Los miradores quedan como opción para quienes puedan asumir el desnivel. Quien visite el sector con movilidad reducida encontrará en el eje plaza–muelle el tramo más sencillo, con menos desniveles. Los cerros, en cambio, quedan fuera de un recorrido sin esfuerzo.'
        ]
      }
    ],
    faq: [
      {
        q: '¿La plaza es accesible para sillas de ruedas?',
        a: 'El plan de la plaza es llano y la Estación Puerto queda cerca, lo que facilita el acceso general. Las aceras del entorno son irregulares y los ascensores hacia los cerros no garantizan un recorrido sin escalones.'
      },
      {
        q: '¿Se puede visitar sin subir a los cerros?',
        a: 'Sí. La plaza, Muelle Prat y el plan del Barrio Puerto pueden recorrerse en terreno mayormente llano, sin necesidad de usar ascensores ni subir pendientes.'
      }
    ],
    related: [
      { key: 'adultos-mayores', label: 'Visitantes mayores' },
      { key: 'cuanto-tiempo', label: 'Cuánto tiempo' },
      { key: 'como-llegar', label: 'Cómo llegar' }
    ],
    heroPhoto: 0
  },

  // ── B · Historia y patrimonio ─────────────────────────────────────────────
  'monumento-heroes-iquique': {
    key: 'monumento-heroes-iquique',
    kicker: 'Hito central',
    h1: 'Monumento a los Héroes de Iquique',
    title: 'Monumento a los Héroes de Iquique en Plaza Sotomayor',
    description:
      'El Monumento a los Héroes de Iquique en Plaza Sotomayor: qué conmemora, su inauguración en 1886, la cripta y su papel en las ceremonias de Valparaíso.',
    lead: 'El monumento ocupa el centro de la plaza y es el hito urbano más reconocible de Valparaíso.',
    answer:
      'El Monumento a los Héroes de Iquique se inauguró en 1886 para honrar a los marinos caídos en los combates navales de Iquique y Punta Gruesa, durante la Guerra del Pacífico. Bajo el conjunto hay una cripta conmemorativa.',
    sections: [
      {
        h2: 'Qué conmemora',
        paragraphs: [
          'El monumento recuerda a los marinos caídos en los <strong>combates navales de Iquique y Punta Gruesa</strong>, episodios de la <strong>Guerra del Pacífico</strong>. Se inauguró en <strong>1886</strong> en el centro de la plaza.',
          'Chile Travel incluye el paréntesis “1879” junto al nombre del monumento; el Consejo de Monumentos Nacionales fecha su erección en 1886. Esta guía usa 1886 y no toma el paréntesis turístico como fecha de inauguración.',
          'Además de su valor conmemorativo, el monumento ordena el espacio urbano: la plaza se organiza alrededor de su eje y las fachadas que la encierran dialogan con él. Es, en la práctica, el punto de referencia visual de todo el frente portuario. Pararse a leer el conjunto y observar la cripta ayuda a entender qué se conmemora antes de seguir el paseo. El monumento funciona así como punto de partida para interpretar el resto de la plaza.'
        ]
      },
      {
        h2: 'La cripta y las ceremonias',
        paragraphs: [
          'Bajo el conjunto se encuentra una <strong>cripta conmemorativa</strong> vinculada a esa memoria naval. El monumento es escenario habitual de actos cívicos y ceremonias institucionales de la Armada de Chile.',
          'Por tratarse de un espacio ceremonial activo, puede haber restricciones puntuales de acceso durante actos oficiales.',
          'La presencia de la Armada de Chile en el edificio contiguo refuerza el carácter institucional del conjunto. En fechas señaladas del calendario naval, el sector puede concentrar público y restricciones temporales de acceso. Fuera de las fechas ceremoniales, el entorno del monumento recupera el uso cotidiano de la plaza. Eso permite acercarse con calma y observar el conjunto sin las restricciones propias de un acto oficial.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuándo se inauguró el Monumento a los Héroes de Iquique?',
        a: 'En 1886, según el Consejo de Monumentos Nacionales. Chile Travel menciona “1879” en un paréntesis turístico, pero esta guía usa la fecha de erección de 1886.'
      },
      {
        q: '¿Qué hay bajo el monumento?',
        a: 'Una cripta conmemorativa vinculada a los marinos de los combates de Iquique y Punta Gruesa. El conjunto se usa para ceremonias cívicas y navales.'
      }
    ],
    related: [
      { key: 'historia', label: 'Historia del lugar' },
      { key: 'arturo-prat', label: 'Arturo Prat' },
      { key: 'glorias-navales', label: 'Glorias Navales' }
    ],
    heroPhoto: 1
  },

  'arturo-prat': {
    key: 'arturo-prat',
    kicker: 'Personajes',
    h1: 'Arturo Prat y la memoria naval',
    title: 'Arturo Prat y la memoria naval en Plaza Sotomayor',
    description:
      'Arturo Prat, la Guerra del Pacífico y la memoria naval que rodea Plaza Sotomayor y su monumento a los Héroes de Iquique en Valparaíso.',
    lead: 'La figura de Arturo Prat y los combates navales de 1879 explican por qué este espacio es un referente de la memoria marítima chilena.',
    answer:
      'Arturo Prat es una de las figuras centrales de la memoria naval chilena por su papel en el combate naval de Iquique, en 1879, durante la Guerra del Pacífico. Esa memoria es la que da sentido al Monumento a los Héroes de Iquique, en el centro de la plaza.',
    sections: [
      {
        h2: 'La memoria naval y la plaza',
        paragraphs: [
          'El combate naval de <strong>Iquique</strong>, en <strong>1879</strong>, y la figura de <strong>Arturo Prat</strong> forman parte del relato fundacional de la Armada de Chile. El Monumento a los Héroes de Iquique, en el centro de la plaza, traduce esa memoria en un hito urbano.',
          'La plaza tomó además el nombre de <strong>Rafael Sotomayor Baeza</strong>, ministro de Guerra y Marina durante la Guerra del Pacífico, reforzando su vínculo con la historia naval del país.',
          'La figura de Prat se asocia a valores de servicio y sacrificio que la tradición naval chilena ha transmitido como parte de su identidad. Esa carga simbólica explica su presencia recurrente en calles, monumentos y ceremonias del país. La plaza, por tanto, no solo recuerda un episodio bélico: también reúne nombres y símbolos de la historia institucional de Chile. Esa mezcla explica por qué el lugar sigue teniendo peso en la vida cívica del país.'
        ]
      },
      {
        h2: 'Qué ver en el entorno',
        paragraphs: [
          'Alrededor de la plaza, el frente portuario y el Barrio Puerto mantienen nombres, edificios y ceremonias ligados a esa memoria marítima. La <strong>Armada de Chile</strong> ocupa la antigua Intendencia, que remata el lado opuesto al mar.',
          'El nombre “Prat” reaparece en el muelle vecino y en diversos puntos de la ciudad, señal de hasta qué punto esta memoria atraviesa Valparaíso.',
          'El nombre de Rafael Sotomayor, que da nombre a la plaza, corresponde a un ministro de Guerra y Marina de la época, de modo que el espacio combina la memoria del combate con la del liderazgo político de la contienda. Rastrear esos nombres por el barrio permite entender cómo la memoria naval se integra en la vida diaria de Valparaíso. La plaza es, en ese sentido, un punto de entrada a esa lectura histórica.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Quién fue Arturo Prat?',
        a: 'Una de las figuras centrales de la memoria naval chilena, asociada al combate naval de Iquique de 1879, durante la Guerra del Pacífico.'
      },
      {
        q: '¿Por qué la memoria naval está tan presente en la plaza?',
        a: 'Porque la plaza alberga el Monumento a los Héroes de Iquique y lleva el nombre de Rafael Sotomayor Baeza, ministro de Guerra y Marina durante la Guerra del Pacífico.'
      }
    ],
    related: [
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' },
      { key: 'glorias-navales', label: 'Glorias Navales' },
      { key: 'historia', label: 'Historia del lugar' }
    ],
    heroPhoto: 1
  },

  'edificio-armada': {
    key: 'edificio-armada',
    kicker: 'Patrimonio',
    h1: 'El edificio de la Armada',
    title: 'Edificio de la Armada en Valparaíso: la antigua Intendencia',
    description:
      'La antigua Intendencia de Valparaíso, hoy sede de la Armada de Chile: su arquitectura, su autoría y su papel como remate monumental de Plaza Sotomayor.',
    lead: 'El edificio de la Armada, antigua Intendencia, cierra el lado de los cerros de la plaza con una fachada monumental.',
    answer:
      'El edificio que remata Plaza Sotomayor es la antigua Intendencia de Valparaíso, hoy sede de la Armada de Chile. Fue proyectado por Ernesto Urquieta y se completó en 1910; es un monumento histórico protegido.',
    sections: [
      {
        h2: 'Arquitectura y autoría',
        paragraphs: [
          'La antigua <strong>Intendencia de Valparaíso</strong> preside el extremo opuesto al mar de la plaza. El edificio, proyectado por <strong>Ernesto Urquieta</strong>, se completó en <strong>1910</strong>, en el marco del centenario de la República.',
          'Su fachada monumental y su color definen una de las estampas más reconocibles de la ciudad, en diálogo con el monumento y el frente portuario.',
          'Su emplazamiento, enfrentado al mar y rematando el eje de la plaza, responde a una idea urbana de fuerte presencia institucional. El edificio se lee junto con el monumento y el frente portuario como parte de una misma composición. Verlo desde distintos puntos de la plaza muestra cómo la fachada cambia según la luz y la distancia. La composición con el monumento y el muelle resulta más evidente al alejarse hacia el borde portuario.'
        ]
      },
      {
        h2: 'Patrimonio y uso actual',
        paragraphs: [
          'El inmueble figura como <strong>monumento histórico</strong> en el Consejo de Monumentos Nacionales y forma parte del conjunto protegido de la plaza. Hoy alberga dependencias de la <strong>Armada de Chile</strong>.',
          'Se trata de un recinto institucional: no es un espacio de visita libre y su acceso depende de la actividad oficial.',
          'Como sede institucional en uso, el edificio se mantiene y conserva, pero no se ofrece como atracción turística. Su valor para el visitante está sobre todo en la fachada y en el papel que cumple en la imagen de la plaza. Para el visitante, el edificio se aprecia principalmente desde el exterior, como telón de fondo del eje de la plaza. Respetar su carácter institucional forma parte de la visita.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Quién proyectó el edificio de la Armada en Valparaíso?',
        a: 'La antigua Intendencia, hoy sede de la Armada, fue proyectada por Ernesto Urquieta y se completó en 1910.'
      },
      {
        q: '¿Se puede visitar el edificio de la Armada?',
        a: 'Es un recinto institucional. No es un espacio de visita libre y su acceso depende de la actividad oficial, así que conviene no contar con entrar.'
      }
    ],
    related: [
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' },
      { key: 'patrimonio-valparaiso', label: 'Valparaíso Patrimonio Mundial' },
      { key: 'historia', label: 'Historia del lugar' }
    ],
    heroPhoto: 2
  },

  'patrimonio-valparaiso': {
    key: 'patrimonio-valparaiso',
    kicker: 'UNESCO',
    h1: 'Valparaíso y el Patrimonio Mundial',
    title: 'Valparaíso Patrimonio de la Humanidad y Plaza Sotomayor',
    description:
      'Por qué Valparaíso es Patrimonio de la Humanidad de la UNESCO desde 2003 y cómo Plaza Sotomayor, el Barrio Puerto y sus edificios forman parte del conjunto protegido.',
    lead: 'El área histórica portuaria de Valparaíso entró en la Lista del Patrimonio Mundial de la UNESCO en 2003.',
    answer:
      'En 2003 la UNESCO inscribió el área histórica portuaria de Valparaíso en la Lista del Patrimonio Mundial por su valor urbanístico. Plaza Sotomayor, el Barrio Puerto y los edificios que la encierran integran ese conjunto protegido.',
    sections: [
      {
        h2: 'Por qué fue reconocido',
        paragraphs: [
          'Valparaíso es un <strong>puerto de ladera</strong>: calles, ascensores y arquitectura que muestran cómo la ciudad se adaptó a un terreno abrupto frente al mar. Ese valor urbanístico excepcional motivó su inscripción en <strong>2003</strong>.',
          'El reconocimiento no se limita a un edificio aislado: abarca un área histórica que articula el plan, los cerros y el frente portuario.',
          'El reconocimiento de la UNESCO destaca la combinación de un puerto, una ciudad y un paisaje de cerros que creció de forma singular. Los ascensores, las calles escalonadas y la arquitectura adaptada al terreno forman parte de esa lectura. Ese conjunto explica por qué Valparaíso se visita a pie y por qué sus miradores son tan valorados. La ciudad no se entiende como un monumento aislado, sino como un sistema de plan, cerros y puerto.'
        ]
      },
      {
        h2: 'La plaza dentro del conjunto',
        paragraphs: [
          'Plaza Sotomayor, declarada <strong>Zona Típica en 1979</strong> junto con los edificios que la encierran, es una pieza clave del conjunto. El área protegida se extendió después hacia el muelle.',
          'Recorrer la plaza y el Barrio Puerto es, en la práctica, recorrer una parte del bien inscrito: memoria marítima, arquitectura y vida portuaria en pocos metros.',
          'El área protegida no se limita al plan: incluye los cerros y el frente marítimo, de modo que la plaza funciona como puerta de entrada al conjunto. Entender esa continuidad ayuda a planificar el recorrido entre el plan y los cerros. Recorrer el bien inscrito a pie permite enlazar el plan con los cerros sin salir del área reconocida. La plaza es, por su posición, uno de los puntos que mejor resume ese conjunto.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Desde cuándo Valparaíso es Patrimonio de la Humanidad?',
        a: 'Desde 2003, cuando la UNESCO inscribió el área histórica portuaria de Valparaíso en la Lista del Patrimonio Mundial.'
      },
      {
        q: '¿Plaza Sotomayor forma parte del Patrimonio Mundial?',
        a: 'Sí. La plaza, el Barrio Puerto y los edificios que la encierran forman parte del conjunto portuario protegido, además de ser Zona Típica desde 1979.'
      }
    ],
    related: [
      { key: 'historia', label: 'Historia del lugar' },
      { key: 'barrio-puerto', label: 'Barrio Puerto' },
      { key: 'edificio-armada', label: 'Edificio de la Armada' }
    ],
    heroPhoto: 0
  },

  'glorias-navales': {
    key: 'glorias-navales',
    kicker: 'Ceremonias',
    h1: 'Glorias Navales y la plaza',
    title: 'Glorias Navales y las ceremonias en Plaza Sotomayor',
    description:
      'El Mes de las Glorias Navales y las ceremonias que tienen lugar en Plaza Sotomayor y su Monumento a los Héroes de Iquique, en Valparaíso.',
    lead: 'La memoria naval se expresa cada año en ceremonias que tienen a la plaza como escenario.',
    answer:
      'En mayo, el Mes de las Glorias Navales conmemora los combates navales de la Guerra del Pacífico. Plaza Sotomayor, con el Monumento a los Héroes de Iquique como centro, es escenario de actos cívicos y navales.',
    sections: [
      {
        h2: 'El Mes de las Glorias Navales',
        paragraphs: [
          'Durante mayo, Chile conmemora el <strong>Mes de las Glorias Navales</strong>, en recuerdo de los combates navales de la <strong>Guerra del Pacífico</strong>. Es un periodo de fuerte actividad ceremonial en las ciudades con tradición naval.',
          'Valparaíso, como sede histórica de la Armada, vive esas fechas con actos institucionales y presencia de público en el sector puerto.',
          'El calendario de mayo concentra actos y ceremonias en distintos puntos del país, con especial intensidad en las ciudades portuarias. Para el visitante, es una ocasión de ver la plaza en su función cívica más visible. Para quien visita la ciudad en esas fechas, el calendario añade un motivo de interés más allá del recorrido habitual. También implica más gente y más actividad en el sector puerto.'
        ]
      },
      {
        h2: 'La plaza como escenario',
        paragraphs: [
          'El <strong>Monumento a los Héroes de Iquique</strong>, en el centro de la plaza, es el punto natural de las ceremonias. Durante actos oficiales puede haber <strong>restricciones puntuales de acceso</strong> al espacio.',
          'Si viajas en esas fechas, cuenta con más gente en el sector y con posibles cierres temporales de pasos.',
          'Fuera de esas fechas, la plaza recupera su ritmo cotidiano de espacio público. Quien busque tranquilidad puede preferir jornadas sin actos programados en el sector. Quien prefiera una visita tranquila puede comprobar antes si hay actos previstos y, en su caso, ajustar el horario. Fuera de esas fechas, la plaza mantiene su funcionamiento normal.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuándo se conmemoran las Glorias Navales?',
        a: 'En mayo, en recuerdo de los combates navales de la Guerra del Pacífico. La plaza y su monumento son escenario de actos cívicos y navales.'
      },
      {
        q: '¿Puede haber cierres durante las ceremonias?',
        a: 'Sí. Durante actos oficiales puede haber restricciones puntuales de acceso al espacio. Revisa los avisos antes de ir en esas fechas.'
      }
    ],
    related: [
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' },
      { key: 'arturo-prat', label: 'Arturo Prat' },
      { key: 'mejor-hora', label: 'Mejor hora' }
    ],
    heroPhoto: 1
  },

  // ── C · Alrededores a pie ─────────────────────────────────────────────────
  'muelle-prat': {
    key: 'muelle-prat',
    kicker: 'A pie',
    h1: 'Muelle Prat',
    title: 'Muelle Prat en Valparaíso: qué ver frente a Plaza Sotomayor',
    description:
      'Muelle Prat, el borde portuario frente a Plaza Sotomayor: qué se puede hacer, el contexto de los paseos en lancha y cómo comprobar los accesos.',
    lead: 'Muelle Prat es el frente marítimo inmediato a la plaza y el punto donde la ciudad se asoma al puerto.',
    answer:
      'Muelle Prat es el borde portuario situado frente a Plaza Sotomayor, en el plan de Valparaíso. Es un punto habitual para caminar y contemplar la bahía; comprueba los accesos por obras y consulta por separado cualquier paseo en lancha.',
    sections: [
      {
        h2: 'Qué es y dónde está',
        paragraphs: [
          'Muelle Prat mantiene la plaza conectada visual y físicamente con la <strong>bahía</strong>. Está a pocos pasos del centro de la plaza, en el eje del Barrio Puerto.',
          'Es un espacio de paso y contemplación más que una atracción con entrada: forma parte del recorrido natural desde la plaza hacia el borde costero.',
          'Desde el muelle, la vista abarca la bahía, los cerros y el movimiento del puerto, uno de los rasgos que definen a Valparaíso. Es un punto de descanso y contemplación más que un recorrido con paradas fijas. Es también el punto donde mejor se percibe la relación entre la ciudad y su puerto, uno de los rasgos que definen a Valparaíso. Un paseo corto por el borde basta para captarlo.'
        ]
      },
      {
        h2: 'Paseos en lancha y accesos',
        paragraphs: [
          'Los <strong>paseos en lancha</strong> por la bahía son servicios ofrecidos por operadores privados, con horarios y tarifas propios. No se ha verificado un precio ni un operador concreto para esta guía, así que conviene consultar en el lugar.',
          'Las obras de renovación del sector pueden modificar los accesos peatonales y el espacio disponible. Revisa los pasos señalados antes de acercarte al borde.',
          'La actividad portuaria y el tránsito de embarcaciones forman parte del paisaje del muelle. Por tratarse de un borde de agua, conviene extremar la precaución con niños y respetar las indicaciones del lugar. Si el objetivo es solo contemplar la bahía, no hace falta contratar ningún servicio: el propio borde del muelle sirve para ello. Cualquier actividad adicional depende del operador y del momento.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Qué se puede hacer en Muelle Prat?',
        a: 'Caminar por el borde portuario y contemplar la bahía de Valparaíso. Los paseos en lancha son servicios de operadores privados, con condiciones propias.'
      },
      {
        q: '¿Cuánto cuesta un paseo en lancha?',
        a: 'No se ha verificado una tarifa concreta para esta guía. Consulta directamente en el muelle, ya que horarios y precios los fija cada operador.'
      }
    ],
    related: [
      { key: 'ubicacion', label: 'Ubicación' },
      { key: 'ruta-a-pie', label: 'Ruta a pie' },
      { key: 'barrio-puerto', label: 'Barrio Puerto' }
    ],
    heroPhoto: 3
  },

  'ascensor-el-peral': {
    key: 'ascensor-el-peral',
    kicker: 'A pie',
    h1: 'Ascensor El Peral',
    title: 'Ascensor El Peral en Valparaíso: cómo subir al Paseo Yugoslavo',
    description:
      'El Ascensor El Peral en Valparaíso: cómo conecta el plan con el Paseo Yugoslavo, qué encontrar arriba y qué comprobar antes de depender de este ascensor.',
    lead: 'El Ascensor El Peral une el plan con el Paseo Yugoslavo, una de las terrazas patrimoniales sobre el puerto.',
    answer:
      'El Ascensor El Peral es un ascensor patrimonial que vincula el plan de Valparaíso con el Paseo Yugoslavo, sobre el cerro Alegre. Comprueba su funcionamiento actual antes de depender de él; no se garantiza servicio ni una ruta sin escalones.',
    sections: [
      {
        h2: 'Qué es y qué conecta',
        paragraphs: [
          'Los <strong>ascensores</strong> son parte de la identidad de Valparaíso. El Ascensor El Peral conecta el plan con el <strong>Paseo Yugoslavo</strong>, una terraza patrimonial con vistas hacia el puerto.',
          'Arriba se accede al <strong>Museo Baburizza</strong> y al entorno de los cerros Alegre y Concepción, con calles, miradores y arquitectura de color.',
          'Los ascensores de Valparaíso son reconocidos como parte del patrimonio urbano de la ciudad y como solución histórica para salvar el desnivel entre el plan y los cerros. Su valor es tanto funcional como simbólico. Subir con el ascensor acorta el trayecto, pero el paseo a pie por las calles del cerro también forma parte del atractivo. Cada opción ofrece una perspectiva distinta del mismo entorno.'
        ]
      },
      {
        h2: 'Antes de subir',
        paragraphs: [
          'El funcionamiento de los ascensores patrimoniales puede variar. Conviene comprobar si está operativo antes de planear el recorrido en función de él.',
          'Si el ascensor no está disponible, subir a los cerros implica pendientes y escaleras. Alternativas como otros ascensores o el transporte del plan pueden cambiar el trayecto.',
          'Si el ascensor está fuera de servicio, el acceso a los miradores exige caminar por calles con pendiente. Planificar la subida con margen de tiempo evita que el recorrido dependa de un único medio. Conviene llevar calzado adecuado aunque se use el ascensor, porque los miradores y calles de arriba siguen teniendo desniveles. La subida y la bajada pueden hacerse por medios distintos según el estado del servicio.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Adónde lleva el Ascensor El Peral?',
        a: 'Conecta el plan de Valparaíso con el Paseo Yugoslavo, sobre el cerro Alegre, con acceso al entorno del Museo Baburizza.'
      },
      {
        q: '¿El ascensor funciona siempre?',
        a: 'No se garantiza. Los ascensores patrimoniales pueden tener interrupciones de servicio; comprueba su estado antes de depender de él.'
      }
    ],
    related: [
      { key: 'transporte-publico', label: 'Transporte público' },
      { key: 'cerro-alegre', label: 'Cerro Alegre' },
      { key: 'lugares-cercanos', label: 'Lugares cercanos' }
    ],
    heroPhoto: 0
  },

  'cerro-alegre': {
    key: 'cerro-alegre',
    kicker: 'A pie',
    h1: 'Cerro Alegre',
    title: 'Cerro Alegre desde Plaza Sotomayor: qué ver y cómo subir',
    description:
      'El Cerro Alegre de Valparaíso desde Plaza Sotomayor: cómo subir, qué calles y miradores recorrer y cómo encajarlo en la visita a la plaza.',
    lead: 'El Cerro Alegre combina miradores, calles coloridas y patrimonio, a un paso del plan cuando se sube desde la plaza.',
    answer:
      'El Cerro Alegre es uno de los cerros históricos de Valparaíso, con miradores, calles de color y arquitectura patrimonial. Desde Plaza Sotomayor se sube con ascensores como El Peral o caminando, siempre con pendientes.',
    sections: [
      {
        h2: 'Cómo llegar desde la plaza',
        paragraphs: [
          'Desde la plaza, la vía más directa hacia el cerro pasa por el plan del Barrio Puerto y por ascensores como el <strong>Ascensor El Peral</strong>, que sube hacia el Paseo Yugoslavo.',
          'También se puede subir caminando, pero el recorrido incluye <strong>pendientes y escaleras</strong>; comprueba antes el estado de los ascensores si piensas usarlos.',
          'Ascender al cerro desde la plaza supone pasar del bullicio del puerto a calles más tranquilas y residenciales. El contraste entre el plan y el cerro es una de las experiencias características de Valparaíso. El ascenso no es largo en distancia, pero sí en desnivel, por lo que conviene tomarlo con calma. Una vez arriba, el recorrido se organiza entre miradores y calles del cerro.'
        ]
      },
      {
        h2: 'Qué ver arriba',
        paragraphs: [
          'Arriba se suceden <strong>miradores</strong> sobre la bahía, calles de colores, murales y una oferta de cafés y comercios ligada al turismo. El <strong>Museo Baburizza</strong>, en el Paseo Yugoslavo, es uno de los puntos conocidos.',
          'El conjunto de cerros Alegre y Concepción forma parte del área histórica reconocida como Patrimonio Mundial, así que el paseo tiene tanto interés paisajístico como patrimonial.',
          'Además de los miradores, el cerro conserva viviendas, escaleras y pasajes que muestran cómo la ciudad se adaptó a la ladera. Caminar sin prisa permite apreciar ese tejido urbano más allá de los puntos más concurridos. El cerro se recorre a pie y sin un orden fijo; lo interesante es dejarse llevar por sus calles. Reservar tiempo suficiente permite alternar miradores, descansos y compras sin prisa.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Cómo se sube al Cerro Alegre desde Plaza Sotomayor?',
        a: 'Con ascensores como el Ascensor El Peral, que sube hacia el Paseo Yugoslavo, o caminando. Subir a pie implica pendientes y escaleras.'
      },
      {
        q: '¿Qué hay que ver en el Cerro Alegre?',
        a: 'Miradores sobre la bahía, calles de colores, murales y el entorno del Museo Baburizza en el Paseo Yugoslavo, dentro del área histórica patrimonial.'
      }
    ],
    related: [
      { key: 'ascensor-el-peral', label: 'Ascensor El Peral' },
      { key: 'cerro-concepcion', label: 'Cerro Concepción' },
      { key: 'fotografia', label: 'Fotografía' }
    ],
    heroPhoto: 0
  },

  'cerro-concepcion': {
    key: 'cerro-concepcion',
    kicker: 'A pie',
    h1: 'Cerro Concepción',
    title: 'Cerro Concepción en Valparaíso: qué ver y cómo llegar',
    description:
      'El Cerro Concepción de Valparaíso: su relación con Plaza Sotomayor, los miradores y paseos del área histórica y cómo integrarlo en el recorrido.',
    lead: 'El Cerro Concepción prolonga el paseo patrimonial del Cerro Alegre, con miradores y calles históricas.',
    answer:
      'El Cerro Concepción es uno de los cerros históricos de Valparaíso, contiguo al Cerro Alegre y parte del área patrimonial. Se recorre a pie, con pendientes, y se conecta con el plan mediante ascensores y calles del Barrio Puerto.',
    sections: [
      {
        h2: 'Un paseo patrimonial',
        paragraphs: [
          'El Cerro Concepción forma, junto al <strong>Cerro Alegre</strong>, el área histórica más visitada de Valparaíso. Sus calles, miradores y edificios ilustran el <strong>puerto de ladera</strong> reconocido como Patrimonio Mundial.',
          'El recorrido invita a caminar sin prisa: el interés está en el conjunto, más que en un único punto.',
          'Junto al Cerro Alegre, el Concepción comparte origen y carácter, y ambos forman el sector más conocido de la ciudad alta. Sus calles estrechas, escaleras y miradores reflejan la vida de los cerros. Al ser un área residencial además de turística, conviene recorrerla con respeto por la vida cotidiana del sector. El interés está en el conjunto urbano, más que en puntos aislados.'
        ]
      },
      {
        h2: 'Cómo integrarlo en la visita',
        paragraphs: [
          'Desde Plaza Sotomayor, el ascenso puede hacerse con ascensores patrimoniales o a pie por el Barrio Puerto. Conviene comprobar el funcionamiento de los ascensores antes de depender de ellos.',
          'Si el tiempo es limitado, una opción razonable es recorrer la plaza y el muelle y reservar los cerros para una segunda parte de la jornada.',
          'Integrar el Concepción en la visita depende del tiempo y de la energía disponibles. Verlo como prolongación del paseo del Cerro Alegre, y no como destino aparte, simplifica el recorrido. Si se dispone de poco tiempo, basta con asomarse a un mirador y recorrer unas calles para captar el carácter del cerro. Subir hasta arriba exige más energía y tiempo del que parece.'
        ]
      }
    ],
    faq: [
      {
        q: '¿El Cerro Concepción está cerca de Plaza Sotomayor?',
        a: 'Está en los cerros históricos sobre el plan, contiguo al Cerro Alegre. Se llega subiendo desde el Barrio Puerto, con ascensores o a pie.'
      },
      {
        q: '¿Qué diferencia hay entre el Cerro Alegre y el Cerro Concepción?',
        a: 'Son cerros contiguos que forman un mismo paseo patrimonial. El Cerro Alegre concentra el Paseo Yugoslavo y el entorno del Museo Baburizza, y el Concepción lo prolonga con más calles y miradores.'
      }
    ],
    related: [
      { key: 'cerro-alegre', label: 'Cerro Alegre' },
      { key: 'patrimonio-valparaiso', label: 'Patrimonio Mundial' },
      { key: 'ruta-a-pie', label: 'Ruta a pie' }
    ],
    heroPhoto: 0
  },

  'barrio-puerto': {
    key: 'barrio-puerto',
    kicker: 'A pie',
    h1: 'Barrio Puerto',
    title: 'Barrio Puerto de Valparaíso: qué ver alrededor de la plaza',
    description:
      'El Barrio Puerto de Valparaíso alrededor de Plaza Sotomayor: calles históricas, comercio tradicional y patrimonio portuario para seguir caminando.',
    lead: 'El Barrio Puerto es el entorno histórico de la plaza: calles, comercio y patrimonio portuario en el plan de Valparaíso.',
    answer:
      'El Barrio Puerto es el sector histórico del plan de Valparaíso que rodea Plaza Sotomayor. Reúne calles, comercio tradicional y patrimonio portuario, y es el punto de partida natural para caminar hacia el muelle y los cerros.',
    sections: [
      {
        h2: 'Qué es el Barrio Puerto',
        paragraphs: [
          'El <strong>Barrio Puerto</strong> es el núcleo histórico del plan de Valparaíso, articulado en torno a la plaza, la Estación Puerto y el frente marítimo. Conserva calles, edificios y comercio ligados a la vida portuaria.',
          'Forma parte del área histórica reconocida como Patrimonio Mundial y concentra buena parte de los recorridos a pie de la ciudad.',
          'El barrio conserva una mezcla de actividad portuaria, comercio y vivienda que le da vida más allá del turismo. Caminarlo permite ver una Valparaíso menos monumental y más cotidiana. Esa mezcla de usos hace que el barrio cambie a lo largo del día, con más actividad en las horas laborales. Recorrerlo en distintos momentos ofrece impresiones diferentes del mismo sector.'
        ]
      },
      {
        h2: 'Cómo recorrerlo',
        paragraphs: [
          'Desde la plaza se puede seguir caminando hacia el <strong>Muelle Prat</strong>, subir hacia los cerros o internarse por las calles del barrio. El interés está en el conjunto y en la vida cotidiana del sector.',
          'Como en todo el plan, hay aceras irregulares y tránsito; conviene caminar con atención y comprobar los accesos durante las obras.',
          'Dado que el barrio se recorre a pie, conviene fijar un punto de inicio y otro de regreso y no depender de un único local o servicio. La plaza funciona bien como referencia para no perderse en el plan. Antes de internarse por el barrio, conviene identificar los puntos de referencia —la plaza, la estación, el muelle— para orientarse. Con esas referencias, es difícil perderse en el plan.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Qué es el Barrio Puerto de Valparaíso?',
        a: 'El sector histórico del plan de Valparaíso que rodea Plaza Sotomayor, con calles, comercio tradicional y patrimonio portuario, parte del área reconocida como Patrimonio Mundial.'
      },
      {
        q: '¿Se puede recorrer el Barrio Puerto a pie?',
        a: 'Sí. Es un sector pensado para caminar, con la plaza, el muelle y los accesos a los cerros como puntos principales. Ten en cuenta las aceras irregulares y el tránsito.'
      }
    ],
    related: [
      { key: 'patrimonio-valparaiso', label: 'Patrimonio Mundial' },
      { key: 'muelle-prat', label: 'Muelle Prat' },
      { key: 'ruta-a-pie', label: 'Ruta a pie' }
    ],
    heroPhoto: 0
  },

  'lugares-cercanos': {
    key: 'lugares-cercanos',
    kicker: 'A pie',
    h1: 'Lugares cercanos a la plaza',
    title: 'Qué ver cerca de Plaza Sotomayor, Valparaíso',
    description:
      'Qué ver cerca de Plaza Sotomayor en Valparaíso: Muelle Prat, Paseo Yugoslavo, Ascensor El Peral y Barrio Puerto, encadenados en un recorrido a pie.',
    lead: 'Alrededor de la plaza se encadenan el muelle, el barrio histórico, un ascensor patrimonial y un mirador.',
    answer:
      'Cerca de Plaza Sotomayor se encadenan Muelle Prat, el Barrio Puerto, el Ascensor El Peral y el Paseo Yugoslavo. Juntos forman un recorrido natural a pie; desde allí se puede continuar hacia los cerros Alegre y Concepción.',
    sections: [
      {
        h2: 'La secuencia natural',
        paragraphs: [
          '<strong>Muelle Prat</strong>, el <strong>Barrio Puerto</strong>, el <strong>Ascensor El Peral</strong> y el <strong>Paseo Yugoslavo</strong> se suceden a poca distancia de la plaza. Es una de las secuencias más cómodas para entender Valparaíso en poco tiempo.',
          'No hace falta “terminar” la plaza: funciona mejor como nudo entre el plan, el puerto y los cerros históricos.',
          'Puestos en orden, esos puntos cubren en pocas cuadras lo esencial del frente portuario y del plan histórico. La distancia entre ellos es corta, así que el recorrido se resuelve caminando. Esa concentración permite ver mucho en poco tiempo y explica por qué la plaza es un buen punto de partida. Con una hora o dos se cubre buena parte del frente portuario.'
        ]
      },
      {
        h2: 'Otros puntos de la ciudad',
        paragraphs: [
          'Valparaíso tiene otras plazas y sectores de interés, como la <strong>Plaza de la Victoria</strong>, la <strong>Plaza Aníbal Pinto</strong> o la <strong>Plaza O’Higgins</strong>. Cada una corresponde a un lugar distinto dentro de la ciudad.',
          'Si buscas específicamente Sotomayor, esta guía se centra en la plaza y su frente portuario; el resto de plazas son visitas complementarias.',
          'Si el objetivo es conocer Valparaíso en conjunto, otras plazas y sectores de la ciudad complementan la visita. Pero conviene no confundirlos con Sotomayor, que es un punto distinto dentro de la ciudad. Si el interés principal es la historia portuaria, la plaza y su entorno bastan por sí solos. Las demás plazas de la ciudad responden a otros sectores y a otras épocas.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Qué se puede visitar caminando desde Plaza Sotomayor?',
        a: 'Muelle Prat, el Barrio Puerto, el Ascensor El Peral y el Paseo Yugoslavo forman una secuencia natural. Desde allí se continúa hacia los cerros Alegre y Concepción.'
      },
      {
        q: '¿Hay otras plazas cerca?',
        a: 'Valparaíso tiene varias plazas patrimoniales, como la Plaza de la Victoria, la Plaza Aníbal Pinto y la Plaza O’Higgins, pero están en sectores distintos de la ciudad.'
      }
    ],
    related: [
      { key: 'muelle-prat', label: 'Muelle Prat' },
      { key: 'ascensor-el-peral', label: 'Ascensor El Peral' },
      { key: 'ruta-a-pie', label: 'Ruta a pie' }
    ],
    heroPhoto: 3
  },

  // ── D · Itinerarios y recorridos ──────────────────────────────────────────
  'ruta-a-pie': {
    key: 'ruta-a-pie',
    kicker: 'Itinerario',
    h1: 'Ruta a pie por la plaza y el puerto',
    title: 'Ruta a pie por Plaza Sotomayor y el frente portuario',
    description:
      'Una ruta a pie por Plaza Sotomayor, Muelle Prat, el Barrio Puerto y el Ascensor El Peral, con el orden recomendado y consejos prácticos.',
    lead: 'Una secuencia sencilla para recorrer la plaza y su entorno sin perder tiempo en traslados.',
    answer:
      'Una ruta a pie razonable es: Plaza Sotomayor → Monumento a los Héroes de Iquique → Muelle Prat → Barrio Puerto → Ascensor El Peral → Paseo Yugoslavo. Duración orientativa: entre 2 y 3 horas, según paradas.',
    sections: [
      {
        h2: 'El recorrido, paso a paso',
        paragraphs: [
          'Empieza en la plaza, rodea el <strong>Monumento a los Héroes de Iquique</strong> y observa la antigua Intendencia. Sigue hacia <strong>Muelle Prat</strong> para ver el frente portuario y luego internarte por el <strong>Barrio Puerto</strong>.',
          'Si el ascensor está operativo, sube con el <strong>Ascensor El Peral</strong> hasta el <strong>Paseo Yugoslavo</strong> y termina con una vista sobre la bahía.',
          'La ruta puede hacerse en cualquier orden, pero partir de la plaza y terminar en un mirador deja la subida para el final. Así se evita bajar y volver a subir por el mismo camino. El recorrido se puede acortar o ampliar según el tiempo disponible, ya que los puntos están próximos entre sí. Lo importante es mantener un orden que evite cruzar dos veces la misma zona.'
        ],
        list: [
          'Plaza Sotomayor y monumento central',
          'Antigua Intendencia (edificio de la Armada)',
          'Muelle Prat y borde portuario',
          'Barrio Puerto',
          'Ascensor El Peral y Paseo Yugoslavo'
        ]
      },
      {
        h2: 'Consejos para la ruta',
        paragraphs: [
          'Lleva <strong>calzado cómodo</strong>: el plan y los cerros combinan aceras irregulares y pendientes. Comprueba el funcionamiento del ascensor antes de contar con él.',
          'Durante las obras anunciadas puede haber cierres acotados o cambios en los pasos peatonales. Revisa los avisos antes de salir y adapta el orden si hace falta.',
          'Un margen adicional de tiempo resulta útil si el ascensor está cerrado o si las obras obligan a desviarse. Llevar agua y protegerse del sol o del viento mejora un recorrido que transcurre buena parte al aire libre. Terminar en un punto alto permite ver la bahía desde otra perspectiva antes de bajar. Si no hay ascensor operativo, conviene valorar si merece la pena subir a pie.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuánto dura la ruta a pie por la plaza y el puerto?',
        a: 'Entre 2 y 3 horas de referencia, incluyendo la plaza, el muelle, el Barrio Puerto y, si el ascensor está operativo, el Paseo Yugoslavo.'
      },
      {
        q: '¿La ruta tiene pendientes?',
        a: 'La parte de la plaza, el muelle y el plan es relativamente llana. Subir a los cerros, con ascensor o a pie, añade pendientes y escaleras.'
      }
    ],
    related: [
      { key: 'itinerario-1-hora', label: 'Itinerario 1 hora' },
      { key: 'itinerario-medio-dia', label: 'Itinerario medio día' },
      { key: 'muelle-prat', label: 'Muelle Prat' }
    ],
    heroPhoto: 0,
    showMap: true
  },

  'itinerario-1-hora': {
    key: 'itinerario-1-hora',
    kicker: 'Itinerario',
    h1: 'Plaza Sotomayor en 1 hora',
    title: 'Plaza Sotomayor en una hora: itinerario corto',
    description:
      'Qué ver en Plaza Sotomayor en una hora: el monumento, los edificios patrimoniales y el frente portuario en un recorrido breve y eficiente.',
    lead: 'Si solo tienes una hora, hay una forma eficiente de entender la plaza y su entorno inmediato.',
    answer:
      'En una hora puedes recorrer la plaza, el Monumento a los Héroes de Iquique, la antigua Intendencia y asomarte a Muelle Prat. Es un recorrido corto centrado en el eje monumental y el frente portuario.',
    sections: [
      {
        h2: 'Qué alcanzas a ver',
        paragraphs: [
          'Con una hora, el recorrido se concentra en el <strong>eje monumental</strong>: la plaza, el monumento y la fachada de la antigua Intendencia. Después, una vuelta corta hacia <strong>Muelle Prat</strong> para ver la bahía.',
          'Deja los cerros y los ascensores para otra ocasión: subir y bajar consume tiempo y energía.',
          'Con tiempo limitado, conviene fijar un punto de inicio claro —por ejemplo, el monumento— y avanzar sin rodeos hacia el muelle. Es mejor ver pocos puntos con calma que intentar cubrir todo el sector. Con una hora, conviene priorizar lo esencial y no intentar abarcar el barrio entero. La plaza y el frente portuario ofrecen ya una idea clara del carácter del lugar.'
        ]
      },
      {
        h2: 'Cómo aprovechar el tiempo',
        paragraphs: [
          'Llega a pie desde la <strong>Estación Puerto</strong> si puedes: es la llegada más directa. Evita horas de mayor actividad si quieres fotos despejadas.',
          'Comprueba antes los pasos peatonales disponibles, porque las obras pueden acortar o desviar algún tramo.',
          'Viajar en transporte público hasta la Estación Puerto reduce el tiempo dedicado a llegar. Evitar las horas de mayor afluencia también ayuda a ganar minutos en el recorrido. Si se dispone de algo más de tiempo, una vuelta corta por el Barrio Puerto completa la visita sin alejarse. En cambio, sumar los cerros exige bastante más margen.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Qué se puede ver en Plaza Sotomayor en una hora?',
        a: 'La plaza, el Monumento a los Héroes de Iquique, la antigua Intendencia y una vuelta corta por Muelle Prat.'
      },
      {
        q: '¿Da tiempo a subir a los cerros en una hora?',
        a: 'No es recomendable. Subir a los cerros añade tiempo y pendientes; en una hora conviene centrarse en el plan y el frente portuario.'
      }
    ],
    related: [
      { key: 'cuanto-tiempo', label: 'Cuánto tiempo' },
      { key: 'itinerario-medio-dia', label: 'Itinerario medio día' },
      { key: 'mejor-hora', label: 'Mejor hora' }
    ],
    heroPhoto: 1
  },

  'itinerario-medio-dia': {
    key: 'itinerario-medio-dia',
    kicker: 'Itinerario',
    h1: 'Medio día en la plaza y el puerto',
    title: 'Medio día en Plaza Sotomayor y el Barrio Puerto',
    description:
      'Un itinerario de medio día por Plaza Sotomayor, Muelle Prat, el Barrio Puerto y los miradores del Paseo Yugoslavo, con paradas para descansar.',
    lead: 'Medio día permite sumar al eje monumental una caminata por el barrio y una subida a los miradores.',
    answer:
      'En medio día puedes ver la plaza y el monumento, caminar por Muelle Prat y el Barrio Puerto, y subir al Paseo Yugoslavo con el Ascensor El Peral si está operativo. Es un recorrido cómodo con tiempo para parar.',
    sections: [
      {
        h2: 'Un plan de medio día',
        paragraphs: [
          'Combina el <strong>eje monumental</strong> de la plaza con el <strong>frente portuario</strong> y una vuelta por el Barrio Puerto. La subida a los miradores añade la vista sobre la bahía y el contraste entre el plan y los cerros.',
          'El orden importa poco; lo práctico es no cruzar la ciudad dos veces y dejar la subida para la parte final.',
          'Medio día permite alternar el recorrido urbano con una pausa y con la subida a los miradores. La clave está en no acumular demasiados puntos y dejar tiempo para caminar con calma. Ese equilibrio entre recorrido y descanso hace que el medio día resulte cómodo para la mayoría de visitantes. La clave está en adaptar el ritmo al tiempo real disponible.'
        ],
        list: [
          'Plaza, monumento y antigua Intendencia',
          'Muelle Prat',
          'Barrio Puerto y calles del plan',
          'Ascensor El Peral y Paseo Yugoslavo',
          'Pausa para comer o tomar algo en el sector'
        ]
      },
      {
        h2: 'Pausas y ritmo',
        paragraphs: [
          'Reserva tiempo para una <strong>pausa</strong> en el sector: hay cafés y locales en el plan, aunque conviene comprobar dirección, carta y horario de cada uno.',
          'Si llueve, prioriza los tramos cubiertos y los interiores del plan; los miradores pierden atractivo con mal tiempo.',
          'Si la subida a los cerros no es posible, el medio día puede reorientarse al plan, el barrio y el frente portuario, que ya ofrecen una visión completa del sector. Si la visita coincide con las obras anunciadas, conviene comprobar los pasos disponibles y ajustar el recorrido. Un plan flexible evita que un cierre puntual arruine la jornada.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Qué se puede hacer en medio día en Plaza Sotomayor?',
        a: 'Ver la plaza y el monumento, recorrer Muelle Prat y el Barrio Puerto, y subir al Paseo Yugoslavo con el Ascensor El Peral si está operativo.'
      },
      {
        q: '¿Conviene comer en el sector?',
        a: 'Hay cafés y locales en el plan y el Barrio Puerto, pero conviene comprobar dirección, carta y horario de cada uno antes de contar con ellos.'
      }
    ],
    related: [
      { key: 'itinerario-1-dia', label: 'Itinerario 1 día' },
      { key: 'donde-comer', label: 'Dónde comer' },
      { key: 'ruta-a-pie', label: 'Ruta a pie' }
    ],
    heroPhoto: 3
  },

  'itinerario-1-dia': {
    key: 'itinerario-1-dia',
    kicker: 'Itinerario',
    h1: 'Un día en Valparaíso desde la plaza',
    title: 'Un día en Valparaíso desde Plaza Sotomayor',
    description:
      'Itinerario de un día en Valparaíso con Plaza Sotomayor como punto de partida: puerto, cerros históricos, miradores y patrimonio en una jornada.',
    lead: 'Con un día completo, la plaza funciona como punto de partida hacia el puerto y los cerros históricos.',
    answer:
      'Un día en Valparaíso puede empezar en Plaza Sotomayor, seguir por Muelle Prat y el Barrio Puerto, y dedicar la tarde a los cerros Alegre y Concepción y sus miradores. Con calzado cómodo, el recorrido cubre lo esencial del plan y del área patrimonial.',
    sections: [
      {
        h2: 'Mañana: plan y puerto',
        paragraphs: [
          'Comienza en la plaza, con el <strong>Monumento a los Héroes de Iquique</strong> y la antigua Intendencia. Continúa hacia <strong>Muelle Prat</strong> y recorre el Barrio Puerto, el núcleo histórico del plan.',
          'Si viajas en tren, la <strong>Estación Puerto</strong> deja cerca el punto de partida.',
          'Empezar temprano deja margen para el puerto, el barrio y los cerros sin prisas. Distribuir los puntos por zonas evita desplazamientos innecesarios a lo largo de la jornada. Con un día completo se puede incluir alguna pausa para comer y aun así cubrir el plan y los cerros. La cercanía entre los puntos permite avanzar sin grandes desplazamientos.'
        ]
      },
      {
        h2: 'Tarde: cerros y miradores',
        paragraphs: [
          'Dedica la tarde a los <strong>cerros Alegre y Concepción</strong>, dentro del área reconocida como Patrimonio Mundial. Los ascensores patrimoniales y los miradores ofrecen la mejor vista sobre la bahía.',
          'El recorrido tiene pendientes: conviene tomar pausas y verificar que los ascensores estén operativos antes de contar con ellos.',
          'Terminar la jornada en un mirador permite ver la bahía con la luz de la tarde. Conviene calcular la bajada con luz natural, sobre todo por calles y escaleras. Si queda tiempo, el borde portuario al atardecer ofrece una última vista de la bahía antes de terminar. Conviene, eso sí, no dejar la bajada de los cerros para la noche.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Basta un día para ver Plaza Sotomayor y Valparaíso?',
        a: 'Un día permite cubrir lo esencial: la plaza y el puerto por la mañana y los cerros históricos por la tarde. El tiempo disponible siempre condiciona cuánto se profundiza.'
      },
      {
        q: '¿Cómo se organiza un día en Valparaíso desde la plaza?',
        a: 'Mañana en el plan y el frente portuario, tarde en los cerros Alegre y Concepción con sus miradores. Calzado cómodo y pausas ayudan a sostener el ritmo.'
      }
    ],
    related: [
      { key: 'itinerario-medio-dia', label: 'Itinerario medio día' },
      { key: 'cerro-alegre', label: 'Cerro Alegre' },
      { key: 'fotografia', label: 'Fotografía' }
    ],
    heroPhoto: 0
  },

  'con-ninos': {
    key: 'con-ninos',
    kicker: 'Con niños',
    h1: 'Visitar la plaza con niños',
    title: 'Plaza Sotomayor con niños: qué tener en cuenta',
    description:
      'Plaza Sotomayor con niños: un espacio abierto frente al puerto, recomendaciones de seguridad, duración del paseo y qué combinar cerca.',
    lead: 'La plaza es un espacio abierto y accesible, útil para un paseo corto con niños junto al puerto.',
    answer:
      'La plaza es un espacio público abierto, sin entrada general, lo que la hace práctica para un paseo corto con niños. Conviene vigilarlos cerca del tránsito y del borde portuario, y ajustar la duración a su resistencia.',
    sections: [
      {
        h2: 'Por qué funciona con niños',
        paragraphs: [
          'Al ser un <strong>espacio público abierto</strong> y sin una entrada general, se puede entrar y salir sin horarios ni tickets. El muelle y el frente portuario suelen resultar atractivos para los más pequeños.',
          'La cercanía de la <strong>Estación Puerto</strong> facilita llegar y volver sin trayectos largos.',
          'El interés de los niños suele centrarse en el movimiento del puerto y en el espacio abierto para caminar. Explicarles de forma sencilla qué conmemora el monumento puede convertir la visita en una experiencia educativa. Elegir horas de menos tránsito facilita moverse con niños por el plan. También ayuda llevar agua y prever un lugar donde descansar a mitad del paseo.'
        ]
      },
      {
        h2: 'Seguridad y ritmo',
        paragraphs: [
          'Hay <strong>tránsito y cruces</strong> en el entorno, así que conviene mantener a los niños cerca de la mano, sobre todo cerca de las calzadas y del borde del muelle.',
          'Los cerros y los ascensores implican <strong>pendientes y escaleras</strong>. Con niños pequeños, puede ser mejor quedarse en el plan y el puerto y reservar los cerros para otra visita.',
          'Con niños pequeños, conviene limitar el recorrido a tramos cortos y prever pausas. El plan y el frente portuario bastan para una salida de poco más de una hora. Si el paseo se alarga, el muelle suele ser el punto que más retiene la atención de los niños. Conviene recordarles mantenerse lejos del borde y de las calzadas.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Es un buen plan visitar la plaza con niños?',
        a: 'Sí. Es un espacio abierto y gratuito, útil para un paseo corto junto al puerto. Conviene vigilar a los niños cerca del tránsito y del borde marítimo.'
      },
      {
        q: '¿Conviene subir a los cerros con niños pequeños?',
        a: 'Puede resultar exigente por las pendientes y escaleras. Con niños pequeños suele ser más cómodo quedarse en el plan y el frente portuario.'
      }
    ],
    related: [
      { key: 'itinerario-1-hora', label: 'Itinerario 1 hora' },
      { key: 'cuanto-tiempo', label: 'Cuánto tiempo' },
      { key: 'muelle-prat', label: 'Muelle Prat' }
    ],
    heroPhoto: 3
  },

  'adultos-mayores': {
    key: 'adultos-mayores',
    kicker: 'Visitantes mayores',
    h1: 'Visitar la plaza a un ritmo tranquilo',
    title: 'Plaza Sotomayor para visitantes mayores: ritmo y recorrido',
    description:
      'Plaza Sotomayor para visitantes mayores: recorrido en terreno llano, pausas, accesos y cómo evitar pendientes innecesarias hacia los cerros.',
    lead: 'El plan de la plaza permite un recorrido tranquilo, con paradas, sin necesidad de subir a los cerros.',
    answer:
      'La plaza y su entorno inmediato se recorren casi por completo en llano, con la Estación Puerto cerca. Se puede prescindir de los cerros y limitar el paseo al plan, el monumento y el frente portuario.',
    sections: [
      {
        h2: 'Un recorrido sin pendientes',
        paragraphs: [
          'La plaza, el monumento y el frente portuario se recorren en el <strong>plan llano</strong> de la ciudad. La <strong>Estación Puerto</strong> queda cerca, lo que reduce los desplazamientos largos.',
          'Es posible prescindir de los ascensores y de los cerros y aun así entender el eje monumental y la bahía.',
          'Recorrer el plan a un ritmo pausado permite detenerse en el monumento y en las fachadas sin afrontar cuestas. La cercanía entre la plaza, el muelle y el barrio reduce los trayectos largos. El recorrido puede completarse con calma en menos de una hora si se limita al eje monumental y al muelle. Sentarse a descansar en los tramos llanos es sencillo.'
        ]
      },
      {
        h2: 'Pausas y comodidad',
        paragraphs: [
          'Conviene <strong>dosificar el recorrido</strong> con pausas y elegir las horas de menos calor o menos tránsito. Llevar agua y calzado cómodo ayuda.',
          'Las aceras del plan son irregulares en tramos y puede haber obras; revisa los pasos peatonales para elegir el itinerario más cómodo.',
          'Elegir horas de menos calor y de menor tránsito mejora la comodidad. Consultar el estado de los accesos permite evitar los tramos en obra, que pueden obligar a rodeos. Si se visita en grupo, fijar un punto de encuentro en la plaza ayuda a no dispersarse. La señalización del sector puerto facilita orientarse sin caminar de más.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Se puede visitar la plaza sin subir a los cerros?',
        a: 'Sí. La plaza, el monumento y el frente portuario quedan dentro del plan llano, así que no hace falta tomar ascensores ni subir pendientes.'
      },
      {
        q: '¿Hay pausas posibles cerca?',
        a: 'En el sector hay cafés y locales en el plan, aunque conviene comprobar su horario y servicio antes de contar con ellos.'
      }
    ],
    related: [
      { key: 'accesibilidad', label: 'Accesibilidad' },
      { key: 'cuanto-tiempo', label: 'Cuánto tiempo' },
      { key: 'con-ninos', label: 'Con niños' }
    ],
    heroPhoto: 0
  },

  'dias-de-lluvia': {
    key: 'dias-de-lluvia',
    kicker: 'Clima',
    h1: 'Qué hacer si llueve',
    title: 'Plaza Sotomayor en un día de lluvia: alternativas',
    description:
      'Qué hacer en Plaza Sotomayor si llueve: recorridos a cubierto, precauciones con el suelo y cómo reorganizar la visita cuando el tiempo no acompaña.',
    lead: 'Con lluvia, la plaza pierde parte de su atractivo al aire libre, pero el plan y el barrio ofrecen alternativas cercanas.',
    answer:
      'Si llueve, conviene priorizar los tramos cubiertos y los interiores del plan, reducir el tiempo en el frente portuario y postergar los miradores. La plaza sigue siendo visitable, pero el suelo y las escaleras pueden resbalar.',
    sections: [
      {
        h2: 'Lo primero, la seguridad',
        paragraphs: [
          'Con lluvia, las <strong>aceras irregulares</strong>, las escaleras y las pendientes hacia los cerros se vuelven resbaladizas. Es prudente extremar la precaución y evitar zonas con desniveles.',
          'El frente portuario y los miradores rinden menos con mal tiempo; conviene reducirlos o dejarlos para otro día.',
          'En un día de lluvia, la prioridad es reducir el tiempo a la intemperie y evitar superficies resbaladizas. El frente portuario y los miradores rinden menos, así que conviene concentrarse en el plan. Conviene también evitar los miradores de los cerros, donde el suelo mojado y las escaleras aumentan el riesgo. Si la lluvia es fuerte, puede ser mejor posponer la visita.'
        ]
      },
      {
        h2: 'Alternativas en el plan',
        paragraphs: [
          'El <strong>plan</strong> y el <strong>Barrio Puerto</strong> permiten caminar con más cobertura que los cerros. Los interiores, cafés y locales del sector ofrecen refugio entre tramos.',
          'Si el mal tiempo se prolonga, puede ser mejor concentrar la visita en la plaza y su entorno inmediato y reservar los cerros para una jornada despejada.',
          'Los interiores del plan —locales, galerías y comercios— ofrecen refugio entre tramos. Si el tiempo mejora, puede retomarse el recorrido por el barrio y el muelle. Si el tiempo mejora a lo largo del día, puede retomarse el recorrido al aire libre sin haber perdido el plan. Las previsiones locales ayudan a decidir si merece la pena esperar.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Vale la pena visitar la plaza si llueve?',
        a: 'Se puede visitar, pero con menos comodidad: el suelo resbala y los miradores y el frente portuario pierden atractivo. Conviene reducir el recorrido y priorizar tramos cubiertos.'
      },
      {
        q: '¿Qué se puede hacer si llueve en Valparaíso?',
        a: 'Priorizar el plan y el Barrio Puerto, con interiores y locales como refugio, y dejar los cerros y los miradores para un día despejado.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Mejor hora' },
      { key: 'consejos-visita', label: 'Consejos de visita' },
      { key: 'itinerario-1-hora', label: 'Itinerario 1 hora' }
    ],
    heroPhoto: 2
  },

  // ── E · Comer y consejos prácticos ────────────────────────────────────────
  'donde-comer': {
    key: 'donde-comer',
    kicker: 'Comer',
    h1: 'Dónde comer cerca de la plaza',
    title: 'Dónde comer cerca de Plaza Sotomayor, Valparaíso',
    description:
      'Opciones para comer cerca de Plaza Sotomayor en Valparaíso: el entorno del Barrio Puerto y el plan, y cómo elegir local comprobando datos actuales.',
    lead: 'Alrededor de la plaza y del Barrio Puerto hay oferta de comida, aunque conviene confirmar cada local antes de contar con él.',
    answer:
      'Cerca de Plaza Sotomayor, el Barrio Puerto y el plan concentran opciones de comida. No se ha verificado un restaurante concreto para esta guía: comprueba dirección, carta y horario actuales de cada local.',
    sections: [
      {
        h2: 'Dónde buscar',
        paragraphs: [
          'La oferta gastronómica se reparte entre el <strong>plan</strong> y el <strong>Barrio Puerto</strong>, en calles cercanas a la plaza y al eje portuario. Muchos locales atienden tanto a residentes como a visitantes.',
          'En lugar de fijar un nombre concreto, resulta más útil orientarse por la zona y decidir en el momento, comprobando el estado del local.',
          'En lugar de depender de una lista fija, resulta más práctico identificar la zona y elegir en el momento según lo que esté abierto. El barrio y el plan concentran la mayor variedad de opciones cercanas. La cercanía entre el plan y el barrio permite comparar varias opciones caminando. Conviene comprobar el estado de cada local antes de decidirse.'
        ]
      },
      {
        h2: 'Cómo elegir sin sorpresas',
        paragraphs: [
          'Los <strong>horarios y cartas cambian</strong> con frecuencia, y pueden verse afectados por las obras del sector. Antes de sentarte, confirma que el local está abierto y qué ofrece.',
          'Si buscas una comida rápida y económica, mira también las opciones del plan y no solo las del frente turístico; suelen concentrar precios más moderados.',
          'Las obras del sector pueden afectar temporalmente a algunos locales, igual que los cambios de temporada. Confirmar antes de desplazarse evita llegar a un local cerrado. Si se visita en horas punta, puede haber más espera en los locales del sector turístico. Los del plan suelen ofrecer alternativas a pocos minutos a pie.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Hay restaurantes junto a Plaza Sotomayor?',
        a: 'El Barrio Puerto y el plan concentran oferta de comida. No se ha verificado un restaurante concreto para esta guía, así que conviene comprobar cada local al momento.'
      },
      {
        q: '¿Los locales están abiertos todos los días?',
        a: 'No necesariamente. Los horarios varían y las obras pueden afectar la actividad del sector. Confirma antes de contar con un local.'
      }
    ],
    related: [
      { key: 'cafeterias', label: 'Cafeterías' },
      { key: 'comida-economica', label: 'Comida económica' },
      { key: 'itinerario-medio-dia', label: 'Itinerario medio día' }
    ],
    heroPhoto: 0
  },

  cafeterias: {
    key: 'cafeterias',
    kicker: 'Comer',
    h1: 'Cafeterías y una pausa',
    title: 'Cafeterías cerca de Plaza Sotomayor: dónde hacer una pausa',
    description:
      'Cafeterías y pausas cerca de Plaza Sotomayor en Valparaíso: el plan y el Barrio Puerto como zonas de descanso durante el recorrido a pie.',
    lead: 'Una pausa para el café encaja bien entre la plaza, el muelle y la subida a los cerros.',
    answer:
      'Cerca de Plaza Sotomayor, el plan y el Barrio Puerto ofrecen cafeterías y locales para una pausa. No se ha verificado un establecimiento concreto: comprueba dirección, horario y servicio antes de contar con él.',
    sections: [
      {
        h2: 'Cuándo hacer la pausa',
        paragraphs: [
          'Una pausa natural es después de recorrer la plaza y <strong>Muelle Prat</strong>, antes de subir a los cerros o de continuar por el barrio. Así se descansa en el plan, donde el terreno es llano.',
          'Si llueve, una cafetería del plan sirve de refugio entre tramos del recorrido.',
          'Una pausa a media mañana o a media tarde encaja bien entre la plaza y la subida a los cerros. Elegir un local en el plan permite descansar en terreno llano antes de afrontar las pendientes. Elegir el momento de la pausa según el recorrido evita interrumpirlo a mitad de un tramo con pendiente. Una parada en el plan resulta más cómoda que en los cerros.'
        ]
      },
      {
        h2: 'Dónde buscar',
        paragraphs: [
          'La oferta se concentra en el <strong>plan</strong> y el <strong>Barrio Puerto</strong>, cerca del eje de la plaza y del puerto. También hay locales ligados al turismo en el entorno de los cerros.',
          'Conviene comprobar el estado de cada local al momento, ya que horarios y servicios pueden cambiar y las obras afectan al sector.',
          'La oferta de cafeterías puede variar con la temporada y con las obras. Conviene comprobar el horario del local elegido antes de contar con él como punto de descanso. Si el objetivo es solo descansar, cualquier local del plan sirve, siempre que esté abierto al llegar. Conviene no depender de un único establecimiento.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Hay cafeterías cerca de la plaza?',
        a: 'El plan y el Barrio Puerto concentran cafeterías y locales. No se ha verificado un establecimiento concreto, así que conviene comprobar cada uno al llegar.'
      },
      {
        q: '¿Dónde conviene hacer una pausa durante el recorrido?',
        a: 'En el plan, después de la plaza y el muelle y antes de subir a los cerros, aprovechando el terreno llano del sector.'
      }
    ],
    related: [
      { key: 'donde-comer', label: 'Dónde comer' },
      { key: 'dias-de-lluvia', label: 'Días de lluvia' },
      { key: 'itinerario-medio-dia', label: 'Itinerario medio día' }
    ],
    heroPhoto: 0
  },

  'comida-economica': {
    key: 'comida-economica',
    kicker: 'Comer',
    h1: 'Comer económico cerca de la plaza',
    title: 'Comer económico cerca de Plaza Sotomayor, Valparaíso',
    description:
      'Cómo comer económico cerca de Plaza Sotomayor: la oferta del plan y el Barrio Puerto frente a las zonas turísticas, y consejos para ajustar el presupuesto.',
    lead: 'El plan y el Barrio Puerto suelen ofrecer precios más moderados que las zonas más turísticas.',
    answer:
      'Para comer económico cerca de Plaza Sotomayor, conviene mirar la oferta del plan y del Barrio Puerto, además de la del frente turístico. No se ha verificado un local concreto: comprueba precios y horarios en el momento.',
    sections: [
      {
        h2: 'Dónde suelen estar los precios moderados',
        paragraphs: [
          'Los locales frecuentados por residentes, en el <strong>plan</strong> y el <strong>Barrio Puerto</strong>, tienden a tener precios más moderados que los situados en las zonas más turísticas del entorno.',
          'Comparar unas pocas calles puede marcar la diferencia; no hace falta alejarse mucho de la plaza.',
          'Comparar opciones en pocas cuadras suele bastar para encontrar precios más moderados. Los locales situados fuera del frente más turístico tienden a ofrecer una relación calidad-precio distinta. Alejarse unas calles de la zona más visitada suele bastar para encontrar opciones distintas. Comparar antes de sentarse es la mejor forma de ajustar el gasto.'
        ]
      },
      {
        h2: 'Consejos de presupuesto',
        paragraphs: [
          'Comprobar la <strong>carta y los precios</strong> antes de sentarse evita sorpresas. Los menús del día y las opciones sencillas suelen ser más económicas.',
          'Como en el resto del sector, los horarios y la disponibilidad pueden variar y verse afectados por las obras.',
          'Los menús del día y las preparaciones sencillas suelen ser más económicos que las cartas extensas. Confirmar el precio antes de pedir evita sorpresas al pagar. En horas de mayor demanda, los menús del día pueden agotarse; llegar algo antes ayuda. Conviene confirmar el precio final antes de pedir.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Dónde se come más barato cerca de la plaza?',
        a: 'En general, los locales del plan y del Barrio Puerto frecuentados por residentes tienden a ser más económicos que los del frente más turístico. Conviene comparar y comprobar precios.'
      },
      {
        q: '¿Hay menús económicos en el sector?',
        a: 'Es habitual encontrar opciones sencillas y menús del día, pero no se ha verificado un local concreto; confirma la carta y el precio antes de sentarte.'
      }
    ],
    related: [
      { key: 'donde-comer', label: 'Dónde comer' },
      { key: 'cafeterias', label: 'Cafeterías' },
      { key: 'consejos-visita', label: 'Consejos de visita' }
    ],
    heroPhoto: 0
  },

  fotografia: {
    key: 'fotografia',
    kicker: 'Fotografía',
    h1: 'Fotografiar la plaza',
    title: 'Fotografía en Plaza Sotomayor: luces, encuadres y consejos',
    description:
      'Consejos de fotografía en Plaza Sotomayor y su entorno: la luz de la bahía, los encuadres del monumento y el respeto por las personas y los actos.',
    lead: 'La plaza, el monumento y la bahía ofrecen encuadres distintos según la luz del día.',
    answer:
      'Para fotografiar Plaza Sotomayor, busca la luz de la mañana o de la tarde sobre la bahía y combina el monumento con la fachada de la antigua Intendencia. Evita interrumpir actos cívicos y respeta a las personas que aparezcan en la imagen.',
    sections: [
      {
        h2: 'Luz y encuadres',
        paragraphs: [
          'La <strong>luz de la mañana</strong> y la de la <strong>última parte de la tarde</strong> suelen dar mejores resultados sobre la bahía. El monumento central y la antigua Intendencia ofrecen un eje claro para componer.',
          'Desde el frente portuario, en dirección a <strong>Muelle Prat</strong>, se obtienen vistas amplias del conjunto y del puerto.',
          'El monumento, la fachada de la antigua Intendencia y el frente portuario forman un eje fotográfico natural. Cambiar de posición y de altura ayuda a variar los encuadres sin alejarse del centro de la plaza. También funcionan bien los encuadres que incluyen el monumento con el puerto al fondo. Conviene mover los pies antes que confiar solo en el zoom.'
        ]
      },
      {
        h2: 'Respeto y contexto',
        paragraphs: [
          'La plaza es un <strong>espacio cívico</strong> con actividad cotidiana y, en ocasiones, ceremonias. Conviene no interrumpir actos oficiales y pedir permiso cuando haya personas identificables en el encuadre.',
          'Durante las obras, algunos tramos pueden estar cerrados o con elementos de trabajo: respeta las señalizaciones y no cruces zonas acotadas.',
          'Si el interés es fotografiar el puerto, el borde de Muelle Prat ofrece vistas amplias de la bahía. Conviene respetar las zonas acotadas por obras y no invadir espacios reservados. Si se fotografían personas, pedir permiso es lo correcto, sobre todo en un espacio tan concurrido. En ceremonias, lo mejor es observar sin interferir.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuál es la mejor hora para fotografiar la plaza?',
        a: 'La mañana y la última parte de la tarde suelen ofrecer mejor luz sobre la bahía. Evita las horas de mayor actividad si quieres vistas despejadas.'
      },
      {
        q: '¿Se puede fotografiar libremente?',
        a: 'Es un espacio público, pero conviene respetar la actividad cotidiana y no interrumpir ceremonias. Si aparecen personas identificables, pide permiso.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Mejor hora' },
      { key: 'monumento-heroes-iquique', label: 'Monumento a los Héroes de Iquique' },
      { key: 'cerro-alegre', label: 'Cerro Alegre' }
    ],
    heroPhoto: 1
  },

  'consejos-visita': {
    key: 'consejos-visita',
    kicker: 'Consejos',
    h1: 'Consejos prácticos para la visita',
    title: 'Consejos para visitar Plaza Sotomayor, Valparaíso',
    description:
      'Consejos prácticos para visitar Plaza Sotomayor en Valparaíso: calzado, tiempo, obras, seguridad y cómo combinar la plaza con el puerto y los cerros.',
    lead: 'Unos pocos consejos ayudan a aprovechar mejor la visita a la plaza y su entorno.',
    answer:
      'Para visitar Plaza Sotomayor, lleva calzado cómodo, revisa los accesos por obras, reserva entre 45 y 90 minutos solo para la plaza y combina el paseo con el muelle y, si puedes, los cerros. Confirma siempre los datos no verificados antes de contar con ellos.',
    sections: [
      {
        h2: 'Antes de salir',
        paragraphs: [
          'Comprueba el <strong>estado de las obras</strong> y los accesos peatonales: el municipio anunció una primera etapa de renovación desde el 1 de noviembre de 2026, prevista para 150 días.',
          'Lleva <strong>calzado cómodo</strong> y ropa adecuada al clima. Entre el plan y los cerros hay aceras desparejas y desniveles.',
          'Revisar el pronóstico y el estado de las obras antes de salir permite elegir el mejor momento. Llevar agua y protección solar o cortavientos, según la estación, mejora la experiencia. Adaptar el calzado y la ropa a la estación evita incomodidades en un recorrido con tramos al aire libre. Un plan flexible ayuda si el tiempo cambia a lo largo del día.'
        ]
      },
      {
        h2: 'Durante la visita',
        paragraphs: [
          'Calcula entre <strong>45 y 90 minutos</strong> para la plaza y el frente portuario, y amplía a 2–3 horas si sumas Muelle Prat y los cerros. Respeta las ceremonias y las zonas acotadas por trabajos.',
          'Presta atención al tránsito del entorno y a los cruces, y guarda tus pertenencias como en cualquier zona concurrida.',
          'Recorrer el sector sin prisa suele ser más gratificante que intentar verlo todo. Guardar tiempo para el muelle y, si apetece, para los cerros, completa la visita. Si la visita se queda corta, puede completarse en otra jornada, ya que los puntos están próximos. Lo importante es disfrutar del sector sin agotarse.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Qué conviene llevar para visitar la plaza?',
        a: 'Calzado cómodo, agua y ropa adecuada al clima. El suelo del plan y de los cerros presenta aceras irregulares y pendientes.'
      },
      {
        q: '¿Hay que comprobar algo antes de ir?',
        a: 'Sí. Conviene revisar el estado de las obras y los accesos peatonales, ya que pueden alterar el recorrido habitual.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Mejor hora' },
      { key: 'cuanto-tiempo', label: 'Cuánto tiempo' },
      { key: 'accesibilidad', label: 'Accesibilidad' }
    ],
    heroPhoto: 0,
    showVisitNotice: true
  },

  // ── F · Antes de decidir ──────────────────────────────────────────────────
  'vale-la-pena': {
    key: 'vale-la-pena',
    kicker: 'Antes de decidir',
    h1: '¿Vale la pena visitar Plaza Sotomayor?',
    title: '¿Vale la pena visitar Plaza Sotomayor? Opinión y contexto',
    description:
      '¿Vale la pena visitar Plaza Sotomayor en Valparaíso? Qué ofrece la plaza, para quién encaja mejor y qué esperar de la visita.',
    lead: 'La plaza es gratuita, céntrica y muy ligada a la identidad de Valparaíso. Para muchos viajeros, sí merece la pena.',
    answer:
      'Sí, para la mayoría de visitantes vale la pena: es un espacio público gratuito, céntrico y representativo de Valparaíso, con el monumento, los edificios patrimoniales y el frente portuario a pocos pasos. Su interés es más histórico y paisajístico que de entretenimiento.',
    sections: [
      {
        h2: 'Para quién encaja mejor',
        paragraphs: [
          'La plaza encaja bien con quien se interesa por la <strong>historia naval</strong>, el <strong>patrimonio</strong> y el <strong>paisaje portuario</strong>, y con quien usa la ciudad como base para caminar. También funciona como punto de partida hacia los cerros.',
          'Quien busque un parque de atracciones o un gran recinto cerrado encontrará aquí algo distinto: una plaza cívica con memoria y vida cotidiana.',
          'Quien llegue esperando un gran parque de entretenimiento puede llevarse otra impresión; quien valore el patrimonio y la memoria histórica encontrará un lugar con sentido. Ajustar las expectativas es parte de disfrutarla. El valor de la plaza está en su papel en la historia y en la vida de la ciudad, más que en grandes instalaciones. Quien lo entienda así suele salir satisfecho.'
        ]
      },
      {
        h2: 'Qué esperar',
        paragraphs: [
          'Espera un <strong>espacio abierto</strong>, sin entrada general, que se recorre en poco tiempo y que gana si se combina con el muelle, el barrio y los miradores.',
          'El atractivo depende en parte del contexto: entender qué conmemora el monumento y qué representa la plaza mejora mucho la experiencia.',
          'El mejor rendimiento llega al combinar la plaza con el muelle, el barrio y los cerros. Vistos en conjunto, esos elementos explican por qué el lugar es uno de los símbolos de Valparaíso. Una visita breve puede bastar para hacerse una idea, y volver más tarde para profundizar. La plaza también funciona bien como primera parada de un recorrido mayor.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Merece la pena visitar Plaza Sotomayor?',
        a: 'Para la mayoría de visitantes, sí: es gratuita, céntrica y representativa de Valparaíso. Su interés es histórico, patrimonial y paisajístico, no de entretenimiento.'
      },
      {
        q: '¿Para qué tipo de viajero es más interesante?',
        a: 'Para quienes aprecian la historia naval, el patrimonio y el paisaje portuario, y para quienes quieren un punto de partida cómodo para recorrer la ciudad a pie.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Mejor hora' },
      { key: 'cuanto-tiempo', label: 'Cuánto tiempo' },
      { key: 'horarios-y-entrada', label: 'Horarios y entrada' }
    ],
    heroPhoto: 0
  },

  'mejor-hora': {
    key: 'mejor-hora',
    kicker: 'Antes de decidir',
    h1: 'Cuál es la mejor hora para ir',
    title: 'Mejor hora para visitar Plaza Sotomayor, Valparaíso',
    description:
      'Cuál es la mejor hora para visitar Plaza Sotomayor: luz de la mañana y de la tarde, afluencia de gente y cómo influyen el clima y las obras.',
    lead: 'Para la mayoría de las visitas, la mañana y la última parte de la tarde ofrecen el mejor equilibrio entre luz y ambiente.',
    answer:
      'La mañana permite recorrer con calma y la última parte de la tarde ofrece buena luz sobre la bahía. Conviene comprobar el tiempo y los accesos por obras antes de salir, porque ambos influyen en la experiencia.',
    sections: [
      {
        h2: 'Mañana o tarde',
        paragraphs: [
          'Por la <strong>mañana</strong> suele haber menos aglomeración y más margen para recorrer la plaza y el muelle con tranquilidad. La <strong>última parte de la tarde</strong> aporta una luz cálida sobre la bahía, atractiva para fotografía.',
          'La hora del mediodía y los momentos de mayor afluencia concentran más gente en el sector.',
          'La luz y la afluencia cambian a lo largo del día, así que no hay una única hora ideal. Elegir según lo que se busque —tranquilidad, luz para fotos o ambiente— es la mejor guía. Si el objetivo es fotografiar, conviene comprobar la posición del sol y la previsión del tiempo. Para evitar multitudes, las primeras horas suelen ser las más tranquilas.'
        ]
      },
      {
        h2: 'Clima y obras',
        paragraphs: [
          'El <strong>clima</strong> condiciona la visita: con lluvia o viento, los miradores y el frente portuario pierden atractivo. Revisa el pronóstico antes de fijar la hora.',
          'Las <strong>obras</strong> anunciadas pueden limitar tramos de la plaza. Comprueba los accesos peatonales del día para evitar desvíos inesperados.',
          'Las estaciones también influyen: los días despejados favorecen los miradores, y los ventosos o lluviosos aconsejan concentrarse en el plan. Revisar el pronóstico el mismo día es recomendable. En verano y en periodos de vacaciones, el sector puede estar más concurrido a cualquier hora. Elegir días laborables, cuando sea posible, reduce la afluencia.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuál es la mejor hora para visitar la plaza?',
        a: 'La mañana, para recorrer con calma, y la última parte de la tarde, por la luz sobre la bahía. El mediodía y las horas punta concentran más gente.'
      },
      {
        q: '¿Influye el clima en la visita?',
        a: 'Sí. Con lluvia o viento, el frente portuario y los miradores pierden atractivo. Conviene revisar el pronóstico antes de fijar la hora.'
      }
    ],
    related: [
      { key: 'fotografia', label: 'Fotografía' },
      { key: 'dias-de-lluvia', label: 'Días de lluvia' },
      { key: 'vale-la-pena', label: '¿Vale la pena?' }
    ],
    heroPhoto: 0
  },

  'cuanto-tiempo': {
    key: 'cuanto-tiempo',
    kicker: 'Antes de decidir',
    h1: 'Cuánto tiempo dedicar',
    title: 'Cuánto tiempo dedicar a Plaza Sotomayor',
    description:
      'Cuánto tiempo dedicar a Plaza Sotomayor: entre 45 y 90 minutos para la plaza y el frente portuario, o 2–3 horas sumando Muelle Prat y los cerros.',
    lead: 'La plaza sola se recorre en menos de una hora; el entorno invita a quedarse más.',
    answer:
      'Para la plaza, el monumento y el frente portuario, calcula entre 45 y 90 minutos. Si sumas Muelle Prat, el Ascensor El Peral y los paseos de los cerros, reserva entre 2 y 3 horas.',
    sections: [
      {
        h2: 'Según lo que quieras hacer',
        paragraphs: [
          'Una visita centrada en la <strong>plaza y el frente portuario</strong> se resuelve en 45–90 minutos. Es el tiempo suficiente para el monumento, los edificios patrimoniales y una vuelta por el muelle.',
          'Si añades <strong>Muelle Prat, el Ascensor El Peral y los cerros</strong>, el conjunto pide entre 2 y 3 horas. Una jornada completa permite sumar los miradores y el área patrimonial.',
          'La duración depende sobre todo de cuánto se camine más allá del eje monumental. Sumar el muelle y los cerros multiplica el tiempo, mientras que una parada breve en la plaza apenas lo alarga. Si se quiere ver todo con calma, conviene reservar la jornada completa. Para una primera aproximación, una hora o dos bastan.'
        ]
      },
      {
        h2: 'Qué alarga o acorta la visita',
        paragraphs: [
          'La <strong>afluencia de gente</strong>, las pausas y el clima modifican los tiempos. Con lluvia o viento, el recorrido tiende a acortarse.',
          'Las obras pueden obligar a desviarse o a dar rodeos, así que conviene dejar un margen adicional.',
          'Dejar un margen de tiempo evita que las obras o la afluencia alteren los planes. Si el objetivo es continuar hacia los cerros, conviene reservar tiempo adicional para la subida y la bajada. Sumar los cerros añade al menos una hora al recorrido, según el medio de subida. Conviene decidir de antemano qué se incluye y qué se deja para otra visita.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Cuánto tiempo se necesita para Plaza Sotomayor?',
        a: 'Entre 45 y 90 minutos para la plaza y el frente portuario. Si sumas Muelle Prat y los cerros, entre 2 y 3 horas.'
      },
      {
        q: '¿Se puede ver la plaza en menos de una hora?',
        a: 'Sí. Centrándose en el monumento, los edificios patrimoniales y una vuelta corta por el muelle, menos de una hora es suficiente.'
      }
    ],
    related: [
      { key: 'itinerario-1-hora', label: 'Itinerario 1 hora' },
      { key: 'itinerario-medio-dia', label: 'Itinerario medio día' },
      { key: 'vale-la-pena', label: '¿Vale la pena?' }
    ],
    heroPhoto: 1
  },

  'preguntas-frecuentes': {
    key: 'preguntas-frecuentes',
    kicker: 'Antes de decidir',
    h1: 'Preguntas frecuentes',
    title: 'Plaza Sotomayor: preguntas frecuentes antes de tu visita',
    description:
      'Preguntas frecuentes sobre Plaza Sotomayor en Valparaíso: entrada, horarios, tiempo de visita, cómo llegar y qué ver cerca, con respuestas claras.',
    lead: 'Respuestas rápidas a las dudas más habituales antes de visitar la plaza.',
    answer:
      'La plaza es un espacio público gratuito frente a Muelle Prat, en el plan de Valparaíso. Se recorre en 45–90 minutos, se llega fácil desde la Estación Puerto y el acceso puede limitarse por obras, actos o recintos interiores con condiciones propias.',
    sections: [
      {
        h2: 'Lo esencial antes de ir',
        paragraphs: [
          'La plaza se ubica en el <strong>plan del Barrio Puerto</strong>, frente a Muelle Prat, y su exterior no requiere entrada. Los tours, la cripta, los museos y los paseos en lancha tienen condiciones separadas.',
          'El <strong>acceso</strong> puede verse limitado por obras, actos cívicos o ceremonias. El dato de “24 horas” que figura en Google Maps proviene de terceros y no asegura la entrada en esos casos.',
          'Las dudas más habituales se refieren a la entrada, la duración, cómo llegar y qué ver cerca. Tener respuestas claras ayuda a decidir cuánto tiempo dedicar y cómo combinar la plaza con el resto del sector. Confirmar la información actualizada es especialmente útil cuando la visita depende de las obras o de un recinto concreto. Los datos pueden cambiar con el tiempo.'
        ]
      },
      {
        h2: 'Cómo organizar la visita',
        paragraphs: [
          'Con <strong>45 a 90 minutos</strong> cubres la plaza y el frente portuario; con 2 a 3 horas sumas Muelle Prat y los cerros. La <strong>Estación Puerto</strong> es una de las llegadas más directas.',
          'Cerca se encadenan Muelle Prat, el Barrio Puerto, el Ascensor El Peral y el Paseo Yugoslavo. Si buscas otras plazas de Valparaíso, están en sectores distintos de la ciudad.',
          'La plaza funciona mejor como parte de un recorrido mayor por el plan y los cerros. Organizar la visita por zonas y comprobar los datos no verificados antes de contar con ellos evita contratiempos. Con la plaza como referencia, organizar el resto del día resulta sencillo. Si surgen dudas durante la visita, la información local del sector ayuda a resolverlas.'
        ]
      }
    ],
    faq: [
      {
        q: '¿Hay que pagar para entrar a Plaza Sotomayor?',
        a: 'No se cobra una entrada general: se trata de un espacio público abierto. Eso sí, los tours, la cripta, los museos y los paseos tienen condiciones propias.'
      },
      {
        q: '¿Cuánto tiempo conviene reservar?',
        a: 'Entre 45 y 90 minutos para la plaza y el frente portuario; entre 2 y 3 horas si sumas Muelle Prat, el Ascensor El Peral y los cerros.'
      },
      {
        q: '¿Cómo se llega a Plaza Sotomayor?',
        a: 'La Estación Puerto está a pocos pasos de la plaza, dentro del tren de cercanías Valparaíso–Limache. A la zona también llegan buses urbanos y el trolebús por el plan.'
      },
      {
        q: '¿Qué se puede ver cerca de la plaza?',
        a: 'En pocos metros se suceden Muelle Prat, el Barrio Puerto, el Ascensor El Peral y el Paseo Yugoslavo; un poco más arriba quedan los cerros Alegre y Concepción.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Cómo llegar' },
      { key: 'horarios-y-entrada', label: 'Horarios y entrada' },
      { key: 'cuanto-tiempo', label: 'Cuánto tiempo' }
    ],
    heroPhoto: 0
  }
};
