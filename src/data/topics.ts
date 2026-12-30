import type { Lang } from '../i18n';

export type TopicGroup = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type TopicRoute = {
  key: string;
  group: TopicGroup;
  /** Path of this page in each language. */
  paths: Record<Lang, string>;
};

export type TopicSection = {
  h2: string;
  paragraphs: string[];
  list?: string[];
};

export type TopicFaq = { q: string; a: string };

export type TopicRelated = { key: string; label: string };

export type TopicContent = {
  key: string;
  /** Small uppercase kicker shown above the hero title. */
  kicker: string;
  h1: string;
  /** SEO <title>. */
  title: string;
  /** Meta description. */
  description: string;
  /** Hero lead paragraph. */
  lead: string;
  /** Direct, one/two-sentence answer shown first for mobile users and featured snippets. */
  answer: string;
  sections: TopicSection[];
  faq: TopicFaq[];
  related: TopicRelated[];
  /** Index into `place.photos` used as the hero background (default 0). */
  heroPhoto?: number;
  /** Render the embedded Google map inside the page. */
  showMap?: boolean;
  /** Render the dated visit notice under the hero (default false). */
  showVisitNotice?: boolean;
};

export const groupLabels: Record<TopicGroup, Record<Lang, string>> = {
  A: { es: 'Ubicación y cómo llegar', en: 'Location & getting there', pt: 'Localização e como chegar' },
  B: { es: 'Historia y patrimonio', en: 'History & heritage', pt: 'História e patrimônio' },
  C: { es: 'Alrededores a pie', en: 'Walking surroundings', pt: 'Arredores a pé' },
  D: { es: 'Itinerarios y recorridos', en: 'Itineraries & routes', pt: 'Roteiros e percursos' },
  E: { es: 'Comer y consejos prácticos', en: 'Food & practical tips', pt: 'Comida e dicas práticas' },
  F: { es: 'Antes de decidir', en: 'Before you decide', pt: 'Antes de decidir' }
};

/**
 * New topic pages built by the data-driven routes. `/como-llegar/` and
 * `/historia/` already existed as dedicated pages and are kept as-is; they are
 * referenced through `extraRoutes` instead of being duplicated here.
 */
