// Conteúdo em português (pt-BR) para a página inicial da Plaza Sotomayor.
// Espelha a estrutura de src/data/place.en.ts; nomes próprios permanecem como
// no original em espanhol e o texto descritivo está traduzido.

export type NearbyPlacePt = {
  name: string;
  type: string;
  detail: string;
};

export const nearbyPt: NearbyPlacePt[] = [
  {
    name: 'Muelle Prat',
    type: 'Orla portuária',
    detail: 'Orla portuária em frente à praça; confirme os acessos por causa das obras e informe-se à parte sobre qualquer passeio de barco.'
  },
  {
    name: 'Ascensor El Peral',
    type: 'Elevador patrimonial',
    detail: 'Liga o plano ao Paseo Yugoslavo; confirme o funcionamento atual antes de depender deste elevador.'
  },
  {
    name: 'Paseo Yugoslavo',
    type: 'Mirante urbano',
    detail: 'Um terraço patrimonial acima do plano da cidade, com vistas para o porto e acesso ao Museu Baburizza.'
  },
  {
    name: 'Barrio Puerto',
    type: 'Bairro histórico',
    detail: 'Ruas, comércio tradicional e patrimônio portuário para continuar caminhando a partir da praça.'
  }
];

export const faqPt = [
  {
    question: 'A entrada da Plaza Sotomayor é gratuita?',
    answer:
      'A praça é um espaço público; não foi encontrada uma entrada geral para percorrer seu exterior. Os preços de passeios anunciados não são ingressos da praça. A cripta, os museus e os passeios de barco têm condições próprias; confira também as restrições por obras.'
  },
  {
    question: 'Quanto tempo convém reservar?',
    answer:
      'Para ver a praça, o monumento e caminhar até a orla portuária, calcule entre 45 e 90 minutos. Se você continuar até o Muelle Prat, o Ascensor El Peral e os passeios dos morros, reserve de 2 a 3 horas.'
  },
  {
    question: 'Qual é a forma mais fácil de chegar em transporte público?',
    answer:
      'A Estación Puerto fica ao lado da praça. Ônibus urbanos e trólebus também circulam pelo plano de Valparaíso. Do terminal de ônibus, o trajeto de táxi ou carro costuma levar cerca de 10 a 15 minutos, conforme o trânsito.'
  },
  {
    question: 'Há estacionamento por perto?',
    answer:
      'Não foi verificado um estacionamento específico, nem tarifas ou vagas. Consulte diretamente e verifique as restrições por obras antes de dirigir até o setor.'
  },
  {
    question: 'O que mais dá para visitar a pé a partir da praça?',
    answer:
      'Muelle Prat, o Barrio Puerto, o Ascensor El Peral e o Paseo Yugoslavo formam uma sequência muito natural. A partir dali, você pode seguir rumo aos morros históricos Alegre e Concepción.'
  },
  {
    question: 'O que é o Monumento a los Héroes de Iquique e qual é a sua história?',
    answer:
      'É o marco central da Plaza Sotomayor, inaugurado em 1886 para homenagear os marinheiros caídos nos combates navais de Iquique e Punta Gruesa, durante a Guerra do Pacífico. Sob o monumento há uma cripta comemorativa, e o conjunto é usado em cerimônias cívicas e navais de Valparaíso.'
  },
  {
    question: 'Existem outras praças ou praças próximas em Valparaíso?',
    answer:
      'Valparaíso tem várias praças patrimoniais. Além da Plaza Sotomayor, no plano do Barrio Puerto, destacam-se a Plaza de la Victoria, a Plaza Aníbal Pinto e a Plaza O’Higgins, em outros setores da cidade. Cada uma é um lugar distinto; este guia se concentra na Sotomayor e na sua orla portuária.'
  },
  {
    question: 'Onde fica a Calle Sotomayor e o que há por perto?',
    answer:
      'A Calle Sotomayor margeia o lado do morro da Plaza Sotomayor, em frente à antiga Intendencia (hoje sede da Armada de Chile). Nos arredores há cafés, comércios do Barrio Puerto e o acesso aos elevadores que sobem para os morros históricos.'
  }
];
