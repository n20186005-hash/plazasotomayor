import { travelMap } from './travelMap';
import type { TopicContent } from './topics';

/** Conteúdo em português (pt-BR) das páginas temáticas da Plaza Sotomayor. Espelha topics.es.ts 1:1. */
export const topicsPt: Record<string, TopicContent> = {
  'travel-map': travelMap('pt', {
    "h1": "Mapa de Valparaíso a partir da Plaza Sotomayor",
    "title": "Valparaíso em 5 roteiros | Mapa da Plaza Sotomayor e arredores",
    "description": "Escolha entre arte, bosque, trem à beira-mar, passeio em família e vinhedos. Compare tempos, deslocamentos e reservas a partir da Plaza Sotomayor.",
    "lead": "Sobrou uma hora antes do almoço ou a manhã inteira? Brinque de caça ao tesouro até o cais, suba o morro para ver pintura chilena ou siga de trem pela baía. Reserve saídas separadas para o bosque e os vinhedos.",
    "answer": "Escolha uma linha. As estimativas incluem esperas e a volta à praça. Siga os desvios sinalizados em caso de obras. Os pontos do jardim e da vinícola indicam a ordem da visita. O desenho não está em escala.",
    "themes": [
      "Patrimônio",
      "Bosque",
      "Litoral",
      "Família",
      "Vinhedos"
    ],
    "routes": [
      [
        "1 · Arte no Cerro Alegre · 2–3 h",
        "Para ver o porto do alto e depois procurá-lo nas pinturas. Confira o horário do museu antes de subir. Se o funicular parar, pegue um táxi até o passeio.",
        "Manhã · Caminhe 5–10 min da praça pela Plaza Justicia. Reserve 10–20 min para a fila e a subida paga. Leve trocado.",
        "Meio da manhã · Caminhe 2 min da estação superior. Passe 15–25 min identificando os cais no mirante gratuito.",
        "Antes do almoço · Caminhe 1–3 min pelo passeio. Reserve 45–60 min para as salas com ingresso. Confira horário e tarifa ou admire a fachada e desça pelo El Peral."
      ],
      [
        "2 · Trilha do Jardim Botânico de Viña del Mar · 4–5 h",
        "Para caminhar na sombra. Confira a abertura e o preço do jardim antes de chamar o carro. O ingresso cobre a caminhada. Combine a volta na portaria.",
        "Cedo · Calcule 35–60 min de carro até Camino El Olivar 305 e 10–15 min para entrar e achar a letra F no mapa.",
        "Manhã · Siga as marcas da trilha pelo bosque por 25–40 min. Descanse 10 min entre as palmeiras.",
        "Antes do meio-dia · Caminhe mais 5–10 min. Observe os reflexos na água por 20–30 min. São 1,19 km desde a portaria. Volte pela mesma trilha em 30–45 min e reserve uma hora para o carro."
      ],
      [
        "3 · Do cais à enseada de pesca · 2–3 h",
        "Para observar o trabalho à beira-mar. Siga por terra sem reservar lancha. Confira o funcionamento do trem e a forma de pagamento antes de sair.",
        "Manhã · Caminhe 5–10 min da praça. Observe as lanchas por 15–20 min na área pública gratuita.",
        "Meio da manhã · Caminhe 5–10 min até a estação. Reserve 10–20 min para achar a plataforma sentido Limache e pagar a passagem.",
        "Antes do almoço · Calcule 20–35 min entre espera, trem até Portales e caminhada à enseada. Passe 35–50 min na orla pública gratuita, longe da descarga. Reserve 45 min para voltar de trem e a pé."
      ],
      [
        "4 · Três descobertas com crianças · 60–90 min",
        "Para pernas pequenas, sem escadarias de morro. Os três pontos ao ar livre são gratuitos e dispensam reserva. Se houver tapumes, brinquem da calçada.",
        "Cedo · Caminhem 2–5 min pela praça até o prédio. Procurem pares de janelas por 10 min do lado de fora.",
        "Manhã · Usem a travessia sinalizada em 3–8 min. Passem 10–15 min procurando Prat pelo lado de fora.",
        "Antes do almoço · Caminhem 5–10 min rumo ao mar. Contem as cores das lanchas atrás da proteção por 15–20 min. Voltem à praça em 5–10 min."
      ],
      [
        "5 · Campo de Casablanca na Casas del Bosque · 3–4 h",
        "Para adultos interessados na paisagem agrícola. Reserve o Mirador Premium e leve veículo com motorista que não beba. O guia distribui o tempo entre as três paradas do passeio pago de cerca de 60 min.",
        "Manhã · Reserve 45–65 min de carro pela Ruta 68 e chegue 15 min antes. Calcule 15 min a pé entre as fileiras de videiras com o guia.",
        "No mesmo horário reservado · Caminhe uns 5 min com o grupo e observe as barricas por cerca de 10 min.",
        "Fim da visita · Calcule 5–10 min no seu veículo por estrada de terra e uns 20 min para a vista e a degustação. Volte à praça de carro em 45–65 min."
      ]
    ],
    "tips": [
      "Antes de sair",
      "No verão caminhe cedo e leve água. No inverno com chuva, prefira as salas do museu e evite degraus molhados. Garanta a vaga na vinícola antes de contratar o transporte.",
      "Confira as regras de passaporte e visto para sua nacionalidade. Salve seguro, passagens e mapa offline. Leve cartão, pesos chilenos para pequenas despesas, adaptador C/L e dados móveis. Pergunte se a conta inclui gorjeta sugerida.",
      "Guarde o celular ao atravessar e respeite as áreas restritas do porto. Polícia 133 · Emergências marítimas 137."
    ],
    "faq": [
      {
        "q": "Uma hora basta na praça?",
        "a": "Sim. Reduza cada brincadeira a dez minutos e pule o cais se houver desvios."
      },
      {
        "q": "Dá para ir sem carro?",
        "a": "Sim nos roteiros 1, 3 e 4. Combine a volta do jardim. A visita Mirador exige veículo dentro da propriedade."
      },
      {
        "q": "E se as lanchas não saírem?",
        "a": "Siga pelo litoral de trem. Comece na Estación Puerto se o cais fechar."
      },
      {
        "q": "Vale fazer jardim e vinícola juntos?",
        "a": "Dedique uma manhã a cada passeio. A volta da lagoa pode fazer você perder a reserva em Casablanca."
      }
    ],
    "labels": [
      "Mapa esquemático",
      "Transporte público",
      "Com crianças",
      "Segurança"
    ]
  }),
  // ── A · Localização e como chegar ─────────────────────────────────────────
  ubicacion: {
    key: 'ubicacion',
    kicker: 'Localização',
    h1: 'Onde fica a Plaza Sotomayor',
    title: 'Localização da Plaza Sotomayor, Valparaíso: endereço, mapa e coordenadas',
    description:
      'Onde fica a Plaza Sotomayor em Valparaíso: endereço, coordenadas, mapa e como localizá-la no plano da cidade, em frente ao Muelle Prat e ao Barrio Puerto.',
    lead: 'A praça ocupa a planície costeira da baía, em frente ao Muelle Prat, no coração do Barrio Puerto de Valparaíso.',
    answer:
      'A Plaza Sotomayor está em Sotomayor, Valparaíso, Região de Valparaíso, Chile, em frente ao Muelle Prat. Coordenadas aproximadas: −33.0385622, −71.6287555.',
    sections: [
      {
        h2: 'Endereço e coordenadas',
        paragraphs: [
          'O endereço publicado para a praça é <strong>Sotomayor, Valparaíso, Chile</strong>. Ela fica no chamado “plano” da cidade, a faixa baixa e plana entre o pé dos morros e a orla portuária.',
          'As coordenadas de referência são <strong>−33.0385622, −71.6287555</strong> (latitude, longitude). O Plus Code do Google Maps para o local é X96C+HF.',
          'O código Plus <strong>X96C+HF</strong> permite localizar o ponto exato no Google Maps e em outros aplicativos que o aceitem. Como o endereço postal da praça é genérico, apoiar-se nas coordenadas ou no monumento central ajuda a não confundi-la com outras praças da cidade. Na prática, basta procurar “Plaza Sotomayor, Valparaíso” no aplicativo de mapas e confirmar que o ponto cai em frente ao cais. Diante de endereços genéricos, conferir a localização antes de sair economiza desvios.'
        ]
      },
      {
        h2: 'Como localizá-la no plano',
        paragraphs: [
          'A praça olha para o mar pelo lado do Muelle Prat e fecha seu lado oposto com a antiga Intendencia, hoje sede da Armada de Chile. Ao redor se distribuem o Barrio Puerto, a Estación Puerto e o acesso aos elevadores que sobem aos morros Alegre e Concepción.',
          'Em poucos metros se encadeiam a praça, a estação e o cais, então é fácil se orientar: a baía marca o norte do seu percurso e os morros ficam às costas da frente portuária.',
          'Outra forma de se orientar é tomar o <strong>monumento central</strong> como referência: a praça se organiza ao redor dele, com o mar na direção do Muelle Prat e a fachada da antiga Intendencia no lado oposto. A sinalização do setor portuário ajuda a se localizar se você chegar pelo eixo do Barrio Puerto. A praça serve ainda de referência para o restante do bairro: ao norte ficam o cais e a baía, e ao sul, as ruas que levam aos morros. Posicionar-se primeiro nela facilita circular depois pelo plano.'
        ]
      }
    ],
    faq: [
      {
        q: 'Qual é o endereço da Plaza Sotomayor?',
        a: 'Sotomayor, Valparaíso, Região de Valparaíso, Chile. Fica no plano da cidade, em frente ao Muelle Prat.'
      },
      {
        q: 'Quais são as coordenadas da Plaza Sotomayor?',
        a: 'Aproximadamente −33.0385622 de latitude e −71.6287555 de longitude. Você pode abrir a ficha do local no Google Maps para vê-las em detalhe.'
      },
      {
        q: 'A praça fica no centro de Valparaíso?',
        a: 'Fica no plano do Barrio Puerto, o núcleo cívico e portuário histórico da cidade, não nos morros. É um ponto de partida habitual para percorrer Valparaíso.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Como chegar' },
      { key: 'transporte-publico', label: 'Transporte público' },
      { key: 'muelle-prat', label: 'Muelle Prat' }
    ],
    heroPhoto: 0,
    showMap: true
  },

  'desde-terminal-buses': {
    key: 'desde-terminal-buses',
    kicker: 'Chegada',
    h1: 'Como chegar desde o terminal de ônibus',
    title: 'Do terminal de ônibus de Valparaíso à Plaza Sotomayor',
    description:
      'Como ir do terminal de ônibus de Valparaíso à Plaza Sotomayor: tempos estimados de táxi, opções de transporte urbano e dicas para o trajeto.',
    lead: 'Se você chega de ônibus interurbano, a praça fica a um trajeto curto do terminal. Estas são as opções habituais.',
    answer:
      'Do terminal de ônibus de Valparaíso, a Chile Travel estima cerca de 10 a 15 minutos de táxi ou carro até a praça, conforme o trânsito. Você também pode combinar transporte urbano ou caminhar pelo plano.',
    sections: [
      {
        h2: 'De táxi ou carro',
        paragraphs: [
          'O trajeto entre o terminal de ônibus e a Plaza Sotomayor é curto dentro do plano da cidade. A Chile Travel estima aproximadamente <strong>10 a 15 minutos</strong> de táxi ou carro particular, uma faixa indicativa que depende do trânsito e das obras em andamento.',
          'Não foi verificada uma tarifa concreta: convém consultar o preço antes de subir ou usar um aplicativo.',
          'Dependendo da hora, o trajeto entre o terminal e o plano pode atravessar avenidas com mais trânsito. Se você viaja com bagagem, pedir ao motorista que o deixe no lado da praça que preferir —junto ao monumento ou junto ao cais— reduz o trecho a pé. A faixa de 10 a 15 minutos corresponde a um trajeto com trânsito fluido; nos horários de pico pode se alongar mais. Se a bagagem for pesada ou o grupo for numeroso, convém reservar uma margem extra antes de fixar um horário de chegada.'
        ]
      },
      {
        h2: 'Em transporte urbano',
        paragraphs: [
          'Ônibus urbanos e trólebus percorrem o plano de Valparaíso e conectam o setor do terminal ao eixo do Barrio Puerto. A <strong>Estación Puerto</strong>, ao lado da praça, faz parte do trem de subúrbio Valparaíso–Limache.',
          'Se você viaja com bagagem, verifique a distância entre o ponto e a praça antes de decidir; as calçadas e ladeiras do plano não são sempre confortáveis com malas.',
          'A rede do plano conecta o setor do terminal ao eixo do porto, então basta identificar o ponto mais próximo da praça antes de subir. Como os trajetos podem mudar, convém confirmar o destino na parada ou com o próprio motorista. Vale conferir se o ponto mais próximo da praça fica no mesmo sentido da marcha, para não cruzar o eixo portuário com malas. Em caso de dúvida, o trem até a Estación Puerto costuma ser uma alternativa direta.'
        ]
      }
    ],
    faq: [
      {
        q: 'Quanto tempo se leva do terminal de ônibus à Plaza Sotomayor?',
        a: 'A Chile Travel estima cerca de 10 a 15 minutos de táxi ou carro particular, conforme o trânsito. No transporte urbano, o tempo depende da rota e das paradas.'
      },
      {
        q: 'É possível ir caminhando desde o terminal?',
        a: 'É possível percorrer o plano a pé, mas a distância e a bagagem influenciam. Se você leva malas ou o dia está chuvoso, o táxi ou o transporte urbano costumam ser mais confortáveis.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Como chegar' },
      { key: 'transporte-publico', label: 'Transporte público' },
      { key: 'ubicacion', label: 'Localização' }
    ],
    heroPhoto: 3
  },

  'desde-santiago': {
    key: 'desde-santiago',
    kicker: 'Chegada',
    h1: 'Como chegar desde Santiago',
    title: 'De Santiago à Plaza Sotomayor, Valparaíso: rota e opções',
    description:
      'Como chegar de Santiago à Plaza Sotomayor em Valparaíso: distância pela Ruta 68, ônibus interurbano, transfer e carro particular, com dicas para o trecho final.',
    lead: 'Valparaíso fica a cerca de 120 km de Santiago pela Ruta 68. A praça fica no plano, em frente ao porto.',
    answer:
      'Valparaíso fica a cerca de 120 km de Santiago pela Ruta 68. Você pode chegar de ônibus interurbano, transfer ou carro particular; da estação de ônibus, o plano do porto fica a poucos minutos.',
    sections: [
      {
        h2: 'Distância e rota',
        paragraphs: [
          'O trajeto Santiago–Valparaíso é feito habitualmente pela <strong>Ruta 68</strong>, com uma distância próxima de <strong>120 km</strong> mais o trecho final até o plano da cidade.',
          'Os tempos variam conforme o trânsito e o horário de saída. Nos fins de semana e nos períodos de férias a rota pode ficar congestionada, sobretudo na saída de Santiago.',
          'O trecho final pelo plano costuma ser o mais lento da viagem por causa do trânsito urbano. Sair fora dos horários de pico aproxima o trajeto do tempo estimado e torna a chegada à cidade mais tranquila. A distância de cerca de 120 km é contada apenas até o acesso à cidade; o trecho urbano até o plano soma tempo adicional. Por isso convém calcular a viagem com folga se você quiser chegar em um horário exato.'
        ]
      },
      {
        h2: 'Ônibus interurbano, transfer ou carro',
        paragraphs: [
          'O <strong>ônibus interurbano</strong> chega ao terminal de ônibus de Valparaíso; de lá o trajeto até a praça é curto. Os <strong>serviços de transfer</strong> e o <strong>carro particular</strong> permitem deixar a bagagem e chegar direto ao setor do porto.',
          'Se você dirige, considere que o plano tem ruas estreitas e estacionamento limitado, e verifique os acessos por causa das obras antes de sair.',
          'O ônibus interurbano costuma ser a opção mais econômica e evita dirigir, embora dependa da frequência e do terminal de destino. O carro próprio dá flexibilidade, desde que se resolva o estacionamento em um plano de ruas estreitas. Qualquer que seja o meio escolhido, o último trecho termina sempre no plano, onde a velocidade cai por causa do trânsito e das ruas estreitas. Prever esse detalhe ajuda a escolher o horário de saída de Santiago.'
        ]
      }
    ],
    faq: [
      {
        q: 'A quantos quilômetros Valparaíso fica de Santiago?',
        a: 'Aproximadamente 120 km pela Ruta 68, mais o trecho final até o plano da cidade.'
      },
      {
        q: 'Como se chega de Santiago à Plaza Sotomayor sem carro?',
        a: 'De ônibus interurbano até o terminal de Valparaíso e, de lá, táxi ou transporte urbano até a praça. Também existem serviços de transfer.'
      }
    ],
    related: [
      { key: 'desde-terminal-buses', label: 'Do terminal de ônibus' },
      { key: 'como-llegar', label: 'Como chegar' },
      { key: 'estacionamiento', label: 'Estacionamento' }
    ],
    heroPhoto: 0
  },

  'transporte-publico': {
    key: 'transporte-publico',
    kicker: 'Deslocar-se',
    h1: 'Como chegar em transporte público',
    title: 'Transporte público para a Plaza Sotomayor: metrô, ônibus e trólebus',
    description:
      'Como chegar à Plaza Sotomayor em transporte público: Estación Puerto (trem Valparaíso–Limache), ônibus urbanos e trólebus, e como descer dos morros.',
    lead: 'A praça tem uma estação de trem a poucos passos e conexões de ônibus urbano e trólebus por todo o plano.',
    answer:
      'A forma mais direta é a Estación Puerto, que fica no setor imediatamente ao lado da praça e faz parte do trem de subúrbio Valparaíso–Limache (Merval). Também chegam ônibus urbanos e o trólebus pelo plano.',
    sections: [
      {
        h2: 'Trem de subúrbio e Estación Puerto',
        paragraphs: [
          'A <strong>Estación Puerto</strong> está no entorno imediato da praça, dentro do sistema de trem de subúrbio Valparaíso–Limache, conhecido localmente como Metro Valparaíso ou Merval. É uma das chegadas mais diretas para se movimentar pelo plano.',
          'Verifique os horários e as condições de serviço vigentes antes de depender desse meio, sobretudo em feriados.',
          'A Estación Puerto funciona como terminal urbano do trem de subúrbio que sobe em direção ao interior da região. Ao descer, o monumento e a frente portuária ficam a poucos metros, o que simplifica o primeiro contato com o plano. Convém tratar a estação como ponto de referência: a partir dela, a praça, o cais e o bairro ficam a distâncias curtas. Se o serviço apresentar interrupções, os ônibus urbanos do plano são a alternativa imediata.'
        ]
      },
      {
        h2: 'Ônibus urbanos e trólebus',
        paragraphs: [
          'Diversos <strong>ônibus urbanos</strong> percorrem o plano e o eixo do Barrio Puerto. O <strong>trólebus</strong> de Valparaíso faz parte da paisagem de transporte histórico da cidade e também circula pelo setor.',
          'Os trajetos e pontos podem mudar; confirme a rota no momento da viagem.',
          'O trólebus, por sua antiguidade e seu percurso, também é um traço reconhecível do transporte de Valparaíso. Para se deslocar entre a praça e outros pontos do plano, basta localizar os pontos do eixo portuário e confirmar o sentido da marcha. Percorrer o plano em transporte público permite observar a própria paisagem urbana, com o porto e os morros ao fundo. Para trajetos curtos, no entanto, caminhar costuma ser igualmente rápido e até mais agradável.'
        ]
      },
      {
        h2: 'Descer dos morros',
        paragraphs: [
          'Dos morros Alegre e Concepción você pode usar elevadores como o <strong>Ascensor El Peral</strong> ou o Ascensor Concepción e continuar a pé pelo Barrio Puerto até a praça.',
          'Não se garante o funcionamento de cada elevador nem uma rota sem degraus: consulte o estado do serviço antes de subir.',
          'Descer dos morros a pé é possível por várias ruas e escadas do Barrio Puerto, mas exige cuidado por causa dos desníveis e do piso irregular. Alternar elevador e caminhada conforme o estado do serviço ajuda a ajustar o percurso. Se você descer a pé, convém escolher ruas com menos ladeira e evitar as escadas quando levar bolsas ou estiver com crianças. Em todos os casos, o trecho final desemboca no plano, junto à praça.'
        ]
      }
    ],
    faq: [
      {
        q: 'Há metrô ou trem perto da Plaza Sotomayor?',
        a: 'Sim. A Estación Puerto fica junto à praça e pertence ao trem de subúrbio Valparaíso–Limache, conhecido como Merval ou Metro Valparaíso.'
      },
      {
        q: 'É possível chegar de trólebus?',
        a: 'O trólebus circula pelo plano de Valparaíso e faz parte da paisagem de transporte histórico da cidade. Confirme o trajeto vigente no momento da viagem.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Como chegar' },
      { key: 'ascensor-el-peral', label: 'Ascensor El Peral' },
      { key: 'ubicacion', label: 'Localização' }
    ],
    heroPhoto: 3
  },

  estacionamiento: {
    key: 'estacionamiento',
    kicker: 'De carro',
    h1: 'Estacionamento e chegada de carro',
    title: 'Estacionamento na Plaza Sotomayor, Valparaíso: o que considerar',
    description:
      'O que considerar para chegar de carro à Plaza Sotomayor em Valparaíso: estacionamento no setor do porto, ruas estreitas e recomendações durante as obras.',
    lead: 'O plano de Valparaíso tem ruas estreitas e estacionamento limitado. Se o seu roteiro inclui os morros, deixar o carro e seguir a pé costuma simplificar o percurso.',
    answer:
      'Não foi verificado um estacionamento concreto, nem suas tarifas ou vagas no setor da Plaza Sotomayor. Consulte diretamente antes de dirigir e verifique os acessos por causa das obras.',
    sections: [
      {
        h2: 'Estacionamento no setor',
        paragraphs: [
          'Não foi verificado um operador de estacionamento específico, nem seus preços ou disponibilidade de vagas, no entorno imediato da praça. Convém consultar no momento de chegar e prever alternativas.',
          'Os anúncios de obras municipais descrevem fechamentos pontuais de canteiros centrais e mudanças nas passagens de pedestres, então os acessos podem variar em relação ao habitual.',
          'Diante da falta de dados confirmados, uma alternativa prudente é deixar o carro no plano e completar o percurso a pé ou em transporte urbano. Conferir a sinalização e as restrições locais evita multas e surpresas. Se encontrar vaga para estacionar no setor, convém conferir as condições do local antes de deixar o carro. Para visitas curtas, o transporte público do plano pode ser mais prático do que procurar lugar.'
        ]
      },
      {
        h2: 'Dirigir pelo plano',
        paragraphs: [
          'O plano combina ruas estreitas, trânsito de ônibus e ladeiras em direção aos morros. Se o seu percurso inclui elevadores, mirantes e morros, deixar o carro e continuar a pé costuma ser mais simples.',
          'Calçado confortável faz uma diferença real em Valparaíso: há desníveis fortes e calçadas irregulares.',
          'O plano não foi pensado para o automóvel: há ruas de mão única, trânsito de ônibus e cruzamentos frequentes. Dirigir devagar e antecipar as travessias de pedestres ajuda tanto o visitante quanto quem mora no setor. Depois de deixar o carro, percorrer o plano a pé costuma ser a forma mais cômoda de visitar a praça e o cais. Como os trajetos entre eles são curtos, não se perde muito por não dirigir dentro do setor.'
        ]
      }
    ],
    faq: [
      {
        q: 'Há estacionamento junto à Plaza Sotomayor?',
        a: 'Não foi verificado um estacionamento concreto com tarifas ou vagas confirmadas. Consulte diretamente ao chegar e verifique as restrições por causa das obras.'
      },
      {
        q: 'Convém ir de carro à praça?',
        a: 'Se o seu roteiro inclui os morros e os elevadores, deixar o carro e continuar a pé costuma simplificar o percurso, já que o plano é estreito e tem ladeiras.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Como chegar' },
      { key: 'desde-santiago', label: 'De Santiago' },
      { key: 'transporte-publico', label: 'Transporte público' }
    ],
    heroPhoto: 2
  },

  'horarios-y-entrada': {
    key: 'horarios-y-entrada',
    kicker: 'Antes de ir',
    h1: 'Horários e entrada',
    title: 'Horários e entrada da Plaza Sotomayor: o que saber',
    description:
      'Horários e entrada da Plaza Sotomayor em Valparaíso: a praça como espaço público, o dado de “24 horas” do Maps e as condições que podem limitar o acesso.',
    lead: 'A praça é um espaço público aberto. O acesso pode ser limitado por obras, atos ou o funcionamento de recintos internos.',
    answer:
      'A praça é um espaço público; não foi encontrada uma entrada geral para percorrer seu exterior. O Google Maps mostrava “24 horas” e 4,5/5 com 19.359 avaliações em 29 de outubro de 2026, mas isso não garante o acesso durante obras ou atos.',
    sections: [
      {
        h2: 'A praça como espaço público',
        paragraphs: [
          'Percorrer o exterior da Plaza Sotomayor não exige comprar uma entrada geral. Os preços de tours que se anunciam correspondem a serviços separados e não a uma entrada à praça.',
          'A <strong>cripta</strong> do monumento, os museus e os <strong>passeios de barco</strong> a partir do Muelle Prat têm condições próprias: horários, tarifas e disponibilidade que convém confirmar separadamente.',
          'Como espaço público, a praça é compartilhada com a vida cotidiana do bairro: vizinhos que atravessam em direção ao cais, trabalhadores do setor e visitantes. Essa convivência explica por que não existe um horário de bilheteria, mas sim condições ligadas à atividade do lugar. Como não há catracas nem controle de acesso, a visita se organiza conforme a atividade do lugar, e não segundo um horário de abertura fixo. Vale lembrar que se trata de um espaço em uso cotidiano.'
        ]
      },
      {
        h2: 'O que pode limitar o acesso',
        paragraphs: [
          'O Google Maps mostrava <strong>“24 horas”</strong> como dado de terceiros em 29 de outubro de 2026. Esse dado não garante o acesso durante <strong>obras</strong>, atos cívicos ou cerimônias navais, nem a abertura de recintos internos.',
          'A prefeitura anunciou uma primeira etapa de renovação desde 1º de novembro de 2026, prevista para 150 dias, com fechamentos pontuais de canteiros centrais. Verifique as passagens de pedestres antes de ir.',
          'Antes de viajar, convém consultar os canais oficiais da prefeitura e da Armada de Chile, que costumam anunciar obras e atos com antecedência. Assim se evita chegar no meio de um fechamento ou de uma cerimônia que limite o acesso. Se a visita depender de um recinto específico —a cripta, um museu ou um passeio de barco—, convém confirmar as condições de cada um à parte, já que não seguem o mesmo regime da praça.'
        ]
      }
    ],
    faq: [
      {
        q: 'A entrada da Plaza Sotomayor é gratuita?',
        a: 'A praça é um espaço público e não foi encontrada uma entrada geral para percorrer seu exterior. Os tours anunciados são serviços à parte, e a cripta, os museus e os passeios têm condições próprias.'
      },
      {
        q: 'A praça abre 24 horas?',
        a: 'O Google Maps mostrava “24 horas” como dado de terceiros em 29 de outubro de 2026. Não garante o acesso durante obras, atos ou cerimônias, nem a abertura de recintos internos.'
      }
    ],
    related: [
      { key: 'vale-la-pena', label: 'Vale a pena?' },
      { key: 'consejos-visita', label: 'Dicas de visita' },
      { key: 'monumento-heroes-iquique', label: 'Monumento aos Heróis de Iquique' }
    ],
    heroPhoto: 1,
    showVisitNotice: true
  },

  accesibilidad: {
    key: 'accesibilidad',
    kicker: 'Acessibilidade',
    h1: 'Acessibilidade na visita',
    title: 'Acessibilidade na Plaza Sotomayor: o que convém saber',
    description:
      'Acessibilidade na Plaza Sotomayor e seu entorno: terreno do plano, calçadas, elevadores patrimoniais e recomendações práticas para pessoas com mobilidade reduzida.',
    lead: 'O plano da praça é relativamente plano, mas o entorno combina calçadas irregulares, trânsito e ladeiras em direção aos morros.',
    answer:
      'A praça fica na parte plana do plano de Valparaíso, junto à Estación Puerto, o que facilita o acesso geral. Leve em conta as calçadas irregulares, o trânsito do entorno e que os elevadores patrimoniais não garantem um percurso sem degraus.',
    sections: [
      {
        h2: 'Terreno e entorno',
        paragraphs: [
          'A praça ocupa a planície costeira e sua superfície principal é plana, o que ajuda a se deslocar. No entanto, as ruas do Barrio Puerto combinam <strong>calçadas irregulares</strong>, cruzamentos com trânsito e alguns desníveis.',
          'As obras de renovação anunciadas pela prefeitura podem alterar temporariamente as passagens de pedestres. Convém verificar o estado dos acessos antes da visita.',
          'Para quem usa cadeira de rodas ou carrinho, o terreno plano do plano permite se deslocar com relativa comodidade, desde que se evitem os trechos em obra. Consultar o estado dos acessos no mesmo dia ajuda a escolher um itinerário sem surpresas. Os trechos planos permitem ainda usar o entorno da praça como ponto de encontro e descanso. Vale, porém, planejar as travessias nos pontos sinalizados, onde o trânsito é interrompido, o que dá mais segurança a quem caminha pelo setor.'
        ]
      },
      {
        h2: 'Elevadores e morros',
        paragraphs: [
          'Os <strong>elevadores patrimoniais</strong> que sobem aos morros fazem parte do atrativo de Valparaíso, mas sua operação não é garantida e não necessariamente oferecem um trajeto sem degraus até o mirante.',
          'Se a visita se concentra na praça, no cais e no plano, o percurso pode se manter em terreno plano; subir aos morros implica ladeiras e escadas.',
          'Se a prioridade é a acessibilidade, uma visita limitada ao plano, ao monumento e à frente portuária concentra o essencial sem enfrentar as ladeiras dos morros. Os mirantes ficam como opção para quem puder encarar o desnível. Quem visitar o setor com mobilidade reduzida encontrará no eixo praça–cais o trecho mais simples, com menos desníveis. Os morros, em contrapartida, ficam fora de um percurso sem esforço.'
        ]
      }
    ],
    faq: [
      {
        q: 'A praça é acessível para cadeiras de rodas?',
        a: 'O plano da praça é plano e a Estación Puerto fica perto, o que facilita o acesso geral. As calçadas do entorno são irregulares e os elevadores para os morros não garantem um percurso sem degraus.'
      },
      {
        q: 'É possível visitar sem subir aos morros?',
        a: 'Sim. A praça, o Muelle Prat e o plano do Barrio Puerto podem ser percorridos em terreno majoritariamente plano, sem necessidade de usar elevadores nem subir ladeiras.'
      }
    ],
    related: [
      { key: 'adultos-mayores', label: 'Visitantes idosos' },
      { key: 'cuanto-tiempo', label: 'Quanto tempo' },
      { key: 'como-llegar', label: 'Como chegar' }
    ],
    heroPhoto: 0
  },

  // ── B · História e patrimônio ─────────────────────────────────────────────
  'monumento-heroes-iquique': {
    key: 'monumento-heroes-iquique',
    kicker: 'Marco central',
    h1: 'Monumento aos Heróis de Iquique',
    title: 'Monumento aos Heróis de Iquique na Plaza Sotomayor',
    description:
      'O Monumento aos Heróis de Iquique na Plaza Sotomayor: o que comemora, sua inauguração em 1886, a cripta e seu papel nas cerimônias de Valparaíso.',
    lead: 'O monumento ocupa o centro da praça e é o marco urbano mais reconhecível de Valparaíso.',
    answer:
      'O Monumento aos Heróis de Iquique foi inaugurado em 1886 para homenagear os marinheiros caídos nos combates navais de Iquique e Punta Gruesa, durante a Guerra do Pacífico. Sob o conjunto há uma cripta comemorativa.',
    sections: [
      {
        h2: 'O que comemora',
        paragraphs: [
          'O monumento lembra os marinheiros caídos nos <strong>combates navais de Iquique e Punta Gruesa</strong>, episódios da <strong>Guerra do Pacífico</strong>. Foi inaugurado em <strong>1886</strong> no centro da praça.',
          'A Chile Travel inclui o parêntese “1879” junto ao nome do monumento; o Consejo de Monumentos Nacionales data sua ereção em 1886. Este guia usa 1886 e não toma o parêntese turístico como data de inauguração.',
          'Além de seu valor comemorativo, o monumento organiza o espaço urbano: a praça se estrutura ao redor de seu eixo e as fachadas que a fecham dialogam com ele. É, na prática, o ponto de referência visual de toda a frente portuária. Parar para ler o conjunto e observar a cripta ajuda a entender o que se comemora antes de seguir o passeio. O monumento funciona assim como ponto de partida para interpretar o restante da praça.'
        ]
      },
      {
        h2: 'A cripta e as cerimônias',
        paragraphs: [
          'Sob o conjunto encontra-se uma <strong>cripta comemorativa</strong> vinculada a essa memória naval. O monumento é cenário habitual de atos cívicos e cerimônias institucionais da Armada de Chile.',
          'Por se tratar de um espaço cerimonial ativo, pode haver restrições pontuais de acesso durante atos oficiais.',
          'A presença da Armada de Chile no edifício ao lado reforça o caráter institucional do conjunto. Em datas marcantes do calendário naval, o setor pode concentrar público e restrições temporárias de acesso. Fora das datas cerimoniais, o entorno do monumento recupera o uso cotidiano da praça. Isso permite se aproximar com calma e observar o conjunto sem as restrições próprias de um ato oficial.'
        ]
      }
    ],
    faq: [
      {
        q: 'Quando foi inaugurado o Monumento aos Heróis de Iquique?',
        a: 'Em 1886, segundo o Consejo de Monumentos Nacionales. A Chile Travel menciona “1879” em um parêntese turístico, mas este guia usa a data de ereção de 1886.'
      },
      {
        q: 'O que há sob o monumento?',
        a: 'Uma cripta comemorativa vinculada aos marinheiros dos combates de Iquique e Punta Gruesa. O conjunto é usado para cerimônias cívicas e navais.'
      }
    ],
    related: [
      { key: 'historia', label: 'História do lugar' },
      { key: 'arturo-prat', label: 'Arturo Prat' },
      { key: 'glorias-navales', label: 'Glorias Navales' }
    ],
    heroPhoto: 1
  },

  'arturo-prat': {
    key: 'arturo-prat',
    kicker: 'Personagens',
    h1: 'Arturo Prat e a memória naval',
    title: 'Arturo Prat e a memória naval na Plaza Sotomayor',
    description:
      'Arturo Prat, a Guerra do Pacífico e a memória naval que rodeia a Plaza Sotomayor e seu monumento aos Heróis de Iquique em Valparaíso.',
    lead: 'A figura de Arturo Prat e os combates navais de 1879 explicam por que este espaço é uma referência da memória marítima chilena.',
    answer:
      'Arturo Prat é uma das figuras centrais da memória naval chilena por seu papel no combate naval de Iquique, em 1879, durante a Guerra do Pacífico. Essa memória é o que dá sentido ao Monumento aos Heróis de Iquique, no centro da praça.',
    sections: [
      {
        h2: 'A memória naval e a praça',
        paragraphs: [
          'O combate naval de <strong>Iquique</strong>, em <strong>1879</strong>, e a figura de <strong>Arturo Prat</strong> fazem parte do relato fundacional da Armada de Chile. O Monumento aos Heróis de Iquique, no centro da praça, traduz essa memória em um marco urbano.',
          'A praça também recebeu o nome de <strong>Rafael Sotomayor Baeza</strong>, ministro da Guerra e Marinha durante a Guerra do Pacífico, reforçando seu vínculo com a história naval do país.',
          'A figura de Prat está associada a valores de serviço e sacrifício que a tradição naval chilena transmitiu como parte de sua identidade. Essa carga simbólica explica sua presença recorrente em ruas, monumentos e cerimônias do país. A praça, portanto, não recorda apenas um episódio bélico: também reúne nomes e símbolos da história institucional do Chile. Essa mistura explica por que o lugar segue tendo peso na vida cívica do país.'
        ]
      },
      {
        h2: 'O que ver no entorno',
        paragraphs: [
          'Ao redor da praça, a frente portuária e o Barrio Puerto mantêm nomes, edifícios e cerimônias ligados a essa memória marítima. A <strong>Armada de Chile</strong> ocupa a antiga Intendencia, que remata o lado oposto ao mar.',
          'O nome “Prat” reaparece no cais vizinho e em diversos pontos da cidade, sinal de até que ponto essa memória atravessa Valparaíso.',
          'O nome de Rafael Sotomayor, que dá nome à praça, corresponde a um ministro da Guerra e Marinha da época, de modo que o espaço combina a memória do combate com a da liderança política da contenda. Rastrear esses nomes pelo bairro permite entender como a memória naval se integra à vida diária de Valparaíso. A praça é, nesse sentido, um ponto de entrada para essa leitura histórica.'
        ]
      }
    ],
    faq: [
      {
        q: 'Quem foi Arturo Prat?',
        a: 'Uma das figuras centrais da memória naval chilena, associada ao combate naval de Iquique de 1879, durante a Guerra do Pacífico.'
      },
      {
        q: 'Por que a memória naval está tão presente na praça?',
        a: 'Porque a praça abriga o Monumento aos Heróis de Iquique e leva o nome de Rafael Sotomayor Baeza, ministro da Guerra e Marinha durante a Guerra do Pacífico.'
      }
    ],
    related: [
      { key: 'monumento-heroes-iquique', label: 'Monumento aos Heróis de Iquique' },
      { key: 'glorias-navales', label: 'Glorias Navales' },
      { key: 'historia', label: 'História do lugar' }
    ],
    heroPhoto: 1
  },

  'edificio-armada': {
    key: 'edificio-armada',
    kicker: 'Patrimônio',
    h1: 'O edifício da Armada',
    title: 'Edifício da Armada em Valparaíso: a antiga Intendencia',
    description:
      'A antiga Intendencia de Valparaíso, hoje sede da Armada de Chile: sua arquitetura, sua autoria e seu papel como remate monumental da Plaza Sotomayor.',
    lead: 'O edifício da Armada, antiga Intendencia, fecha o lado dos morros da praça com uma fachada monumental.',
    answer:
      'O edifício que remata a Plaza Sotomayor é a antiga Intendencia de Valparaíso, hoje sede da Armada de Chile. Foi projetado por Ernesto Urquieta e foi concluído em 1910; é um monumento histórico protegido.',
    sections: [
      {
        h2: 'Arquitetura e autoria',
        paragraphs: [
          'A antiga <strong>Intendencia de Valparaíso</strong> preside a extremidade oposta ao mar da praça. O edifício, projetado por <strong>Ernesto Urquieta</strong>, foi concluído em <strong>1910</strong>, no âmbito do centenário da República.',
          'Sua fachada monumental e sua cor definem uma das estampas mais reconhecíveis da cidade, em diálogo com o monumento e a frente portuária.',
          'Sua implantação, voltada para o mar e rematando o eixo da praça, responde a uma ideia urbana de forte presença institucional. O edifício se lê junto com o monumento e a frente portuária como parte de uma mesma composição. Observá-la de diferentes pontos da praça mostra como a fachada muda conforme a luz e a distância. A composição com o monumento e o cais fica mais evidente ao se afastar em direção à borda portuária.'
        ]
      },
      {
        h2: 'Patrimônio e uso atual',
        paragraphs: [
          'O imóvel figura como <strong>monumento histórico</strong> no Consejo de Monumentos Nacionales e faz parte do conjunto protegido da praça. Hoje abriga dependências da <strong>Armada de Chile</strong>.',
          'Trata-se de um recinto institucional: não é um espaço de visita livre e seu acesso depende da atividade oficial.',
          'Como sede institucional em uso, o edifício é mantido e conservado, mas não se oferece como atração turística. Seu valor para o visitante está sobretudo na fachada e no papel que cumpre na imagem da praça. Para o visitante, o edifício se aprecia principalmente de fora, como pano de fundo do eixo da praça. Respeitar seu caráter institucional faz parte da visita, já que não se trata de uma atração turística.'
        ]
      }
    ],
    faq: [
      {
        q: 'Quem projetou o edifício da Armada em Valparaíso?',
        a: 'A antiga Intendencia, hoje sede da Armada, foi projetada por Ernesto Urquieta e foi concluída em 1910.'
      },
      {
        q: 'É possível visitar o edifício da Armada?',
        a: 'É um recinto institucional. Não é um espaço de visita livre e seu acesso depende da atividade oficial, então convém não contar com entrar.'
      }
    ],
    related: [
      { key: 'monumento-heroes-iquique', label: 'Monumento aos Heróis de Iquique' },
      { key: 'patrimonio-valparaiso', label: 'Valparaíso Patrimônio Mundial' },
      { key: 'historia', label: 'História do lugar' }
    ],
    heroPhoto: 2
  },

  'patrimonio-valparaiso': {
    key: 'patrimonio-valparaiso',
    kicker: 'UNESCO',
    h1: 'Valparaíso e o Patrimônio Mundial',
    title: 'Valparaíso Patrimônio da Humanidade e Plaza Sotomayor',
    description:
      'Por que Valparaíso é Patrimônio da Humanidade da UNESCO desde 2003 e como a Plaza Sotomayor, o Barrio Puerto e seus edifícios fazem parte do conjunto protegido.',
    lead: 'A área histórica portuária de Valparaíso entrou na Lista do Patrimônio Mundial da UNESCO em 2003.',
    answer:
      'Em 2003 a UNESCO inscreveu a área histórica portuária de Valparaíso na Lista do Patrimônio Mundial por seu valor urbanístico. A Plaza Sotomayor, o Barrio Puerto e os edifícios que a cercam integram esse conjunto protegido.',
    sections: [
      {
        h2: 'Por que foi reconhecido',
        paragraphs: [
          'Valparaíso é um <strong>porto de encosta</strong>: ruas, elevadores e arquitetura que mostram como a cidade se adaptou a um terreno abrupto diante do mar. Esse valor urbanístico excepcional motivou sua inscrição em <strong>2003</strong>.',
          'O reconhecimento não se limita a um edifício isolado: abrange uma área histórica que articula o plano, os morros e a frente portuária.',
          'O reconhecimento da UNESCO destaca a combinação de um porto, uma cidade e uma paisagem de morros que cresceu de forma singular. Os elevadores, as ruas em degraus e a arquitetura adaptada ao terreno fazem parte dessa leitura. Esse conjunto explica por que Valparaíso se visita a pé e por que seus mirantes são tão valorizados. A cidade não se entende como um monumento isolado, mas como um sistema de plano, morros e porto.'
        ]
      },
      {
        h2: 'A praça dentro do conjunto',
        paragraphs: [
          'A Plaza Sotomayor, declarada <strong>Zona Típica em 1979</strong> junto com os edifícios que a cercam, é uma peça-chave do conjunto. A área protegida se estendeu depois em direção ao cais.',
          'Percorrer a praça e o Barrio Puerto é, na prática, percorrer uma parte do bem inscrito: memória marítima, arquitetura e vida portuária em poucos metros.',
          'A área protegida não se limita ao plano: inclui os morros e a frente marítima, de modo que a praça funciona como porta de entrada do conjunto. Entender essa continuidade ajuda a planejar o percurso entre o plano e os morros. Percorrer o bem inscrito a pé permite ligar o plano aos morros sem sair da área reconhecida. Pela sua posição, a praça é um dos pontos que melhor resume esse conjunto, por isso vale reservar tempo para os dois setores.'
        ]
      }
    ],
    faq: [
      {
        q: 'Desde quando Valparaíso é Patrimônio da Humanidade?',
        a: 'Desde 2003, quando a UNESCO inscreveu a área histórica portuária de Valparaíso na Lista do Patrimônio Mundial.'
      },
      {
        q: 'A Plaza Sotomayor faz parte do Patrimônio Mundial?',
        a: 'Sim. A praça, o Barrio Puerto e os edifícios que a cercam fazem parte do conjunto portuário protegido, além de serem Zona Típica desde 1979.'
      }
    ],
    related: [
      { key: 'historia', label: 'História do lugar' },
      { key: 'barrio-puerto', label: 'Barrio Puerto' },
      { key: 'edificio-armada', label: 'Edifício da Armada' }
    ],
    heroPhoto: 0
  },

  'glorias-navales': {
    key: 'glorias-navales',
    kicker: 'Cerimônias',
    h1: 'Glorias Navales e a praça',
    title: 'Glorias Navales e as cerimônias na Plaza Sotomayor',
    description:
      'O Mês das Glorias Navales e as cerimônias que acontecem na Plaza Sotomayor e seu Monumento aos Heróis de Iquique, em Valparaíso.',
    lead: 'A memória naval se expressa a cada ano em cerimônias que têm a praça como cenário.',
    answer:
      'Em maio, o Mês das Glorias Navales comemora os combates navais da Guerra do Pacífico. A Plaza Sotomayor, com o Monumento aos Heróis de Iquique como centro, é cenário de atos cívicos e navais.',
    sections: [
      {
        h2: 'O Mês das Glorias Navales',
        paragraphs: [
          'Durante maio, o Chile comemora o <strong>Mês das Glorias Navales</strong>, em memória dos combates navais da <strong>Guerra do Pacífico</strong>. É um período de forte atividade cerimonial nas cidades com tradição naval.',
          'Valparaíso, como sede histórica da Armada, vive essas datas com atos institucionais e presença de público no setor do porto.',
          'O calendário de maio concentra atos e cerimônias em diferentes pontos do país, com especial intensidade nas cidades portuárias. Para o visitante, é uma ocasião de ver a praça em sua função cívica mais visível. Para quem visita a cidade nessas datas, o calendário acrescenta um motivo de interesse além do percurso habitual. Ele também implica mais gente e mais atividade no setor do porto.'
        ]
      },
      {
        h2: 'A praça como cenário',
        paragraphs: [
          'O <strong>Monumento aos Heróis de Iquique</strong>, no centro da praça, é o ponto natural das cerimônias. Durante atos oficiais pode haver <strong>restrições pontuais de acesso</strong> ao espaço.',
          'Se você viaja nessas datas, conte com mais gente no setor e com possíveis fechamentos temporários de passagens.',
          'Fora dessas datas, a praça retoma seu ritmo cotidiano de espaço público. Quem busca tranquilidade pode preferir dias sem atos programados no setor. Quem preferir uma visita tranquila pode verificar antes se há atos previstos e, se for o caso, ajustar o horário. Fora dessas datas, a praça mantém seu funcionamento normal.'
        ]
      }
    ],
    faq: [
      {
        q: 'Quando se comemoram as Glorias Navales?',
        a: 'Em maio, em memória dos combates navais da Guerra do Pacífico. A praça e seu monumento são cenário de atos cívicos e navais.'
      },
      {
        q: 'Pode haver fechamentos durante as cerimônias?',
        a: 'Sim. Durante atos oficiais pode haver restrições pontuais de acesso ao espaço. Verifique os avisos antes de ir nessas datas.'
      }
    ],
    related: [
      { key: 'monumento-heroes-iquique', label: 'Monumento aos Heróis de Iquique' },
      { key: 'arturo-prat', label: 'Arturo Prat' },
      { key: 'mejor-hora', label: 'Melhor horário' }
    ],
    heroPhoto: 1
  },

  // ── C · Arredores a pé ────────────────────────────────────────────────────
  'muelle-prat': {
    key: 'muelle-prat',
    kicker: 'A pé',
    h1: 'Muelle Prat',
    title: 'Muelle Prat em Valparaíso: o que ver em frente à Plaza Sotomayor',
    description:
      'Muelle Prat, a orla portuária em frente à Plaza Sotomayor: o que se pode fazer, o contexto dos passeios de barco e como verificar os acessos.',
    lead: 'O Muelle Prat é a frente marítima imediatamente adjacente à praça e o ponto onde a cidade se debruça sobre o porto.',
    answer:
      'O Muelle Prat é a orla portuária situada em frente à Plaza Sotomayor, no plano de Valparaíso. É um ponto habitual para caminhar e contemplar a baía; verifique os acessos por causa das obras e consulte separadamente qualquer passeio de barco.',
    sections: [
      {
        h2: 'O que é e onde fica',
        paragraphs: [
          'O Muelle Prat mantém a praça conectada visual e fisicamente à <strong>baía</strong>. Fica a poucos passos do centro da praça, no eixo do Barrio Puerto.',
          'É um espaço de passagem e contemplação mais do que uma atração com entrada: faz parte do percurso natural da praça em direção à orla costeira.',
          'Do cais, a vista abrange a baía, os morros e o movimento do porto, um dos traços que definem Valparaíso. É um ponto de descanso e contemplação mais do que um percurso com paradas fixas. É também o ponto onde melhor se percebe a relação entre a cidade e seu porto, um dos traços que definem Valparaíso. Um passeio curto pela borda basta para captá-la.'
        ]
      },
      {
        h2: 'Passeios de barco e acessos',
        paragraphs: [
          'Os <strong>passeios de barco</strong> pela baía são serviços oferecidos por operadores privados, com horários e tarifas próprios. Não foi verificado um preço nem um operador concreto para este guia, então convém consultar no local.',
          'As obras de renovação do setor podem modificar os acessos de pedestres e o espaço disponível. Verifique as passagens sinalizadas antes de se aproximar do limite.',
          'A atividade portuária e o trânsito de embarcações fazem parte da paisagem do cais. Por se tratar de uma borda d\'água, convém redobrar a atenção com crianças e respeitar as indicações do local. Se o objetivo for apenas contemplar a baía, não é preciso contratar nenhum serviço: a própria borda do cais serve para isso. Qualquer atividade adicional depende do operador e do momento.'
        ]
      }
    ],
    faq: [
      {
        q: 'O que se pode fazer no Muelle Prat?',
        a: 'Caminhar pela orla portuária e contemplar a baía de Valparaíso. Os passeios de barco são serviços de operadores privados, com condições próprias.'
      },
      {
        q: 'Quanto custa um passeio de barco?',
        a: 'Não foi verificada uma tarifa concreta para este guia. Consulte diretamente no cais, já que horários e preços são definidos por cada operador.'
      }
    ],
    related: [
      { key: 'ubicacion', label: 'Localização' },
      { key: 'ruta-a-pie', label: 'Rota a pé' },
      { key: 'barrio-puerto', label: 'Barrio Puerto' }
    ],
    heroPhoto: 3
  },

  'ascensor-el-peral': {
    key: 'ascensor-el-peral',
    kicker: 'A pé',
    h1: 'Ascensor El Peral',
    title: 'Ascensor El Peral em Valparaíso: como subir ao Paseo Yugoslavo',
    description:
      'O Ascensor El Peral em Valparaíso: como conecta o plano ao Paseo Yugoslavo, o que encontrar lá em cima e o que verificar antes de depender desse elevador.',
    lead: 'O Ascensor El Peral une o plano ao Paseo Yugoslavo, um dos terraços patrimoniais sobre o porto.',
    answer:
      'O Ascensor El Peral é um elevador patrimonial que liga o plano de Valparaíso ao Paseo Yugoslavo, sobre o morro Alegre. Verifique seu funcionamento atual antes de depender dele; não se garante serviço nem uma rota sem degraus.',
    sections: [
      {
        h2: 'O que é e o que conecta',
        paragraphs: [
          'Os <strong>elevadores</strong> fazem parte da identidade de Valparaíso. O Ascensor El Peral conecta o plano ao <strong>Paseo Yugoslavo</strong>, um terraço patrimonial com vistas para o porto.',
          'Lá em cima se acessa o <strong>Museo Baburizza</strong> e o entorno dos morros Alegre e Concepción, com ruas, mirantes e arquitetura colorida.',
          'Os elevadores de Valparaíso são reconhecidos como parte do patrimônio urbano da cidade e como solução histórica para vencer o desnível entre o plano e os morros. Seu valor é tanto funcional quanto simbólico. Subir com o elevador encurta o trajeto, mas o passeio a pé pelas ruas do morro também faz parte do atrativo. Cada opção oferece uma perspectiva diferente do mesmo entorno, então vale escolher conforme o tempo e a disposição.'
        ]
      },
      {
        h2: 'Antes de subir',
        paragraphs: [
          'O funcionamento dos elevadores patrimoniais pode variar. Convém verificar se está operando antes de planejar o percurso em função dele.',
          'Se o elevador não estiver disponível, subir aos morros implica ladeiras e escadas. Alternativas como outros elevadores ou o transporte do plano podem mudar o trajeto.',
          'Se o elevador estiver fora de serviço, o acesso aos mirantes exige caminhar por ruas com ladeira. Planejar a subida com margem de tempo evita que o percurso dependa de um único meio. Convém levar calçado adequado mesmo se usar o elevador, porque os mirantes e as ruas de cima continuam tendo desníveis. A subida e a descida podem ser feitas por meios diferentes conforme o estado do serviço.'
        ]
      }
    ],
    faq: [
      {
        q: 'Aonde leva o Ascensor El Peral?',
        a: 'Conecta o plano de Valparaíso ao Paseo Yugoslavo, sobre o morro Alegre, com acesso ao entorno do Museo Baburizza.'
      },
      {
        q: 'O elevador funciona sempre?',
        a: 'Não se garante. Os elevadores patrimoniais podem ter interrupções de serviço; verifique o estado antes de depender dele.'
      }
    ],
    related: [
      { key: 'transporte-publico', label: 'Transporte público' },
      { key: 'cerro-alegre', label: 'Cerro Alegre' },
      { key: 'lugares-cercanos', label: 'Lugares próximos' }
    ],
    heroPhoto: 0
  },

  'cerro-alegre': {
    key: 'cerro-alegre',
    kicker: 'A pé',
    h1: 'Cerro Alegre',
    title: 'Cerro Alegre desde a Plaza Sotomayor: o que ver e como subir',
    description:
      'O Cerro Alegre de Valparaíso desde a Plaza Sotomayor: como subir, quais ruas e mirantes percorrer e como encaixá-lo na visita à praça.',
    lead: 'O Cerro Alegre combina mirantes, ruas coloridas e patrimônio, a um passo do plano quando se sobe desde a praça.',
    answer:
      'O Cerro Alegre é um dos morros históricos de Valparaíso, com mirantes, ruas coloridas e arquitetura patrimonial. Desde a Plaza Sotomayor se sobe com elevadores como o El Peral ou caminhando, sempre com ladeiras.',
    sections: [
      {
        h2: 'Como chegar desde a praça',
        paragraphs: [
          'Desde a praça, a via mais direta para o morro passa pelo plano do Barrio Puerto e por elevadores como o <strong>Ascensor El Peral</strong>, que sobe em direção ao Paseo Yugoslavo.',
          'Também se pode subir caminhando, mas o percurso inclui <strong>ladeiras e escadas</strong>; verifique antes o estado dos elevadores se pretende usá-los.',
          'Subir ao morro desde a praça significa passar do agito do porto a ruas mais tranquilas e residenciais. O contraste entre o plano e o morro é uma das experiências características de Valparaíso. A subida não é longa em distância, mas é forte em desnível, então convém encará-la com calma. Uma vez lá em cima, o percurso se organiza entre mirantes e ruas do morro.'
        ]
      },
      {
        h2: 'O que ver lá em cima',
        paragraphs: [
          'Lá em cima se sucedem <strong>mirantes</strong> sobre a baía, ruas coloridas, murais e uma oferta de cafés e comércios ligada ao turismo. O <strong>Museo Baburizza</strong>, no Paseo Yugoslavo, é um dos pontos conhecidos.',
          'O conjunto dos morros Alegre e Concepción faz parte da área histórica reconhecida como Patrimônio Mundial, então o passeio tem tanto interesse paisagístico quanto patrimonial.',
          'Além dos mirantes, o morro conserva casas, escadas e passagens que mostram como a cidade se adaptou à encosta. Caminhar sem pressa permite apreciar esse tecido urbano para além dos pontos mais movimentados. O morro se percorre a pé e sem uma ordem fixa; o interessante é se deixar levar por suas ruas. Reservar tempo suficiente permite alternar mirantes, descansos e compras sem pressa.'
        ]
      }
    ],
    faq: [
      {
        q: 'Como se sobe ao Cerro Alegre desde a Plaza Sotomayor?',
        a: 'Com elevadores como o El Peral, que sobe em direção ao Paseo Yugoslavo, ou caminhando. Subir a pé implica ladeiras e escadas.'
      },
      {
        q: 'O que há para ver no Cerro Alegre?',
        a: 'Mirantes sobre a baía, ruas coloridas, murais e o entorno do Museo Baburizza no Paseo Yugoslavo, dentro da área histórica patrimonial.'
      }
    ],
    related: [
      { key: 'ascensor-el-peral', label: 'Ascensor El Peral' },
      { key: 'cerro-concepcion', label: 'Cerro Concepción' },
      { key: 'fotografia', label: 'Fotografia' }
    ],
    heroPhoto: 0
  },

  'cerro-concepcion': {
    key: 'cerro-concepcion',
    kicker: 'A pé',
    h1: 'Cerro Concepción',
    title: 'Cerro Concepción em Valparaíso: o que ver e como chegar',
    description:
      'O Cerro Concepción de Valparaíso: sua relação com a Plaza Sotomayor, os mirantes e passeios da área histórica e como integrá-lo ao percurso.',
    lead: 'O Cerro Concepción prolonga o passeio patrimonial do Cerro Alegre, com mirantes e ruas históricas.',
    answer:
      'O Cerro Concepción é um dos morros históricos de Valparaíso, contíguo ao Cerro Alegre e parte da área patrimonial. Percorre-se a pé, com ladeiras, e se conecta ao plano por elevadores e ruas do Barrio Puerto.',
    sections: [
      {
        h2: 'Um passeio patrimonial',
        paragraphs: [
          'O Cerro Concepción forma, junto ao <strong>Cerro Alegre</strong>, a área histórica mais visitada de Valparaíso. Suas ruas, mirantes e edifícios ilustram o <strong>porto de encosta</strong> reconhecido como Patrimônio Mundial.',
          'O percurso convida a caminhar sem pressa: o interesse está no conjunto, mais do que em um único ponto.',
          'Junto ao Cerro Alegre, o Concepción compartilha origem e caráter, e os dois formam o setor mais conhecido da cidade alta. Suas ruas estreitas, escadas e mirantes refletem a vida dos morros. Por ser uma área residencial além de turística, convém percorrê-la respeitando a vida cotidiana do setor. O interesse está no conjunto urbano, mais do que em pontos isolados, por isso vale caminhar sem pressa e sem invadir a rotina de quem mora ali.'
        ]
      },
      {
        h2: 'Como integrá-lo à visita',
        paragraphs: [
          'Desde a Plaza Sotomayor, a subida pode ser feita com elevadores patrimoniais ou a pé pelo Barrio Puerto. Convém verificar o funcionamento dos elevadores antes de depender deles.',
          'Se o tempo é limitado, uma opção razoável é percorrer a praça e o cais e reservar os morros para uma segunda parte do dia.',
          'Integrar o Concepción à visita depende do tempo e da energia disponíveis. Vê-lo como prolongamento do passeio do Cerro Alegre, e não como destino à parte, simplifica o percurso. Se você tiver pouco tempo, basta se aproximar de um mirante e percorrer algumas ruas para captar o caráter do morro. Subir até o alto exige mais energia e tempo do que parece.'
        ]
      }
    ],
    faq: [
      {
        q: 'O Cerro Concepción fica perto da Plaza Sotomayor?',
        a: 'Fica nos morros históricos acima do plano, contíguo ao Cerro Alegre. Chega-se subindo desde o Barrio Puerto, com elevadores ou a pé.'
      },
      {
        q: 'Qual a diferença entre o Cerro Alegre e o Cerro Concepción?',
        a: 'São morros contíguos que formam um mesmo passeio patrimonial. O Cerro Alegre concentra o Paseo Yugoslavo e o entorno do Museo Baburizza, e o Concepción o prolonga com mais ruas e mirantes.'
      }
    ],
    related: [
      { key: 'cerro-alegre', label: 'Cerro Alegre' },
      { key: 'patrimonio-valparaiso', label: 'Patrimônio Mundial' },
      { key: 'ruta-a-pie', label: 'Rota a pé' }
    ],
    heroPhoto: 0
  },

  'barrio-puerto': {
    key: 'barrio-puerto',
    kicker: 'A pé',
    h1: 'Barrio Puerto',
    title: 'Barrio Puerto de Valparaíso: o que ver ao redor da praça',
    description:
      'O Barrio Puerto de Valparaíso ao redor da Plaza Sotomayor: ruas históricas, comércio tradicional e patrimônio portuário para continuar caminhando.',
    lead: 'O Barrio Puerto é o entorno histórico da praça: ruas, comércio e patrimônio portuário no plano de Valparaíso.',
    answer:
      'O Barrio Puerto é o setor histórico do plano de Valparaíso que rodeia a Plaza Sotomayor. Reúne ruas, comércio tradicional e patrimônio portuário, e é o ponto de partida natural para caminhar em direção ao cais e aos morros.',
    sections: [
      {
        h2: 'O que é o Barrio Puerto',
        paragraphs: [
          'O <strong>Barrio Puerto</strong> é o núcleo histórico do plano de Valparaíso, articulado em torno da praça, da Estación Puerto e da frente marítima. Conserva ruas, edifícios e comércio ligados à vida portuária.',
          'Faz parte da área histórica reconhecida como Patrimônio Mundial e concentra boa parte dos percursos a pé da cidade.',
          'O bairro conserva uma mistura de atividade portuária, comércio e moradia que lhe dá vida para além do turismo. Percorrê-lo permite ver uma Valparaíso menos monumental e mais cotidiana. Essa mistura de usos faz o bairro mudar ao longo do dia, com mais atividade nas horas comerciais. Percorrê-lo em momentos distintos oferece impressões diferentes do mesmo setor, por isso não é preciso ver tudo de uma só vez.'
        ]
      },
      {
        h2: 'Como percorrê-lo',
        paragraphs: [
          'Desde a praça pode-se continuar caminhando em direção ao <strong>Muelle Prat</strong>, subir aos morros ou entrar pelas ruas do bairro. O interesse está no conjunto e na vida cotidiana do setor.',
          'Como em todo o plano, há calçadas irregulares e trânsito; convém caminhar com atenção e verificar os acessos durante as obras.',
          'Como o bairro é percorrido a pé, convém fixar um ponto de início e outro de retorno e não depender de um único local ou serviço. A praça funciona bem como referência para não se perder no plano. Antes de entrar pelo bairro, convém identificar os pontos de referência —a praça, a estação, o cais— para se orientar. Com essas referências, é difícil se perder no plano, e o caminho entre eles se resolve a pé.'
        ]
      }
    ],
    faq: [
      {
        q: 'O que é o Barrio Puerto de Valparaíso?',
        a: 'O setor histórico do plano de Valparaíso que rodeia a Plaza Sotomayor, com ruas, comércio tradicional e patrimônio portuário, parte da área reconhecida como Patrimônio Mundial.'
      },
      {
        q: 'É possível percorrer o Barrio Puerto a pé?',
        a: 'Sim. É um setor pensado para caminhar, com a praça, o cais e os acessos aos morros como pontos principais. Leve em conta as calçadas irregulares e o trânsito.'
      }
    ],
    related: [
      { key: 'patrimonio-valparaiso', label: 'Patrimônio Mundial' },
      { key: 'muelle-prat', label: 'Muelle Prat' },
      { key: 'ruta-a-pie', label: 'Rota a pé' }
    ],
    heroPhoto: 0
  },

  'lugares-cercanos': {
    key: 'lugares-cercanos',
    kicker: 'A pé',
    h1: 'Lugares próximos à praça',
    title: 'O que ver perto da Plaza Sotomayor, Valparaíso',
    description:
      'O que ver perto da Plaza Sotomayor em Valparaíso: Muelle Prat, Paseo Yugoslavo, Ascensor El Peral e Barrio Puerto, encadeados em um percurso a pé.',
    lead: 'Ao redor da praça se encadeiam o cais, o bairro histórico, um elevador patrimonial e um mirante.',
    answer:
      'Perto da Plaza Sotomayor se encadeiam o Muelle Prat, o Barrio Puerto, o Ascensor El Peral e o Paseo Yugoslavo. Juntos formam um percurso natural a pé; de lá se pode continuar em direção aos morros Alegre e Concepción.',
    sections: [
      {
        h2: 'A sequência natural',
        paragraphs: [
          'O <strong>Muelle Prat</strong>, o <strong>Barrio Puerto</strong>, o <strong>Ascensor El Peral</strong> e o <strong>Paseo Yugoslavo</strong> se sucedem a pouca distância da praça. É uma das sequências mais confortáveis para entender Valparaíso em pouco tempo.',
          'Não é preciso “terminar” a praça: ela funciona melhor como nó entre o plano, o porto e os morros históricos.',
          'Colocados em ordem, esses pontos cobrem em poucas quadras o essencial da frente portuária e do plano histórico. A distância entre eles é curta, então o percurso se resolve caminhando. Essa concentração permite ver muito em pouco tempo e explica por que a praça é um bom ponto de partida. Com uma hora ou duas cobre-se boa parte da frente portuária.'
        ]
      },
      {
        h2: 'Outros pontos da cidade',
        paragraphs: [
          'Valparaíso tem outras praças e setores de interesse, como a <strong>Plaza de la Victoria</strong>, a <strong>Plaza Aníbal Pinto</strong> ou a <strong>Plaza O’Higgins</strong>. Cada uma corresponde a um lugar distinto dentro da cidade.',
          'Se você busca especificamente Sotomayor, este guia se concentra na praça e sua frente portuária; as demais praças são visitas complementares.',
          'Se o objetivo é conhecer Valparaíso como um todo, outras praças e setores da cidade complementam a visita. Mas convém não confundi-los com Sotomayor, que é um ponto distinto dentro da cidade. Se o interesse principal for a história portuária, a praça e seu entorno bastam por si sós. As demais praças da cidade respondem a outros setores e a outras épocas, por isso vale evitar misturá-las no mesmo percurso.'
        ]
      }
    ],
    faq: [
      {
        q: 'O que se pode visitar caminhando desde a Plaza Sotomayor?',
        a: 'O Muelle Prat, o Barrio Puerto, o Ascensor El Peral e o Paseo Yugoslavo formam uma sequência natural. De lá se continua em direção aos morros Alegre e Concepción.'
      },
      {
        q: 'Há outras praças por perto?',
        a: 'Valparaíso tem várias praças patrimoniais, como a Plaza de la Victoria, a Plaza Aníbal Pinto e a Plaza O’Higgins, mas ficam em setores distintos da cidade.'
      }
    ],
    related: [
      { key: 'muelle-prat', label: 'Muelle Prat' },
      { key: 'ascensor-el-peral', label: 'Ascensor El Peral' },
      { key: 'ruta-a-pie', label: 'Rota a pé' }
    ],
    heroPhoto: 3
  },

  // ── D · Roteiros e percursos ──────────────────────────────────────────────
  'ruta-a-pie': {
    key: 'ruta-a-pie',
    kicker: 'Roteiro',
    h1: 'Rota a pé pela praça e pelo porto',
    title: 'Rota a pé pela Plaza Sotomayor e pela frente portuária',
    description:
      'Uma rota a pé pela Plaza Sotomayor, Muelle Prat, Barrio Puerto e Ascensor El Peral, com a ordem recomendada e dicas práticas.',
    lead: 'Uma sequência simples para percorrer a praça e seu entorno sem perder tempo em deslocamentos.',
    answer:
      'Uma rota a pé razoável é: Plaza Sotomayor → Monumento aos Heróis de Iquique → Muelle Prat → Barrio Puerto → Ascensor El Peral → Paseo Yugoslavo. Duração indicativa: entre 2 e 3 horas, conforme as paradas.',
    sections: [
      {
        h2: 'O percurso, passo a passo',
        paragraphs: [
          'Comece na praça, contorne o <strong>Monumento aos Heróis de Iquique</strong> e observe a antiga Intendencia. Siga em direção ao <strong>Muelle Prat</strong> para ver a frente portuária e depois entre pelas ruas do <strong>Barrio Puerto</strong>.',
          'Se o elevador estiver operando, suba com o <strong>Ascensor El Peral</strong> até o <strong>Paseo Yugoslavo</strong> e termine com uma vista sobre a baía.',
          'A rota pode ser feita em qualquer ordem, mas partir da praça e terminar em um mirante deixa a subida para o final. Assim se evita descer e voltar a subir pelo mesmo caminho. O percurso pode ser encurtado ou ampliado conforme o tempo disponível, já que os pontos ficam próximos entre si. O importante é manter uma ordem que evite cruzar duas vezes a mesma zona.'
        ],
        list: [
          'Plaza Sotomayor e monumento central',
          'Antiga Intendencia (edifício da Armada)',
          'Muelle Prat e orla portuária',
          'Barrio Puerto',
          'Ascensor El Peral e Paseo Yugoslavo'
        ]
      },
      {
        h2: 'Dicas para a rota',
        paragraphs: [
          'Leve <strong>calçado confortável</strong>: o plano e os morros combinam calçadas irregulares e ladeiras. Verifique o funcionamento do elevador antes de contar com ele.',
          'Durante as obras anunciadas pode haver fechamentos pontuais ou mudanças nas passagens de pedestres. Verifique os avisos antes de sair e adapte a ordem se for preciso.',
          'Uma margem adicional de tempo é útil se o elevador estiver fechado ou se as obras obrigarem a desvios. Levar água e se proteger do sol ou do vento melhora um percurso que transcorre boa parte ao ar livre. Terminar em um ponto alto permite ver a baía de outra perspectiva antes de descer. Se não houver elevador em funcionamento, convém avaliar se vale a pena subir a pé.'
        ]
      }
    ],
    faq: [
      {
        q: 'Quanto dura a rota a pé pela praça e pelo porto?',
        a: 'Entre 2 e 3 horas de referência, incluindo a praça, o cais, o Barrio Puerto e, se o elevador estiver operando, o Paseo Yugoslavo.'
      },
      {
        q: 'A rota tem ladeiras?',
        a: 'A parte da praça, do cais e do plano é relativamente plana. Subir aos morros, com elevador ou a pé, acrescenta ladeiras e escadas.'
      }
    ],
    related: [
      { key: 'itinerario-1-hora', label: 'Roteiro 1 hora' },
      { key: 'itinerario-medio-dia', label: 'Roteiro meio dia' },
      { key: 'muelle-prat', label: 'Muelle Prat' }
    ],
    heroPhoto: 0,
    showMap: true
  },

  'itinerario-1-hora': {
    key: 'itinerario-1-hora',
    kicker: 'Roteiro',
    h1: 'Plaza Sotomayor em 1 hora',
    title: 'Plaza Sotomayor em uma hora: roteiro curto',
    description:
      'O que ver na Plaza Sotomayor em uma hora: o monumento, os edifícios patrimoniais e a frente portuária em um percurso breve e eficiente.',
    lead: 'Se você tem apenas uma hora, há uma forma eficiente de entender a praça e seu entorno imediato.',
    answer:
      'Em uma hora você pode percorrer a praça, o Monumento aos Heróis de Iquique, a antiga Intendencia e espiar o Muelle Prat. É um percurso curto centrado no eixo monumental e na frente portuária.',
    sections: [
      {
        h2: 'O que você alcança a ver',
        paragraphs: [
          'Com uma hora, o percurso se concentra no <strong>eixo monumental</strong>: a praça, o monumento e a fachada da antiga Intendencia. Depois, uma volta curta em direção ao <strong>Muelle Prat</strong> para ver a baía.',
          'Deixe os morros e os elevadores para outra ocasião: subir e descer consome tempo e energia.',
          'Com tempo limitado, convém fixar um ponto de início claro —por exemplo, o monumento— e avançar sem rodeios em direção ao cais. É melhor ver poucos pontos com calma do que tentar cobrir todo o setor. Com uma hora, convém priorizar o essencial e não tentar abranger o bairro inteiro. A praça e a frente portuária já oferecem uma ideia clara do caráter do lugar, e ver menos pontos com calma rende mais.'
        ]
      },
      {
        h2: 'Como aproveitar o tempo',
        paragraphs: [
          'Chegue a pé desde a <strong>Estación Puerto</strong> se puder: é a chegada mais direta. Evite horários de maior movimento se quiser fotos desimpedidas.',
          'Verifique antes as passagens de pedestres disponíveis, porque as obras podem encurtar ou desviar algum trecho.',
          'Viajar de transporte público até a Estación Puerto reduz o tempo gasto para chegar. Evitar os horários de maior movimento também ajuda a ganhar minutos no percurso. Se você dispuser de um pouco mais de tempo, uma volta curta pelo Barrio Puerto completa a visita sem se afastar. Já somar os morros exige uma margem bem maior.'
        ]
      }
    ],
    faq: [
      {
        q: 'O que se pode ver na Plaza Sotomayor em uma hora?',
        a: 'A praça, o Monumento aos Heróis de Iquique, a antiga Intendencia e uma volta curta pelo Muelle Prat.'
      },
      {
        q: 'Dá tempo de subir aos morros em uma hora?',
        a: 'Não é recomendável. Subir aos morros acrescenta tempo e ladeiras; em uma hora convém concentrar-se no plano e na frente portuária.'
      }
    ],
    related: [
      { key: 'cuanto-tiempo', label: 'Quanto tempo' },
      { key: 'itinerario-medio-dia', label: 'Roteiro meio dia' },
      { key: 'mejor-hora', label: 'Melhor horário' }
    ],
    heroPhoto: 1
  },

  'itinerario-medio-dia': {
    key: 'itinerario-medio-dia',
    kicker: 'Roteiro',
    h1: 'Meio dia na praça e no porto',
    title: 'Meio dia na Plaza Sotomayor e no Barrio Puerto',
    description:
      'Um roteiro de meio dia pela Plaza Sotomayor, Muelle Prat, Barrio Puerto e os mirantes do Paseo Yugoslavo, com paradas para descansar.',
    lead: 'Meio dia permite somar ao eixo monumental uma caminhada pelo bairro e uma subida aos mirantes.',
    answer:
      'Em meio dia você pode ver a praça e o monumento, caminhar pelo Muelle Prat e o Barrio Puerto, e subir ao Paseo Yugoslavo com o Ascensor El Peral se estiver operando. É um percurso confortável com tempo para parar.',
    sections: [
      {
        h2: 'Um plano de meio dia',
        paragraphs: [
          'Combine o <strong>eixo monumental</strong> da praça com a <strong>frente portuária</strong> e uma volta pelo Barrio Puerto. A subida aos mirantes acrescenta a vista sobre a baía e o contraste entre o plano e os morros.',
          'A ordem importa pouco; o prático é não cruzar a cidade duas vezes e deixar a subida para a parte final.',
          'O meio dia permite alternar o percurso urbano com uma pausa e com a subida aos mirantes. A chave está em não acumular pontos demais e deixar tempo para caminhar com calma. Esse equilíbrio entre percurso e descanso faz o meio dia resultar cômodo para a maioria dos visitantes. A chave está em adaptar o ritmo ao tempo real disponível, assim a visita rende sem cansar.'
        ],
        list: [
          'Praça, monumento e antiga Intendencia',
          'Muelle Prat',
          'Barrio Puerto e ruas do plano',
          'Ascensor El Peral e Paseo Yugoslavo',
          'Pausa para comer ou tomar algo no setor'
        ]
      },
      {
        h2: 'Pausas e ritmo',
        paragraphs: [
          'Reserve tempo para uma <strong>pausa</strong> no setor: há cafés e estabelecimentos no plano, embora convém verificar endereço, cardápio e horário de cada um.',
          'Se chover, priorize os trechos cobertos e os interiores do plano; os mirantes perdem atrativo com mau tempo.',
          'Se a subida aos morros não for possível, o meio dia pode se voltar para o plano, o bairro e a frente portuária, que já oferecem uma visão completa do setor. Se a visita coincidir com as obras anunciadas, convém conferir os passos disponíveis e ajustar o percurso. Um plano flexível evita que um fechamento pontual estrague o dia, por isso vale consultar as informações locais no mesmo dia.'
        ]
      }
    ],
    faq: [
      {
        q: 'O que se pode fazer em meio dia na Plaza Sotomayor?',
        a: 'Ver a praça e o monumento, percorrer o Muelle Prat e o Barrio Puerto, e subir ao Paseo Yugoslavo com o Ascensor El Peral se estiver operando.'
      },
      {
        q: 'Convém comer no setor?',
        a: 'Há cafés e estabelecimentos no plano e no Barrio Puerto, mas convém verificar endereço, cardápio e horário de cada um antes de contar com eles.'
      }
    ],
    related: [
      { key: 'itinerario-1-dia', label: 'Roteiro 1 dia' },
      { key: 'donde-comer', label: 'Onde comer' },
      { key: 'ruta-a-pie', label: 'Rota a pé' }
    ],
    heroPhoto: 3
  },

  'itinerario-1-dia': {
    key: 'itinerario-1-dia',
    kicker: 'Roteiro',
    h1: 'Um dia em Valparaíso a partir da praça',
    title: 'Um dia em Valparaíso a partir da Plaza Sotomayor',
    description:
      'Roteiro de um dia em Valparaíso com a Plaza Sotomayor como ponto de partida: porto, morros históricos, mirantes e patrimônio em uma jornada.',
    lead: 'Com um dia completo, a praça funciona como ponto de partida para o porto e os morros históricos.',
    answer:
      'Um dia em Valparaíso pode começar na Plaza Sotomayor, seguir pelo Muelle Prat e o Barrio Puerto, e dedicar a tarde aos morros Alegre e Concepción e seus mirantes. Com calçado confortável, o percurso cobre o essencial do plano e da área patrimonial.',
    sections: [
      {
        h2: 'Manhã: plano e porto',
        paragraphs: [
          'Comece na praça, com o <strong>Monumento aos Heróis de Iquique</strong> e a antiga Intendencia. Continue em direção ao <strong>Muelle Prat</strong> e percorra o Barrio Puerto, o núcleo histórico do plano.',
          'Se você viaja de trem, a <strong>Estación Puerto</strong> deixa o ponto de partida perto.',
          'Começar cedo deixa margem para o porto, o bairro e os morros sem pressa. Distribuir os pontos por zonas evita deslocamentos desnecessários ao longo do dia. Com um dia inteiro, é possível incluir alguma pausa para comer e ainda cobrir o plano e os morros. A proximidade entre os pontos permite avançar sem grandes deslocamentos.'
        ]
      },
      {
        h2: 'Tarde: morros e mirantes',
        paragraphs: [
          'Dedique a tarde aos <strong>morros Alegre e Concepción</strong>, dentro da área reconhecida como Patrimônio Mundial. Os elevadores patrimoniais e os mirantes oferecem a melhor vista sobre a baía.',
          'O percurso tem ladeiras: faça pausas e confirme antes se os elevadores estão em serviço.',
          'Terminar a jornada em um mirante permite ver a baía com a luz da tarde. Convém calcular a descida com luz natural, sobretudo por ruas e escadas. Se sobrar tempo, a borda portuária no fim da tarde oferece uma última vista da baía antes de terminar. Vale, porém, não deixar a descida dos morros para a noite.'
        ]
      }
    ],
    faq: [
      {
        q: 'Um dia basta para ver a Plaza Sotomayor e Valparaíso?',
        a: 'Um dia permite cobrir o essencial: a praça e o porto pela manhã e os morros históricos à tarde. O tempo disponível sempre condiciona quanto se aprofunda.'
      },
      {
        q: 'Como se organiza um dia em Valparaíso a partir da praça?',
        a: 'Manhã no plano e na frente portuária, tarde nos morros Alegre e Concepción com seus mirantes. Calçado confortável e pausas ajudam a manter o ritmo.'
      }
    ],
    related: [
      { key: 'itinerario-medio-dia', label: 'Roteiro meio dia' },
      { key: 'cerro-alegre', label: 'Cerro Alegre' },
      { key: 'fotografia', label: 'Fotografia' }
    ],
    heroPhoto: 0
  },

  'con-ninos': {
    key: 'con-ninos',
    kicker: 'Com crianças',
    h1: 'Visitar a praça com crianças',
    title: 'Plaza Sotomayor com crianças: o que levar em conta',
    description:
      'Plaza Sotomayor com crianças: um espaço aberto em frente ao porto, recomendações de segurança, duração do passeio e o que combinar por perto.',
    lead: 'A praça é um espaço aberto e acessível, útil para um passeio curto com crianças junto ao porto.',
    answer:
      'A praça é um espaço público aberto, sem entrada geral, o que a torna prática para um passeio curto com crianças. Convém vigiá-las perto do trânsito e da orla portuária, e ajustar a duração à resistência delas.',
    sections: [
      {
        h2: 'Por que funciona com crianças',
        paragraphs: [
          'Por ser um <strong>espaço público aberto</strong> e sem uma entrada geral, pode-se entrar e sair sem horários nem ingressos. O cais e a frente portuária costumam ser atrativos para os menores.',
          'A proximidade da <strong>Estación Puerto</strong> facilita chegar e voltar sem trajetos longos.',
          'O interesse das crianças costuma se concentrar no movimento do porto e no espaço aberto para caminhar. Explicar de forma simples o que o monumento comemora pode transformar a visita em uma experiência educativa. Escolher horários de menos trânsito facilita circular com crianças pelo plano. Também ajuda levar água e prever um lugar onde descansar no meio do passeio, com trajetos curtos e pausas frequentes.'
        ]
      },
      {
        h2: 'Segurança e ritmo',
        paragraphs: [
          'Há <strong>trânsito e cruzamentos</strong> no entorno, então convém manter as crianças por perto, segurando pela mão, sobretudo perto das pistas e da borda do cais.',
          'Os morros e os elevadores implicam <strong>ladeiras e escadas</strong>. Com crianças pequenas, pode ser melhor ficar no plano e no porto e reservar os morros para outra visita.',
          'Com crianças pequenas, convém limitar o percurso a trechos curtos e prever pausas. O plano e a frente portuária bastam para um passeio de pouco mais de uma hora. Se o passeio se estender, o cais costuma ser o ponto que mais prende a atenção das crianças. Vale lembrá-las de se manter longe da borda e das vias.'
        ]
      }
    ],
    faq: [
      {
        q: 'É um bom programa visitar a praça com crianças?',
        a: 'Sim. É um espaço aberto e gratuito, útil para um passeio curto junto ao porto. Convém vigiar as crianças perto do trânsito e da orla marítima.'
      },
      {
        q: 'Convém subir aos morros com crianças pequenas?',
        a: 'Pode ser exigente pelas ladeiras e escadas. Com crianças pequenas costuma ser mais confortável ficar no plano e na frente portuária.'
      }
    ],
    related: [
      { key: 'itinerario-1-hora', label: 'Roteiro 1 hora' },
      { key: 'cuanto-tiempo', label: 'Quanto tempo' },
      { key: 'muelle-prat', label: 'Muelle Prat' }
    ],
    heroPhoto: 3
  },

  'adultos-mayores': {
    key: 'adultos-mayores',
    kicker: 'Visitantes idosos',
    h1: 'Visitar a praça em um ritmo tranquilo',
    title: 'Plaza Sotomayor para visitantes idosos: ritmo e percurso',
    description:
      'Plaza Sotomayor para visitantes idosos: percurso em terreno plano, pausas, acessos e como evitar ladeiras desnecessárias em direção aos morros.',
    lead: 'O plano da praça permite um percurso tranquilo, com paradas, sem necessidade de subir aos morros.',
    answer:
      'A praça e seu entorno imediato podem ser percorridos em terreno majoritariamente plano, com a Estación Puerto perto. Pode-se evitar subir aos morros e limitar o passeio ao plano, ao monumento e à frente portuária.',
    sections: [
      {
        h2: 'Um percurso sem ladeiras',
        paragraphs: [
          'A praça, o monumento e a frente portuária se percorrem na <strong>parte plana do plano</strong> da cidade. A <strong>Estación Puerto</strong> fica perto, o que reduz os deslocamentos longos.',
          'É possível prescindir dos elevadores e dos morros e ainda assim entender o eixo monumental e a baía.',
          'Percorrer o plano em ritmo tranquilo permite parar no monumento e nas fachadas sem enfrentar ladeiras. A proximidade entre a praça, o cais e o bairro reduz os trajetos longos. O percurso pode ser completado com calma em menos de uma hora se ficar restrito ao eixo monumental e ao cais. Sentar para descansar nos trechos planos é simples, o que deixa a visita leve.'
        ]
      },
      {
        h2: 'Pausas e conforto',
        paragraphs: [
          'Convém <strong>dosar o percurso</strong> com pausas e escolher os horários de menos calor ou menos trânsito. Levar água e calçado confortável ajuda.',
          'As calçadas do plano são irregulares em trechos e pode haver obras; verifique as passagens de pedestres para escolher o itinerário mais confortável.',
          'Escolher horários de menos calor e de menor trânsito melhora o conforto. Consultar o estado dos acessos permite evitar os trechos em obra, que podem obrigar a desvios. Se a visita for em grupo, fixar um ponto de encontro na praça ajuda a não se dispersar. A sinalização do setor portuário facilita se orientar sem caminhar demais, e combinar um horário de retorno também evita atrasos.'
        ]
      }
    ],
    faq: [
      {
        q: 'Dá para conhecer a praça sem enfrentar ladeiras?',
        a: 'Sim. Para um ritmo tranquilo, basta ficar no terreno plano do centro: a praça, o monumento e a frente portuária se visitam sem usar elevadores nem subir aos morros.'
      },
      {
        q: 'Há pausas possíveis por perto?',
        a: 'No setor há cafés e estabelecimentos no plano, embora convém verificar seu horário e serviço antes de contar com eles.'
      }
    ],
    related: [
      { key: 'accesibilidad', label: 'Acessibilidade' },
      { key: 'cuanto-tiempo', label: 'Quanto tempo' },
      { key: 'con-ninos', label: 'Com crianças' }
    ],
    heroPhoto: 0
  },

  'dias-de-lluvia': {
    key: 'dias-de-lluvia',
    kicker: 'Clima',
    h1: 'O que fazer se chover',
    title: 'Plaza Sotomayor em um dia de chuva: alternativas',
    description:
      'O que fazer na Plaza Sotomayor se chover: percursos cobertos, precauções com o piso e como reorganizar a visita quando o tempo não ajuda.',
    lead: 'Com chuva, a praça perde parte de seu atrativo ao ar livre, mas o plano e o bairro oferecem alternativas próximas.',
    answer:
      'Se chover, convém priorizar os trechos cobertos e os interiores do plano, reduzir o tempo na frente portuária e adiar os mirantes. A praça continua visitável, mas o piso e as escadas podem escorregar.',
    sections: [
      {
        h2: 'Primeiro, a segurança',
        paragraphs: [
          'Com chuva, as <strong>calçadas irregulares</strong>, as escadas e as ladeiras em direção aos morros ficam escorregadias. É prudente redobrar a atenção e evitar zonas com desníveis.',
          'A frente portuária e os mirantes rendem menos com mau tempo; convém reduzi-los ou deixá-los para outro dia.',
          'Em um dia de chuva, a prioridade é reduzir o tempo a céu aberto e evitar superfícies escorregadias. A frente portuária e os mirantes rendem menos, então convém se concentrar no plano. Convém também evitar os mirantes dos morros, onde o piso molhado e as escadas aumentam o risco. Se a chuva for forte, pode ser melhor adiar a visita, e nesse caso o plano oferece alternativas mais seguras.'
        ]
      },
      {
        h2: 'Alternativas no plano',
        paragraphs: [
          'O <strong>plano</strong> e o <strong>Barrio Puerto</strong> permitem caminhar com mais cobertura do que os morros. Os interiores, cafés e estabelecimentos do setor oferecem abrigo entre trechos.',
          'Se o mau tempo se prolongar, pode ser melhor concentrar a visita na praça e seu entorno imediato e reservar os morros para um dia claro.',
          'Os interiores do plano —locais, galerias e comércios— oferecem abrigo entre um trecho e outro. Se o tempo melhorar, pode-se retomar o percurso pelo bairro e pelo cais. Se o tempo melhorar ao longo do dia, dá para retomar o percurso ao ar livre sem ter perdido o roteiro. As previsões locais ajudam a decidir se vale a pena esperar.'
        ]
      }
    ],
    faq: [
      {
        q: 'Vale a pena visitar a praça se chover?',
        a: 'Pode-se visitar, mas com menos conforto: o piso escorrega e os mirantes e a frente portuária perdem atrativo. Convém reduzir o percurso e priorizar os trechos cobertos.'
      },
      {
        q: 'O que se pode fazer se chover em Valparaíso?',
        a: 'Priorizar o plano e o Barrio Puerto, com interiores e estabelecimentos como abrigo, e deixar os morros e os mirantes para um dia claro.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Melhor horário' },
      { key: 'consejos-visita', label: 'Dicas de visita' },
      { key: 'itinerario-1-hora', label: 'Roteiro 1 hora' }
    ],
    heroPhoto: 2
  },

  // ── E · Comida e dicas práticas ───────────────────────────────────────────
  'donde-comer': {
    key: 'donde-comer',
    kicker: 'Comer',
    h1: 'Onde comer perto da praça',
    title: 'Onde comer perto da Plaza Sotomayor, Valparaíso',
    description:
      'Opções para comer perto da Plaza Sotomayor em Valparaíso: o entorno do Barrio Puerto e o plano, e como escolher um local verificando dados atuais.',
    lead: 'Ao redor da praça e do Barrio Puerto há oferta de comida, embora convém confirmar cada local antes de contar com ele.',
    answer:
      'Perto da Plaza Sotomayor, o Barrio Puerto e o plano concentram opções de comida. Não foi verificado um restaurante concreto para este guia: verifique endereço, cardápio e horário atuais de cada local.',
    sections: [
      {
        h2: 'Onde procurar',
        paragraphs: [
          'A oferta gastronômica se distribui entre o <strong>plano</strong> e o <strong>Barrio Puerto</strong>, em ruas próximas à praça e ao eixo portuário. Muitos locais atendem tanto residentes quanto visitantes.',
          'Em vez de fixar um nome concreto, é mais útil orientar-se pela zona e decidir no momento, verificando o estado do local.',
          'Em vez de depender de uma lista fixa, é mais prático identificar a zona e escolher na hora conforme o que estiver aberto. O bairro e o plano concentram a maior variedade de opções próximas. A proximidade entre o plano e o bairro permite comparar várias opções caminhando. Convém conferir o estado de cada local antes de se decidir, assim se evita caminhar até um lugar fechado.'
        ]
      },
      {
        h2: 'Como escolher sem surpresas',
        paragraphs: [
          'Os <strong>horários e cardápios mudam</strong> com frequência, e podem ser afetados pelas obras do setor. Antes de sentar, confirme que o local está aberto e o que oferece.',
          'Se você busca uma comida rápida e econômica, veja também as opções do plano e não apenas as da frente turística; costumam concentrar preços mais moderados.',
          'As obras do setor podem afetar temporariamente alguns locais, assim como as mudanças de estação. Confirmar antes de se deslocar evita chegar a um local fechado. Se você visitar nos horários de pico, pode haver mais espera nos locais do setor turístico. Os do plano costumam oferecer alternativas a poucos minutos a pé, o que vale considerar se a fila estiver longa.'
        ]
      }
    ],
    faq: [
      {
        q: 'Há restaurantes junto à Plaza Sotomayor?',
        a: 'O Barrio Puerto e o plano concentram oferta de comida. Não foi verificado um restaurante concreto para este guia, então convém verificar cada local no momento.'
      },
      {
        q: 'Os locais estão abertos todos os dias?',
        a: 'Não necessariamente. Os horários variam e as obras podem afetar a atividade do setor. Confirme antes de contar com um local.'
      }
    ],
    related: [
      { key: 'cafeterias', label: 'Cafeterias' },
      { key: 'comida-economica', label: 'Comida barata' },
      { key: 'itinerario-medio-dia', label: 'Roteiro meio dia' }
    ],
    heroPhoto: 0
  },

  cafeterias: {
    key: 'cafeterias',
    kicker: 'Comer',
    h1: 'Cafeterias e uma pausa',
    title: 'Cafeterias perto da Plaza Sotomayor: onde fazer uma pausa',
    description:
      'Cafeterias e pausas perto da Plaza Sotomayor em Valparaíso: o plano e o Barrio Puerto como zonas de descanso durante o percurso a pé.',
    lead: 'Uma pausa para o café encaixa bem entre a praça, o cais e a subida aos morros.',
    answer:
      'Perto da Plaza Sotomayor, o plano e o Barrio Puerto oferecem cafeterias e estabelecimentos para uma pausa. Não foi verificado um estabelecimento concreto: verifique endereço, horário e serviço antes de contar com ele.',
    sections: [
      {
        h2: 'Quando fazer a pausa',
        paragraphs: [
          'Uma pausa natural é depois de percorrer a praça e o <strong>Muelle Prat</strong>, antes de subir aos morros ou de continuar pelo bairro. Assim se descansa no plano, onde o terreno é plano.',
          'Se chover, uma cafeteria do plano serve de abrigo entre trechos do percurso.',
          'Uma pausa no meio da manhã ou no meio da tarde encaixa bem entre a praça e a subida aos morros. Escolher um local no plano permite descansar em terreno plano antes de enfrentar as ladeiras. Escolher o momento da pausa conforme o percurso evita interrompê-lo no meio de um trecho com ladeira. Uma parada no plano resulta mais cômoda do que nos morros, assim o descanso rende mais e o trajeto flui melhor.'
        ]
      },
      {
        h2: 'Onde procurar',
        paragraphs: [
          'A oferta se concentra no <strong>plano</strong> e no <strong>Barrio Puerto</strong>, perto do eixo da praça e do porto. Também há estabelecimentos ligados ao turismo no entorno dos morros.',
          'Convém verificar o estado de cada local no momento, já que horários e serviços podem mudar e as obras afetam o setor.',
          'A oferta de cafeterias pode variar com a temporada e com as obras. Convém conferir o horário do local escolhido antes de contar com ele como ponto de descanso. Se o objetivo for apenas descansar, qualquer local do plano serve, desde que esteja aberto na hora. Convém não depender de um único estabelecimento, e ter mais de uma opção em mente evita contratempos.'
        ]
      }
    ],
    faq: [
      {
        q: 'Há cafeterias perto da praça?',
        a: 'O plano e o Barrio Puerto concentram cafeterias e estabelecimentos. Não foi verificado um estabelecimento concreto, então convém verificar cada um ao chegar.'
      },
      {
        q: 'Onde convém fazer uma pausa durante o percurso?',
        a: 'No plano, depois da praça e do cais e antes de subir aos morros, aproveitando o terreno plano do setor.'
      }
    ],
    related: [
      { key: 'donde-comer', label: 'Onde comer' },
      { key: 'dias-de-lluvia', label: 'Dias de chuva' },
      { key: 'itinerario-medio-dia', label: 'Roteiro meio dia' }
    ],
    heroPhoto: 0
  },

  'comida-economica': {
    key: 'comida-economica',
    kicker: 'Comer',
    h1: 'Comer barato perto da praça',
    title: 'Comer barato perto da Plaza Sotomayor, Valparaíso',
    description:
      'Como comer barato perto da Plaza Sotomayor: a oferta do plano e do Barrio Puerto frente às zonas turísticas, e dicas para ajustar o orçamento.',
    lead: 'O plano e o Barrio Puerto costumam oferecer preços mais moderados do que as zonas mais turísticas.',
    answer:
      'Para comer barato perto da Plaza Sotomayor, convém olhar a oferta do plano e do Barrio Puerto, além das opções da frente turística. Não foi verificado um local concreto: verifique preços e horários no momento.',
    sections: [
      {
        h2: 'Onde costumam estar os preços moderados',
        paragraphs: [
          'Os locais frequentados por residentes, no <strong>plano</strong> e no <strong>Barrio Puerto</strong>, tendem a ter preços mais moderados do que os situados nas zonas mais turísticas do entorno.',
          'Comparar algumas ruas pode fazer a diferença; não é preciso se afastar muito da praça.',
          'Comparar opções em poucas quadras costuma bastar para encontrar preços mais moderados. Os locais fora da frente mais turística tendem a oferecer uma relação custo-benefício diferente. Afastar-se algumas quadras da zona mais visitada costuma bastar para encontrar opções diferentes. Comparar antes de sentar é a melhor forma de ajustar o gasto, assim a escolha fica mais tranquila e econômica.'
        ]
      },
      {
        h2: 'Dicas de orçamento',
        paragraphs: [
          'Verificar o <strong>cardápio e os preços</strong> antes de sentar evita surpresas. Os menus do dia e as opções simples costumam ser mais econômicos.',
          'Como no resto do setor, os horários e a disponibilidade podem variar e ser afetados pelas obras.',
          'Os menus do dia e os pratos simples costumam ser mais econômicos que os cardápios extensos. Confirmar o preço antes de pedir evita surpresas na hora de pagar. Nas horas de maior procura, os menus do dia podem se esgotar; chegar um pouco antes ajuda. Convém confirmar o preço final antes de pedir; isso vale tanto para o almoço quanto para um lanche rápido.'
        ]
      }
    ],
    faq: [
      {
        q: 'Onde se come mais barato perto da praça?',
        a: 'Em geral, os locais do plano e do Barrio Puerto frequentados por residentes tendem a ser mais econômicos do que os da frente mais turística. Convém comparar e verificar preços.'
      },
      {
        q: 'Há menus econômicos no setor?',
        a: 'É comum encontrar opções simples e menus do dia, mas não foi verificado um local concreto; confirme o cardápio e o preço antes de sentar.'
      }
    ],
    related: [
      { key: 'donde-comer', label: 'Onde comer' },
      { key: 'cafeterias', label: 'Cafeterias' },
      { key: 'consejos-visita', label: 'Dicas de visita' }
    ],
    heroPhoto: 0
  },

  fotografia: {
    key: 'fotografia',
    kicker: 'Fotografia',
    h1: 'Fotografar a praça',
    title: 'Fotografia na Plaza Sotomayor: luzes, enquadramentos e dicas',
    description:
      'Dicas de fotografia na Plaza Sotomayor e seu entorno: a luz da baía, os enquadramentos do monumento e o respeito pelas pessoas e pelos atos.',
    lead: 'A praça, o monumento e a baía oferecem enquadramentos distintos conforme a luz do dia.',
    answer:
      'Para fotografar a Plaza Sotomayor, busque a luz da manhã ou da tarde sobre a baía e combine o monumento com a fachada da antiga Intendencia. Evite interromper atos cívicos e respeite as pessoas que apareçam na imagem.',
    sections: [
      {
        h2: 'Luz e enquadramentos',
        paragraphs: [
          'A <strong>luz da manhã</strong> e a da <strong>última parte da tarde</strong> costumam dar melhores resultados sobre a baía. O monumento central e a antiga Intendencia oferecem um eixo claro para compor.',
          'Da frente portuária, em direção ao <strong>Muelle Prat</strong>, obtêm-se vistas amplas do conjunto e do porto.',
          'O monumento, a fachada da antiga Intendencia e a frente portuária formam um eixo fotográfico natural. Mudar de posição e de altura ajuda a variar os enquadramentos sem se afastar do centro da praça. Também funcionam bem os enquadramentos que incluem o monumento com o porto ao fundo. Vale mover os pés antes de confiar apenas no zoom; andar pela praça rende mais fotos do que ficar parado em um só ponto.'
        ]
      },
      {
        h2: 'Respeito e contexto',
        paragraphs: [
          'A praça é um <strong>espaço cívico</strong> com atividade cotidiana e, às vezes, cerimônias. Convém não interromper atos oficiais e pedir permissão quando houver pessoas identificáveis no enquadramento.',
          'Durante as obras, alguns trechos podem estar fechados ou com elementos de trabalho: respeite as sinalizações e não cruze zonas delimitadas.',
          'Se o interesse é fotografar o porto, a borda do Muelle Prat oferece vistas amplas da baía. Convém respeitar as zonas delimitadas por obras e não invadir espaços reservados. Se fotografar pessoas, pedir permissão é o correto, sobretudo em um espaço tão movimentado. Em cerimônias, o melhor é observar sem interferir, e evitar o flash e o excesso de gente à frente também ajuda.'
        ]
      }
    ],
    faq: [
      {
        q: 'Qual é a melhor hora para fotografar a praça?',
        a: 'A manhã e a última parte da tarde costumam oferecer melhor luz sobre a baía. Evite os horários de maior movimento se quiser vistas desimpedidas.'
      },
      {
        q: 'É possível fotografar livremente?',
        a: 'É um espaço público, mas convém respeitar a atividade cotidiana e não interromper cerimônias. Se aparecerem pessoas identificáveis, peça permissão.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Melhor horário' },
      { key: 'monumento-heroes-iquique', label: 'Monumento aos Heróis de Iquique' },
      { key: 'cerro-alegre', label: 'Cerro Alegre' }
    ],
    heroPhoto: 1
  },

  'consejos-visita': {
    key: 'consejos-visita',
    kicker: 'Dicas',
    h1: 'Dicas práticas para a visita',
    title: 'Dicas para visitar a Plaza Sotomayor, Valparaíso',
    description:
      'Dicas práticas para visitar a Plaza Sotomayor em Valparaíso: calçado, tempo, obras, segurança e como combinar a praça com o porto e os morros.',
    lead: 'Algumas dicas ajudam a aproveitar melhor a visita à praça e seu entorno.',
    answer:
      'Para visitar a Plaza Sotomayor, leve calçado confortável, verifique os acessos por causa das obras, reserve entre 45 e 90 minutos só para a praça e combine o passeio com o cais e, se puder, os morros. Confirme sempre os dados não verificados antes de contar com eles.',
    sections: [
      {
        h2: 'Antes de sair',
        paragraphs: [
          'Verifique o <strong>estado das obras</strong> e os acessos de pedestres: a prefeitura anunciou uma primeira etapa de renovação desde 1º de novembro de 2026, prevista para 150 dias.',
          'Leve <strong>calçado confortável</strong> e roupa adequada ao clima. O piso do plano é irregular e, rumo aos morros, não faltam ladeiras.',
          'Conferir a previsão do tempo e o estado das obras antes de sair permite escolher o melhor momento. Levar água e proteção solar ou corta-vento, conforme a estação, melhora a experiência. Adaptar o calçado e a roupa à estação evita desconfortos em um percurso com trechos ao ar livre. Um plano flexível ajuda se o tempo mudar ao longo do dia.'
        ]
      },
      {
        h2: 'Durante a visita',
        paragraphs: [
          'Calcule entre <strong>45 e 90 minutos</strong> para a praça e a frente portuária, e amplie para 2–3 horas se somar o Muelle Prat e os morros. Respeite as cerimônias e as zonas delimitadas por obras.',
          'Preste atenção ao trânsito do entorno e aos cruzamentos, e guarde seus pertences como em qualquer zona movimentada.',
          'Percorrer o setor sem pressa costuma ser mais gratificante do que tentar ver tudo. Reservar tempo para o cais e, se quiser, para os morros, completa a visita. Se a visita ficar curta, pode ser completada em outro dia, já que os pontos ficam próximos. O importante é aproveitar o setor sem se esgotar, reservando pausas ao longo do trajeto.'
        ]
      }
    ],
    faq: [
      {
        q: 'O que convém levar para visitar a praça?',
        a: 'Calçado confortável, água e roupa conforme o clima. Vale lembrar que o piso do plano é irregular e que subir aos morros exige encarar ladeiras.'
      },
      {
        q: 'É preciso verificar algo antes de ir?',
        a: 'Sim. Convém verificar o estado das obras e os acessos de pedestres, já que podem alterar o percurso habitual.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Melhor horário' },
      { key: 'cuanto-tiempo', label: 'Quanto tempo' },
      { key: 'accesibilidad', label: 'Acessibilidade' }
    ],
    heroPhoto: 0,
    showVisitNotice: true
  },

  // ── F · Antes de decidir ──────────────────────────────────────────────────
  'vale-la-pena': {
    key: 'vale-la-pena',
    kicker: 'Antes de decidir',
    h1: 'Vale a pena visitar a Plaza Sotomayor?',
    title: 'Vale a pena visitar a Plaza Sotomayor? Opinião e contexto',
    description:
      'Vale a pena visitar a Plaza Sotomayor em Valparaíso? O que a praça oferece, para quem se encaixa melhor e o que esperar da visita.',
    lead: 'A praça é gratuita, central e muito ligada à identidade de Valparaíso. Para muitos viajantes, sim, vale a pena.',
    answer:
      'Sim, para a maioria dos visitantes vale a pena: é um espaço público gratuito, central e representativo de Valparaíso, com o monumento, os edifícios patrimoniais e a frente portuária a poucos passos. Seu interesse é mais histórico e paisagístico do que de entretenimento.',
    sections: [
      {
        h2: 'Para quem se encaixa melhor',
        paragraphs: [
          'A praça se encaixa bem com quem se interessa pela <strong>história naval</strong>, pelo <strong>patrimônio</strong> e pela <strong>paisagem portuária</strong>, e com quem usa a cidade como base para caminhar. Também funciona como ponto de partida para os morros.',
          'Quem busca um parque de diversões ou um grande recinto fechado encontrará aqui algo diferente: uma praça cívica com memória e vida cotidiana.',
          'Quem chega esperando um grande parque de diversões pode ter outra impressão; quem valoriza o patrimônio e a memória histórica encontrará um lugar com sentido. Ajustar as expectativas faz parte de aproveitá-la. O valor da praça está em seu papel na história e na vida da cidade, mais do que em grandes instalações. Quem entende isso costuma sair satisfeito, pois a visita ganha sentido quando olha para o significado do lugar.'
        ]
      },
      {
        h2: 'O que esperar',
        paragraphs: [
          'Espere um <strong>espaço aberto</strong>, sem entrada geral, que se percorre em pouco tempo e que ganha se combinado com o cais, o bairro e os mirantes.',
          'O atrativo depende em parte do contexto: entender o que o monumento comemora e o que a praça representa melhora muito a experiência.',
          'O melhor rendimento vem ao combinar a praça com o cais, o bairro e os morros. Vistos em conjunto, esses elementos explicam por que o lugar é um dos símbolos de Valparaíso. Uma visita breve pode bastar para se ter uma ideia, e dá para voltar mais tarde para aprofundar. A praça também funciona bem como primeira parada de um percurso maior.'
        ]
      }
    ],
    faq: [
      {
        q: 'Vale a pena visitar a Plaza Sotomayor?',
        a: 'Para a maioria dos visitantes, sim: é gratuita, central e representativa de Valparaíso. Seu interesse é histórico, patrimonial e paisagístico, não de entretenimento.'
      },
      {
        q: 'Para que tipo de viajante é mais interessante?',
        a: 'Para quem aprecia a história naval, o patrimônio e a paisagem portuária, e para quem quer um ponto de partida confortável para percorrer a cidade a pé.'
      }
    ],
    related: [
      { key: 'mejor-hora', label: 'Melhor horário' },
      { key: 'cuanto-tiempo', label: 'Quanto tempo' },
      { key: 'horarios-y-entrada', label: 'Horários e entrada' }
    ],
    heroPhoto: 0
  },

  'mejor-hora': {
    key: 'mejor-hora',
    kicker: 'Antes de decidir',
    h1: 'Qual é o melhor horário para ir',
    title: 'Melhor horário para visitar a Plaza Sotomayor, Valparaíso',
    description:
      'Qual é o melhor horário para visitar a Plaza Sotomayor: luz da manhã e da tarde, fluxo de gente e como influenciam o clima e as obras.',
    lead: 'A manhã e a última parte da tarde costumam oferecer a melhor combinação de luz e ambiente.',
    answer:
      'A manhã permite percorrer com calma e a última parte da tarde oferece boa luz sobre a baía. Convém verificar o tempo e os acessos por causa das obras antes de sair, porque ambos influenciam a experiência.',
    sections: [
      {
        h2: 'Manhã ou tarde',
        paragraphs: [
          'Pela <strong>manhã</strong> costuma haver menos aglomeração e mais margem para percorrer a praça e o cais com tranquilidade. A <strong>última parte da tarde</strong> traz uma luz quente sobre a baía, atrativa para fotografia.',
          'O horário do meio-dia e os momentos de maior fluxo concentram mais gente no setor.',
          'A luz e o fluxo de gente mudam ao longo do dia, então não há uma única hora ideal. Escolher conforme o que se busca —tranquilidade, luz para fotos ou ambiente— é a melhor orientação. Se o objetivo for fotografar, convém conferir a posição do sol e a previsão do tempo. Para evitar multidões, as primeiras horas costumam ser as mais tranquilas, e a luz do fim da tarde também favorece os enquadramentos.'
        ]
      },
      {
        h2: 'Clima e obras',
        paragraphs: [
          'O <strong>clima</strong> condiciona a visita: com chuva ou vento, o passeio ao ar livre rende bem menos, sobretudo no cais e nos mirantes. Verifique a previsão antes de definir o horário.',
          'As <strong>obras</strong> anunciadas podem limitar trechos da praça. Verifique os acessos de pedestres do dia para evitar desvios inesperados.',
          'As estações também influenciam: os dias claros favorecem os mirantes, e os dias ventosos ou chuvosos aconselham se concentrar no plano. Conferir a previsão do tempo no mesmo dia é recomendável. No verão e nos períodos de férias, o setor pode ficar mais concorrido em qualquer horário. Escolher dias úteis, quando possível, reduz o fluxo de gente, e chegar cedo também ajuda a evitar os momentos de maior movimento.'
        ]
      }
    ],
    faq: [
      {
        q: 'Qual é o melhor horário para visitar a praça?',
        a: 'A manhã, para percorrer com calma, e a última parte da tarde, pela luz sobre a baía. O meio-dia e os horários de pico concentram mais gente.'
      },
      {
        q: 'O clima influencia a visita?',
        a: 'Sim. Chuva e vento tiram o brilho da frente portuária e dos mirantes. Convém verificar a previsão antes de definir o horário.'
      }
    ],
    related: [
      { key: 'fotografia', label: 'Fotografia' },
      { key: 'dias-de-lluvia', label: 'Dias de chuva' },
      { key: 'vale-la-pena', label: 'Vale a pena?' }
    ],
    heroPhoto: 0
  },

  'cuanto-tiempo': {
    key: 'cuanto-tiempo',
    kicker: 'Antes de decidir',
    h1: 'Quanto tempo dedicar',
    title: 'Quanto tempo dedicar à Plaza Sotomayor',
    description:
      'Quanto tempo dedicar à Plaza Sotomayor: entre 45 e 90 minutos para a praça e a frente portuária, ou 2–3 horas somando o Muelle Prat e os morros.',
    lead: 'A praça sozinha se percorre em menos de uma hora; o entorno convida a ficar mais.',
    answer:
      'Para a praça, o monumento e a frente portuária, calcule entre 45 e 90 minutos. Se somar o Muelle Prat, o Ascensor El Peral e os passeios dos morros, reserve entre 2 e 3 horas.',
    sections: [
      {
        h2: 'Conforme o que você quer fazer',
        paragraphs: [
          'Uma visita centrada na <strong>praça e na frente portuária</strong> se resolve em 45–90 minutos. É o tempo suficiente para o monumento, os edifícios patrimoniais e uma volta pelo cais.',
          'Se você acrescenta <strong>Muelle Prat, o Ascensor El Peral e os morros</strong>, o conjunto pede entre 2 e 3 horas. Uma jornada completa permite somar os mirantes e a área patrimonial.',
          'A duração depende sobretudo de quanto se caminha além do eixo monumental. Somar o cais e os morros multiplica o tempo, enquanto uma parada breve na praça quase não o prolonga. Se você quiser ver tudo com calma, convém reservar o dia inteiro. Para uma primeira aproximação, uma hora ou duas bastam, o que permite decidir depois se vale a pena voltar.'
        ]
      },
      {
        h2: 'O que alonga ou encurta a visita',
        paragraphs: [
          'O <strong>fluxo de gente</strong>, as pausas e o clima modificam os tempos. Com chuva ou vento, o percurso tende a encurtar.',
          'As obras podem obrigar a desvios ou voltas, então convém deixar uma margem adicional.',
          'Deixar uma margem de tempo evita que as obras ou o fluxo de gente alterem os planos. Se o objetivo é continuar em direção aos morros, convém reservar tempo adicional para a subida e a descida. Somar os morros acrescenta pelo menos uma hora ao percurso, dependendo do meio de subida. Convém decidir de antemão o que entra e o que fica para outra visita.'
        ]
      }
    ],
    faq: [
      {
        q: 'Quanto tempo se precisa para a Plaza Sotomayor?',
        a: 'Conte com cerca de uma hora a uma hora e meia para a praça e a frente portuária; se acrescentar o Muelle Prat e os morros, o total chega a 2 ou 3 horas.'
      },
      {
        q: 'É possível ver a praça em menos de uma hora?',
        a: 'Sim. Concentrando-se no monumento, nos edifícios patrimoniais e em uma volta curta pelo cais, menos de uma hora é suficiente.'
      }
    ],
    related: [
      { key: 'itinerario-1-hora', label: 'Roteiro 1 hora' },
      { key: 'itinerario-medio-dia', label: 'Roteiro meio dia' },
      { key: 'vale-la-pena', label: 'Vale a pena?' }
    ],
    heroPhoto: 1
  },

  'preguntas-frecuentes': {
    key: 'preguntas-frecuentes',
    kicker: 'Antes de decidir',
    h1: 'Perguntas frequentes',
    title: 'Plaza Sotomayor: perguntas frequentes antes da sua visita',
    description:
      'Perguntas frequentes sobre a Plaza Sotomayor em Valparaíso: entrada, horários, tempo de visita, como chegar e o que ver perto, com respostas claras.',
    lead: 'Respostas rápidas às dúvidas mais comuns antes de visitar a praça.',
    answer:
      'A praça é um espaço público gratuito em frente ao Muelle Prat, no plano de Valparaíso. Percorre-se em 45–90 minutos, chega-se facilmente desde a Estación Puerto e o acesso pode ser limitado por obras, atos ou recintos internos com condições próprias.',
    sections: [
      {
        h2: 'O essencial antes de ir',
        paragraphs: [
          'A praça fica no <strong>plano do Barrio Puerto</strong>, em frente ao Muelle Prat, e seu exterior não exige entrada. Os tours, a cripta, os museus e os passeios de barco têm condições separadas.',
          'O <strong>acesso</strong> pode ser restringido por obras, atos cívicos ou cerimônias. O “24 horas” do Google Maps é um dado de terceiros e não assegura a entrada nessas situações.',
          'As dúvidas mais comuns dizem respeito à entrada, à duração, a como chegar e ao que ver por perto. Ter respostas claras ajuda a decidir quanto tempo dedicar e como combinar a praça com o resto do setor. Confirmar as informações atualizadas é especialmente útil quando a visita depende das obras ou de um recinto específico. Os dados podem mudar com o tempo, por isso vale checar os canais oficiais pouco antes de sair.'
        ]
      },
      {
        h2: 'Como organizar a visita',
        paragraphs: [
          'Com <strong>45 a 90 minutos</strong> você cobre a praça e a frente portuária; com 2 a 3 horas soma o Muelle Prat e os morros. Chegando de trem, a <strong>Estación Puerto</strong> fica praticamente ao lado da praça.',
          'Perto dali se conectam, a poucos passos, o Muelle Prat, o Barrio Puerto, o Ascensor El Peral e o Paseo Yugoslavo. Já as outras praças de Valparaíso ficam em setores diferentes da cidade.',
          'A praça funciona melhor como parte de um percurso maior pelo plano e pelos morros. Organizar a visita por zonas e conferir os dados não verificados antes de contar com eles evita contratempos. Com a praça como referência, organizar o restante do dia fica simples. Se surgirem dúvidas durante a visita, a informação local do setor ajuda a resolvê-las, e vale manter certa flexibilidade para acomodar imprevistos sem comprometer o roteiro.'
        ]
      }
    ],
    faq: [
      {
        q: 'A entrada da Plaza Sotomayor é gratuita?',
        a: 'Não há bilhete para circular pelo exterior da praça, que é um espaço público. Já os tours, a cripta, os museus e os passeios de barco seguem regras próprias.'
      },
      {
        q: 'Quanto tempo convém reservar?',
        a: 'Para a praça e a frente portuária, algo entre 45 e 90 minutos; com Muelle Prat, Ascensor El Peral e morros, reserve de 2 a 3 horas.'
      },
      {
        q: 'Como se chega à Plaza Sotomayor?',
        a: 'Dá para desembarcar na Estación Puerto, colada à praça, pelo trem de subúrbio Valparaíso–Limache; ônibus urbanos e trólebus também cobrem o plano.'
      },
      {
        q: 'O que se pode ver perto da praça?',
        a: 'A poucos passos estão o Muelle Prat, o Barrio Puerto, o Ascensor El Peral e o Paseo Yugoslavo, que se visitam a pé e levam até os morros Alegre e Concepción.'
      }
    ],
    related: [
      { key: 'como-llegar', label: 'Como chegar' },
      { key: 'horarios-y-entrada', label: 'Horários e entrada' },
      { key: 'cuanto-tiempo', label: 'Quanto tempo' }
    ],
    heroPhoto: 0
  }
};