export const topicRoutes: TopicRoute[] = [
  // A · Ubicación y cómo llegar
  { key: 'ubicacion', group: 'A', paths: { es: '/ubicacion/', en: '/en/location/', pt: '/pt/localizacao/' } },
  { key: 'desde-terminal-buses', group: 'A', paths: { es: '/desde-terminal-buses/', en: '/en/from-the-bus-terminal/', pt: '/pt/do-terminal-de-onibus/' } },
  { key: 'desde-santiago', group: 'A', paths: { es: '/desde-santiago/', en: '/en/from-santiago/', pt: '/pt/de-santiago/' } },
  { key: 'transporte-publico', group: 'A', paths: { es: '/transporte-publico/', en: '/en/public-transport/', pt: '/pt/transporte-publico/' } },
  { key: 'estacionamiento', group: 'A', paths: { es: '/estacionamiento/', en: '/en/parking/', pt: '/pt/estacionamento/' } },
  { key: 'horarios-y-entrada', group: 'A', paths: { es: '/horarios-y-entrada/', en: '/en/opening-hours-and-entry/', pt: '/pt/horarios-e-entrada/' } },
  { key: 'accesibilidad', group: 'A', paths: { es: '/accesibilidad/', en: '/en/accessibility/', pt: '/pt/acessibilidade/' } },

  // B · Historia y patrimonio
  { key: 'monumento-heroes-iquique', group: 'B', paths: { es: '/monumento-heroes-iquique/', en: '/en/iquique-heroes-monument/', pt: '/pt/monumento-herois-de-iquique/' } },
  { key: 'arturo-prat', group: 'B', paths: { es: '/arturo-prat/', en: '/en/arturo-prat/', pt: '/pt/arturo-prat/' } },
  { key: 'edificio-armada', group: 'B', paths: { es: '/edificio-armada/', en: '/en/armada-building/', pt: '/pt/edificio-da-marinha/' } },
  { key: 'patrimonio-valparaiso', group: 'B', paths: { es: '/patrimonio-valparaiso/', en: '/en/valparaiso-world-heritage/', pt: '/pt/patrimonio-de-valparaiso/' } },
  { key: 'glorias-navales', group: 'B', paths: { es: '/glorias-navales/', en: '/en/navy-day/', pt: '/pt/glorias-navais/' } },

  // C · Alrededores a pie
  { key: 'muelle-prat', group: 'C', paths: { es: '/muelle-prat/', en: '/en/muelle-prat/', pt: '/pt/muelle-prat/' } },
  { key: 'ascensor-el-peral', group: 'C', paths: { es: '/ascensor-el-peral/', en: '/en/ascensor-el-peral/', pt: '/pt/ascensor-el-peral/' } },
  { key: 'cerro-alegre', group: 'C', paths: { es: '/cerro-alegre/', en: '/en/cerro-alegre/', pt: '/pt/cerro-alegre/' } },
  { key: 'cerro-concepcion', group: 'C', paths: { es: '/cerro-concepcion/', en: '/en/cerro-concepcion/', pt: '/pt/cerro-concepcion/' } },
  { key: 'barrio-puerto', group: 'C', paths: { es: '/barrio-puerto/', en: '/en/barrio-puerto/', pt: '/pt/barrio-puerto/' } },
  { key: 'lugares-cercanos', group: 'C', paths: { es: '/lugares-cercanos/', en: '/en/nearby-places/', pt: '/pt/lugares-proximos/' } },

  // D · Itinerarios y recorridos
  { key: 'travel-map', group: 'D', paths: { es: '/mapa-de-rutas/', en: '/en/travel-map/', pt: '/pt/mapa-de-roteiros/' } },
  { key: 'ruta-a-pie', group: 'D', paths: { es: '/ruta-a-pie/', en: '/en/walking-route/', pt: '/pt/roteiro-a-pe/' } },
  { key: 'itinerario-1-hora', group: 'D', paths: { es: '/itinerario-1-hora/', en: '/en/one-hour-itinerary/', pt: '/pt/roteiro-1-hora/' } },
  { key: 'itinerario-medio-dia', group: 'D', paths: { es: '/itinerario-medio-dia/', en: '/en/half-day-itinerary/', pt: '/pt/roteiro-meio-dia/' } },
  { key: 'itinerario-1-dia', group: 'D', paths: { es: '/itinerario-1-dia/', en: '/en/one-day-itinerary/', pt: '/pt/roteiro-1-dia/' } },
  { key: 'con-ninos', group: 'D', paths: { es: '/con-ninos/', en: '/en/with-kids/', pt: '/pt/com-criancas/' } },
  { key: 'adultos-mayores', group: 'D', paths: { es: '/adultos-mayores/', en: '/en/older-visitors/', pt: '/pt/visitantes-idosos/' } },
  { key: 'dias-de-lluvia', group: 'D', paths: { es: '/dias-de-lluvia/', en: '/en/rainy-days/', pt: '/pt/dias-de-chuva/' } },

  // E · Comer y consejos prácticos
  { key: 'donde-comer', group: 'E', paths: { es: '/donde-comer/', en: '/en/where-to-eat/', pt: '/pt/onde-comer/' } },
  { key: 'cafeterias', group: 'E', paths: { es: '/cafeterias/', en: '/en/cafes/', pt: '/pt/cafeterias/' } },
  { key: 'comida-economica', group: 'E', paths: { es: '/comida-economica/', en: '/en/budget-food/', pt: '/pt/comida-barata/' } },
  { key: 'fotografia', group: 'E', paths: { es: '/fotografia/', en: '/en/photography/', pt: '/pt/fotografia/' } },
  { key: 'consejos-visita', group: 'E', paths: { es: '/consejos-visita/', en: '/en/visit-tips/', pt: '/pt/dicas-de-visita/' } },

  // F · Antes de decidir
  { key: 'vale-la-pena', group: 'F', paths: { es: '/vale-la-pena/', en: '/en/is-it-worth-it/', pt: '/pt/vale-a-pena/' } },
  { key: 'mejor-hora', group: 'F', paths: { es: '/mejor-hora/', en: '/en/best-time-to-visit/', pt: '/pt/melhor-horario/' } },
  { key: 'cuanto-tiempo', group: 'F', paths: { es: '/cuanto-tiempo/', en: '/en/how-long-to-visit/', pt: '/pt/quanto-tempo/' } },
  { key: 'preguntas-frecuentes', group: 'F', paths: { es: '/preguntas-frecuentes/', en: '/en/faq/', pt: '/pt/perguntas-frequentes/' } }
];

/** Pages that are not part of the data-driven topics but can be linked from them. */
export const extraRoutes: Record<string, Record<Lang, string>> = {
  home: { es: '/', en: '/en/', pt: '/pt/' },
  'como-llegar': { es: '/como-llegar/', en: '/en/getting-there/', pt: '/pt/como-llegar/' },
  historia: { es: '/historia/', en: '/en/history/', pt: '/pt/historia/' }
};

export function topicRouteByKey(key: string): TopicRoute | undefined {
  return topicRoutes.find((route) => route.key === key);
}

/** Resolve the path of any linkable key (topic or extra page) in a given language. */
export function pathFor(key: string, lang: Lang): string | undefined {
  const route = topicRouteByKey(key);
  if (route) return route.paths[lang];
  return extraRoutes[key]?.[lang];
}

/** Remove a leading language prefix and the surrounding slashes to get a route param. */
export function slugParam(path: string, prefix: string): string {
  return path.replace(prefix, '').replace(/^\/+|\/+$/g, '');
}
