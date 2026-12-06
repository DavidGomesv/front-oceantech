// Páginas por tema de busca. O conteúdo parte do que a empresa já publica no site (serviços, normas, base em Aracaju);
// as explicações técnicas são gerais e não afirmam clientes, obras, prazos ou certificados que o site não traz.

export type Hub = {
  slug: string;
  titulo: string; // title da página
  h1: string;
  descricao: string; // meta description (até ~160 caracteres)
  resposta: string; // parágrafo de abertura, escrito para ser citado como resposta direta
  servicos: string[]; // slugs de lib/content.ts
  blocos: { titulo: string; paragrafos: string[] }[];
  faq: { pergunta: string; resposta: string }[];
};

export const hubs: Hub[] = [
  {
    slug: 'manutencao-naval-sergipe',
    titulo: 'Manutenção naval em Sergipe e Aracaju',
    h1: 'Manutenção naval em Sergipe',
    descricao:
      'Manutenção de sistemas elétricos, mecânicos, de refrigeração e estruturais em embarcações, com base em Aracaju (SE). Equipe certificada NR-10, NR-33 e NR-35.',
    resposta:
      'A OCEANTECH Service & Engineering é uma empresa de engenharia com base em Aracaju (SE) que faz manutenção em embarcações: sistemas elétricos e eletrônicos, mecânica e sistemas hidráulicos, refrigeração, soldagem e caldeiraria, e carpintaria naval. Atendemos manutenções programadas e chamados emergenciais.',
    servicos: [
      'eletrica-naval-offshore',
      'eletronica-automacao',
      'mecanica-industrial',
      'refrigeracao',
      'soldagem',
      'caldeiraria-estruturas',
      'carpintaria-naval',
      'reforma-geradores-motores',
      'manutencao-preditiva',
    ],
    blocos: [
      {
        titulo: 'Preventiva, corretiva e preditiva',
        paragrafos: [
          'A manutenção preventiva acontece em intervalos planejados, antes de a falha aparecer. A corretiva repara o que já parou ou degradou. A preditiva acompanha a condição real do equipamento, com análise de vibração, termografia, ultrassom e endoscopia, e indica a hora certa de intervir.',
          'Em embarcação, a combinação das três reduz paradas fora de hora: o que é crítico é inspecionado de forma planejada, e o que falha é reparado rápido, com a equipe que já conhece o sistema.',
        ],
      },
      {
        titulo: 'Atendimento programado e emergencial',
        paragrafos: [
          'Fazemos paradas programadas de manutenção e também atendimentos emergenciais. A mobilização é ajustada à necessidade de cada embarcação, e o planejamento do serviço é combinado antes de começar.',
        ],
      },
      {
        titulo: 'Segurança no trabalho a bordo',
        paragrafos: [
          'A equipe é certificada e trabalha em conformidade com NR-10 (segurança em instalações elétricas), NR-33 (espaços confinados, como tanques) e NR-35 (trabalho em altura), além de NORMAM e normas PETROBRAS.',
        ],
      },
    ],
    faq: [
      {
        pergunta: 'A OCEANTECH faz manutenção de embarcações em Sergipe?',
        resposta:
          'Sim. A base da empresa é em Aracaju (SE) e atuamos em manutenção elétrica, eletrônica, mecânica, de refrigeração, soldagem, caldeiraria e carpintaria naval em embarcações.',
      },
      {
        pergunta: 'Qual a diferença entre manutenção preventiva, corretiva e preditiva?',
        resposta:
          'Preventiva é planejada por intervalo, corretiva repara após a falha e preditiva usa medições (vibração, termografia, ultrassom) para decidir quando intervir.',
      },
      {
        pergunta: 'Quando vale fazer uma inspeção elétrica em uma embarcação?',
        resposta:
          'Quando houver disjuntores desarmando, cabos ou painéis aquecidos, falhas intermitentes em equipamentos, após modificações no sistema ou como rotina periódica. Em caso de dúvida, descreva o sintoma pelo WhatsApp e a equipe orienta.',
      },
      {
        pergunta: 'Vocês atendem emergências?',
        resposta: 'Sim. Atendemos manutenções programadas e atendimentos emergenciais.',
      },
    ],
  },
  {
    slug: 'engenharia-naval-sergipe',
    titulo: 'Engenharia naval em Sergipe e Aracaju',
    h1: 'Engenharia naval em Sergipe',
    descricao:
      'Consultoria naval em Aracaju (SE): laudos, pareceres técnicos e acompanhamento de vistorias junto a sociedades classificadoras. Conformidade NORMAM e NRs.',
    resposta:
      'A OCEANTECH Service & Engineering, com base em Aracaju (SE), presta assessoria técnica em projetos navais e offshore: elaboração de laudos e pareceres técnicos e acompanhamento de vistorias junto a sociedades classificadoras, além de manutenção e reparo dos sistemas da embarcação.',
    servicos: ['consultoria-naval', 'eletrica-naval-offshore', 'eletronica-automacao', 'manutencao-preditiva', 'caldeiraria-estruturas'],
    blocos: [
      {
        titulo: 'Laudos e pareceres técnicos',
        paragrafos: [
          'Um laudo técnico registra a condição de um sistema ou estrutura com base em inspeção e medições. O parecer técnico dá a opinião fundamentada de engenharia sobre uma decisão, como reparar, substituir ou manter. Ambos servem de base para planejar manutenção, orçar serviços e atender exigências de vistoria.',
        ],
      },
      {
        titulo: 'Vistorias e sociedades classificadoras',
        paragrafos: [
          'Sociedades classificadoras fazem vistorias para verificar se a embarcação atende às regras de classe. Acompanhamos esse processo do lado técnico: levantamento prévio, apoio durante a vistoria e correção do que for apontado.',
        ],
      },
      {
        titulo: 'Conformidade com a norma',
        paragrafos: [
          'Trabalhamos em conformidade com NORMAM (normas da Autoridade Marítima), NR-10, NR-33, NR-35 e normas PETROBRAS. O projeto e a execução seguem procedimentos alinhados a essas exigências.',
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Que serviços de engenharia naval a OCEANTECH oferece?',
        resposta:
          'Assessoria técnica em projetos navais e offshore, laudos, pareceres técnicos e acompanhamento de vistorias junto a sociedades classificadoras.',
      },
      {
        pergunta: 'O que é um laudo técnico naval?',
        resposta:
          'É o registro formal da condição de um sistema ou estrutura da embarcação, baseado em inspeção e medições, usado para decidir manutenção e atender vistorias.',
      },
      {
        pergunta: 'Onde a OCEANTECH está localizada?',
        resposta: 'A base é em Aracaju, Sergipe.',
      },
    ],
  },
  {
    slug: 'servicos-offshore-sergipe',
    titulo: 'Serviços offshore em Sergipe e Aracaju',
    h1: 'Serviços offshore em Sergipe',
    descricao:
      'Elétrica, automação, soldagem, redes e limpeza de tanques para plataformas e embarcações offshore. Base em Aracaju (SE), conformidade NR e normas PETROBRAS.',
    resposta:
      'A OCEANTECH Service & Engineering, com base em Aracaju (SE), presta serviços técnicos para o setor offshore: elétrica, eletrônica e automação, fibra óptica e redes, mecânica, soldagem (incluindo subaquática), caldeiraria e limpeza de tanques, com equipe certificada e conformidade com NR-10, NR-33, NR-35, NORMAM e normas PETROBRAS.',
    servicos: [
      'eletrica-naval-offshore',
      'eletronica-automacao',
      'fibra-optica-redes',
      'mecanica-industrial',
      'soldagem',
      'caldeiraria-estruturas',
      'limpeza-de-tanques-nr33',
      'manutencao-preditiva',
    ],
    blocos: [
      {
        titulo: 'Para operadoras de óleo, gás e energia',
        paragrafos: [
          'Desenvolvemos soluções integradas para operadoras de óleo, gás e energia. Uma equipe com várias especialidades reduz o número de fornecedores e simplifica a gestão da parada ou do projeto.',
        ],
      },
      {
        titulo: 'Ambiente offshore exige procedimento',
        paragrafos: [
          'Trabalho em altura, espaços confinados e instalações elétricas são rotina em plataformas e embarcações de apoio. Por isso a equipe é certificada nas normas aplicáveis e segue procedimentos de segurança em cada serviço, como a NR-33 na limpeza e desgaseificação de tanques.',
        ],
      },
      {
        titulo: 'Planejamento e prazo',
        paragrafos: [
          'Uma parada não programada custa caro. O trabalho é planejado antes de começar, e a execução segue o cronograma combinado, com suporte técnico para dúvidas durante o serviço.',
        ],
      },
    ],
    faq: [
      {
        pergunta: 'A OCEANTECH presta serviços para o setor offshore?',
        resposta:
          'Sim. Atuamos em elétrica, automação, redes, soldagem, caldeiraria e limpeza de tanques para plataformas e embarcações, em conformidade com NR-10, NR-33, NR-35, NORMAM e normas PETROBRAS.',
      },
      {
        pergunta: 'Vocês fazem soldagem subaquática?',
        resposta:
          'Sim. A soldagem especializada inclui os processos TIG, MIG, eletrodo revestido e soldagem subaquática, com soldadores qualificados conforme normas internacionais e ASME.',
      },
      {
        pergunta: 'Como contratar um serviço offshore?',
        resposta:
          'Descreva a necessidade pelo WhatsApp, pelo telefone ou pelo e-mail do site. A equipe responde com um caminho técnico e o orçamento.',
      },
    ],
  },
  {
    slug: 'manutencao-industrial-sergipe',
    titulo: 'Manutenção industrial em Sergipe e Aracaju',
    h1: 'Manutenção industrial em Sergipe',
    descricao:
      'Mecânica, elétrica, automação, usinagem, soldagem e manutenção preditiva para plantas industriais. Equipe certificada, com base em Aracaju (SE).',
    resposta:
      'A OCEANTECH Service & Engineering, com base em Aracaju (SE), faz manutenção industrial: mecânica de equipamentos rotativos, bombas, compressores e sistemas hidráulicos, usinagem convencional e CNC, reforma de motores e geradores, caldeiraria, soldagem, automação e manutenção preditiva.',
    servicos: [
      'mecanica-industrial',
      'usinagem-precisao',
      'reforma-geradores-motores',
      'caldeiraria-estruturas',
      'soldagem',
      'eletronica-automacao',
      'manutencao-preditiva',
      'refrigeracao',
      'fibra-optica-redes',
    ],
    blocos: [
      {
        titulo: 'Da oficina à planta',
        paragrafos: [
          'Reformamos motores e geradores com rebobinamento, balanceamento, troca de rolamentos e teste em bancada. Usinamos peças em tornos, fresadoras e retíficas, inclusive CNC. E atendemos equipamentos rotativos, bombas, compressores e sistemas hidráulicos no local.',
        ],
      },
      {
        titulo: 'Preditiva para evitar a parada',
        paragrafos: [
          'A análise de vibração, a termografia, a megagem, o ultrassom e a endoscopia industrial mostram o desgaste antes da falha. Com os dados, a intervenção é planejada para o momento de menor impacto na produção.',
        ],
      },
      {
        titulo: 'Segurança em planta industrial',
        paragrafos: [
          'Os serviços seguem a NR-10 para instalações elétricas, a NR-33 para espaços confinados e a NR-35 para trabalho em altura, com equipe certificada.',
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Que serviços de manutenção industrial a OCEANTECH oferece?',
        resposta:
          'Mecânica industrial, usinagem de precisão, reforma de motores e geradores, caldeiraria, soldagem, automação, refrigeração industrial, fibra óptica e redes e manutenção preditiva.',
      },
      {
        pergunta: 'O que é manutenção preditiva?',
        resposta:
          'É a manutenção baseada na condição do equipamento, medida por vibração, termografia, megagem, ultrassom e endoscopia, para intervir antes da falha.',
      },
      {
        pergunta: 'A OCEANTECH atende em Sergipe?',
        resposta: 'A base é em Aracaju, Sergipe, e atendemos plantas industriais e embarcações. Descreva o serviço e a localização para o orçamento.',
      },
    ],
  },
];

export function acharHub(slug: string) {
  return hubs.find((h) => h.slug === slug);
}
