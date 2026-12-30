import type { Lang } from '../i18n';
import { pathFor, type TopicContent } from './topics';

const tourUrl = 'https://www.viator.com/tours/Valparaiso/Famous-Valparaiso/d22148-125297P5?pid=P00339361&amp;mcid=42383&amp;medium=link&amp;campaign=plazasotomayor-com';

function guidedWalk(lang: Lang) {
  const [details, disclosure, label] = {
    es: [
      'La plaza es gratuita y puedes seguir la ruta por tu cuenta. Si prefieres un guía local para orientarte en las subidas, compara este recorrido a pie de pago de 3 h. Sale de Plaza Sotomayor y regresa allí por otro circuito que incluye Paseo 21 de Mayo y los cerros Alegre y Concepción. La ficha incluye las tarifas de los ascensores Reina Victoria y El Peral. Su funcionamiento depende del día. La reserva es para el paseo guiado, no es una entrada al museo.',
      'Podemos recibir una comisión si reservas con este enlace.',
      'Ver horarios y precio del paseo en Viator'
    ],
    en: [
      'The square is free and you can follow this route independently. For help navigating the hills, compare a paid 3-hour walk with a local guide. It starts and ends at Plaza Sotomayor and follows a different circuit via Paseo 21 de Mayo, Cerro Alegre and Cerro Concepción. The listing includes Reina Victoria and El Peral fares. Check whether the lifts are running that day. This booking covers the guided walk, not museum admission.',
      'We may earn a commission if you book through this link.',
      'Check walk times and prices on Viator'
    ],
    pt: [
      'A praça é gratuita e você pode seguir o roteiro por conta própria. Para se orientar nas ladeiras com um guia local, compare este passeio pago de 3 h a pé. Começa e termina na Plaza Sotomayor e segue outro circuito pelo Paseo 21 de Mayo e pelos cerros Alegre e Concepción. A oferta inclui as tarifas dos funiculares Reina Victoria e El Peral. Confira se funcionam no dia. A reserva é para a caminhada guiada, não vale como ingresso do museu.',
      'Podemos receber uma comissão se você reservar por este link.',
      'Ver horários e preço do passeio na Viator'
    ]
  }[lang];
  return `${details}<span class="block my-3 text-sm">${disclosure}</span><a href="${tourUrl}" rel="sponsored nofollow" class="inline-flex min-h-[64px] w-full items-center justify-center rounded-xl bg-[#0d2a3a] px-4 py-3 text-center font-bold text-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#a94c35]">${label}</a>`;
}

const garden = 'https://jbn.cl/sendero-peatonal/';
const winery = 'https://casasdelbosque.cl/es/tour/237-mirador-wine-tour.html';
const pier = ['Muelle Prat', 'muelle-prat'];
const stops = [
  [['Ascensor El Peral', 'ascensor-el-peral'], ['Paseo Yugoslavo', 'cerro-alegre'], ['Museo Baburizza', 'https://www.museobaburizza.cl/']],
  [['Pérgola', 'https://jbn.cl/como-llegar/'], ['Palmeras', garden], ['Laguna Linneo', 'https://jbn.cl/mapa/']],
  [pier, ['Estación Puerto', 'transporte-publico'], ['Caleta Portales', 'https://chile.travel/itinerarios/recorre-los-cerros-de-valparaiso-itinerario-de-2-dias/']],
  [['Edificio de la Armada', 'edificio-armada'], ['Monumento a los Héroes de Iquique', 'monumento-heroes-iquique'], pier],
  [['Casas del Bosque', winery], ['Sala de Barricas', winery], ['Casa Mirador', winery]]
];

// Regional sketch. Close stops are expanded into sequences below the bay.
const lines = [
  ['#943c26', 'M54 130 Q45 154 95 180'],
  ['#266339', 'M54 130 Q184 145 288 85'],
  ['#17548f', 'M54 130 Q182 178 214 68'],
  ['#763578', 'M54 130 L54 89'],
  ['#805000', 'M54 130 Q150 142 256 222']
];

function sketch(label: string, themes: string[]) {
  return `<svg role="img" aria-label="${label}" viewBox="0 0 340 430" style="width:100%;max-width:30rem;margin:auto;display:block" xmlns="http://www.w3.org/2000/svg">
    <rect width="340" height="430" rx="16" fill="#f7f4ed"/>
    <path fill="#c5e3e3" d="M0 16Q0 0 16 0H235Q236 79 172 109Q132 132 65 105L0 80Z"/>
    <g font-family="sans-serif" font-size="14" font-weight="bold" fill="#0d2a3a">
      <text x="16" y="26">↑ N</text><text x="59" y="42">Valparaíso</text>
      <text x="201" y="26">Viña del Mar</text>
      ${lines.map(([color,d],i) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="6 3"/>
        <g transform="translate(20 ${266 + i*34})">
          <text y="5">${i+1} · ${themes[i]}</text>
          <path d="M142 0H290" stroke="${color}" stroke-width="3" stroke-dasharray="6 3"/>
          ${stops[i].map((_,j) => `<circle cx="${142+j*74}" r="15" fill="${color}"/><text x="${142+j*74}" y="5" fill="white" text-anchor="middle">${i+1}.${j+1}</text>`).join('')}
        </g>`).join('')}
      <circle cx="54" cy="130" r="5"/><text x="10" y="119">Sotomayor</text>
      <text x="9" y="82">4 · Muelle Prat</text><text x="97" y="62">3 · Caleta Portales</text>
      <text x="232" y="78">2 · Botánico</text><text x="17" y="197">1 · Cerro Alegre</text>
      <text x="199" y="241">5 · Casablanca</text>
    </g></svg>`;
}

type Copy = Pick<TopicContent, 'h1' | 'title' | 'description' | 'lead' | 'answer' | 'faq'> & {
  themes: string[];
  routes: [string, string, string, string, string][];
  tips: [string, ...string[]];
  labels: [string, string, string, string];
};

export function travelMap(lang: Lang, copy: Copy): TopicContent {
  const { themes, routes, tips, labels, ...meta } = copy;
  const [kicker, transit, kids, safety] = labels;
  return {
    ...meta, kicker, key: 'travel-map',
    sections: [
      { h2: kicker, paragraphs: [sketch(meta.h1, themes)] },
      ...routes.map(([h2, intro, ...details], i) => ({
        h2, paragraphs: [intro, ...stops[i].map(([name, target], j) => {
          const href = target.startsWith('https://') ? target : pathFor(target, lang);
          return `<strong>${i+1}.${j+1} · <a class="underline" href="${href}">${name}</a></strong><br>${details[j]}`;
        }), ...(i === 0 ? [guidedWalk(lang)] : [])]
      })),
      { h2: tips[0], paragraphs: [...tips.slice(1),
        `<a class="underline" href="https://www.puertovalparaiso.cl/bordecostero">Puerto Valparaíso</a> · <a class="underline" href="https://chile.travel/datos-utiles/seguridad/">Chile Travel · ${safety}</a>`] }
    ],
    related: [{ key: 'transporte-publico', label: transit }, { key: 'con-ninos', label: kids }]
  };
}
