import { whatsappLink } from "@/lib/data/links";

// Textos da página /mentoria. Para trocar qualquer texto, é só editar aqui.

export const MENTORIA_PAGE = {
  ctaHref: whatsappLink("Oi, Rafa! Vi a página da mentoria e quero garantir minha vaga."),
  doubtHref: whatsappLink("Oi, Rafa! Vi a página da mentoria e tenho uma dúvida antes de fechar."),
  cta: "Quero minha vaga",

  hero: {
    eyebrow: "Mentoria individual para creators",
    title: "Eu te ajudo a faturar seus primeiros 5 dígitos com o digital.",
    text: "Pra você, creator, que quer viver de UGC ou de influência. 4 encontros 1:1 e 60 dias de acompanhamento comigo, do perfil arrumado à primeira parceria paga.",
  },

  proof: [
    { value: "+110", label: "campanhas pra marcas" },
    { value: "+15", label: "alunas mentoradas" },
    { value: "2", label: "vagas por mês" },
  ],

  audience: {
    title: "Funciona pra você que quer ser...",
    paths: [
      {
        name: "UGC Creator",
        text: "Criar vídeos pras marcas usarem nas redes e nos anúncios, sem precisar de muitos seguidores.",
      },
      {
        name: "Influenciadora",
        text: "Crescer o seu perfil, ser vista pelas marcas e fechar publis no seu próprio Instagram e TikTok.",
      },
    ],
    pains: [
      "Você grava, posta, mas ainda não recebe por isso.",
      "Não sabe montar portfólio nem quanto cobrar.",
      "Já mandou mensagem pra marca e ficou no vácuo.",
      "Fez curso, mas ficou cheia de dúvida na hora da prática.",
    ],
  },

  difference: {
    title: "Comigo não tem o óbvio da criação de conteúdo.",
    text: "Eu junto a teoria de quem estudou e liderou vendas com a prática de quem vive de conteúdo todos os dias. Você aprende o que funciona de verdade do lado da marca.",
    pillars: [
      { title: "Teoria", text: "Formanda em Marketing e 6 anos no corporativo, como head comercial liderando equipes de vendas." },
      { title: "Prática", text: "+110 campanhas criadas pra marcas de beleza, saúde e bem-estar." },
    ],
  },

  learn: [
    "Posicionamento e perfil que chamam marca",
    "Portfólio profissional pronto pra mandar",
    "Gravação: ângulos, luz e roteiro",
    "Edição no CapCut com ritmo e dinamismo",
    "Abordagem: quem procurar e o que falar",
    "Negociação e quanto cobrar",
    "A parte burocrática: contrato, nota e prazos",
  ],

  // Aviso de que a mentoria é personalizada (logo depois de "O que você aprende").
  personal: {
    title: "Nenhuma mentoria é igual a outra.",
    text: "Esses temas são a base do que você precisa saber. Mas a gente define juntas onde concentrar os seus esforços, de acordo com o seu nível. Se edição não é prioridade pra você agora, a gente foca em posicionamento e portfólio, por exemplo.",
  },

  steps: [
    { title: "Posicionamento e perfil", text: "Seu perfil arrumado pra marca entender quem você é logo de cara." },
    { title: "Conteúdo", text: "Gravação e edição de vídeos com cara de parceria paga." },
    { title: "Portfólio", text: "Seu portfólio profissional montado e pronto pra enviar." },
    { title: "Abordagem e negociação", text: "Como achar as marcas certas, se apresentar e cobrar." },
  ],
  stepsNote: "Durante 60 dias eu te acompanho no WhatsApp: vejo o que você produz e ajusto tudo com você.",

  // Painel de gestão da criadora (imagem fictícia em public/images/mentoria/painel-criadora.jpg)
  panel: {
    eyebrow: "Bônus",
    title: "Painel de gestão",
    accent: "da criadora.",
    text: "Você recebe o mesmo painel que eu uso pra organizar a minha rotina de criadora. Tudo num lugar só, pra você parar de se perder em print, bloco de notas e planilha.",
    bullets: [
      "Tarefas do dia e prioridades",
      "Prospecção de marcas com meta diária",
      "Orçamentos enviados e campanhas fechadas",
      "Faturamento do mês e o que falta receber",
      "Roteiros e calendário de conteúdo",
    ],
    caption: "Imagem ilustrativa, com dados fictícios.",
  },

  testimonials: [
    {
      name: "Fabiana",
      context: "Aluna da mentoria",
      highlight: "Entrei sem noção nenhuma desse mercado e saí com o meu portfólio pronto, preparada e confiante.",
      text: "Quando cheguei na mentoria, eu não sabia quase nada sobre UGC. A Rafaela pegou na minha mão e me conduziu, com muita paciência e um profissionalismo que me encantou do começo ao fim. Ela ensina tudo: como montar o portfólio, como gravar, como editar no CapCut, como criar vídeos com vários ângulos, ritmo e dinamismo, e até como abordar as marcas, o que falar e como se apresentar. Tudo o que eu sei hoje eu aprendi com ela.",
    },
    {
      name: "Julia",
      context: "Aluna da mentoria",
      highlight: "Vale a pena, e valeu cada centavo!",
      text: "Eu fiz um curso que foi muito bom, mas ainda fiquei com muitas dúvidas sobre como fazer na prática. Quis fazer a mentoria particular porque sentia mais dificuldade, e foi tudo maravilhoso! Ela sempre esteve disponível pra tirar minhas dúvidas. Até quando eu estava desanimada, com medo de não dar certo, ela estava ali presente. Aprendi gravação, ângulos, como abordar as marcas, como negociar e até a parte burocrática, que muita gente esquece.",
    },
    // Alunas do CRIA
    {
      name: "Lidiane",
      context: "Aluna do CRIA",
      highlight: "Um divisor de águas na minha trajetória como UGC Creator! 🩷✨",
      text: "Obrigada por tanto conhecimento, dedicação e por compartilharem tudo com a gente. A forma como vocês conduziram o curso foi excepcional, e o método mão na massa me tirou da zona de conforto e me fez enxergar novas possibilidades. Saio com muito aprendizado, inspiração e ainda mais vontade de crescer nessa jornada. Que venham os próximos capítulos!",
    },
    {
      name: "Isabella Júlia",
      context: "Aluna do CRIA",
      highlight: "Antes achava que sabia exatamente o que estava fazendo, mas vi que não sabia nem metade!",
      text: "O CRIA foi muito importante na minha trajetória como UGC e para me tornar uma influ futuramente também. Foi muito rico todo o conhecimento que eu tive: entender como precificar meu trabalho, como negociar, como fazer a abordagem que realmente converte e profissionalizar a minha criação. Só tenho a agradecer por todo ensinamento ❤️",
    },
    {
      name: "Paula",
      context: "Aluna do CRIA",
      highlight: "Hoje, sinto-me muito mais preparada e segura para iniciar esta caminhada.",
      text: "Quero agradecer à Rafaella por todo o conhecimento e dedicação partilhados ao longo deste curso. Foi uma experiência muito enriquecedora, que me ajudou a compreender aspectos muito importantes do universo UGC, esclarecendo dúvidas e trazendo uma visão muito mais clara sobre este mercado e as suas possibilidades. Mais do que conhecimento, o curso trouxe-me a motivação, a orientação e a confiança de que precisava para dar os próximos passos. Muito obrigada, Rafaella, por contribuir para este começo! ❤️",
    },
    {
      name: "Letycia Borges",
      context: "Aluna do CRIA",
      highlight: "Achei tudo muito bem explicado, com orientações claras e bastante aprendizado.",
      text: "Gostei bastante do curso! Não conseguia participar das aulas ao vivo, mas sempre assistia as gravações e consegui acompanhar muito bem o conteúdo. Foi uma experiência muito positiva. ❤️",
    },
  ],

  about: {
    title: "Prazer, eu sou a Rafa.",
    paragraphs: [
      "Sou formanda em Marketing pela Universidade Católica de Brasília e passei 6 anos no mundo corporativo. Fui head comercial e liderei equipes de vendas.",
      "Saí pra viver da criação de conteúdo. Hoje sou UGC creator e influenciadora, com mais de 110 campanhas pra marcas.",
      "Por isso eu entendo os dois lados da mesa: o que a marca procura e o que você precisa fazer pra ser escolhida.",
    ],
  },

  offer: {
    price: "R$ 1.299",
    installments: "ou em até 10x no cartão",
    includes: [
      "4 encontros individuais ao vivo, comigo",
      "Acompanhamento comigo no WhatsApp por 60 dias",
      "Painel de gestão da criadora (o mesmo que eu uso)",
      "Análise completa do seu perfil",
      "Portfólio profissional montado",
      "Gravação e edição no CapCut na prática",
      "Modelos de abordagem e de proposta pra marcas",
    ],
    scarcity: "Só 2 vagas por mês, pra eu conseguir te dar a melhor atenção. Me manda mensagem pra saber se ainda tem vaga.",
  },

  faq: [
    {
      question: "Serve pra quem quer ser influenciadora ou só pra UGC?",
      answer: "Serve pros dois. A gente define juntas o seu caminho e monta a estratégia pro seu objetivo.",
    },
    {
      question: "Preciso ter muitos seguidores?",
      answer: "Não. No UGC a marca paga pelo vídeo, não pelos seus seguidores. E se o seu foco é influência, eu te ajudo a crescer do jeito certo.",
    },
    {
      question: "Nunca fiz trabalho pago. Serve pra mim?",
      answer: "Serve. A Fabiana chegou sem saber quase nada de UGC e saiu com o portfólio pronto.",
    },
    {
      question: "Quantas vagas tem?",
      answer: "Só 2 por mês, pra eu conseguir te dar a melhor atenção. Me manda mensagem pra saber se ainda tem vaga este mês.",
    },
    {
      question: "Preciso de equipamento profissional?",
      answer: "Não. Dá pra começar só com o celular, e eu te mostro como gravar bem com o que você tem.",
    },
    {
      question: "Como funciona o pagamento?",
      answer: "R$ 1.299 à vista ou parcelado em até 10x no cartão. Me chama no WhatsApp que eu te passo tudo.",
    },
  ],

  final: {
    title: "Seu conteúdo pode virar a sua profissão.",
    text: "São só 2 vagas por mês. Me manda mensagem pra saber se ainda tem a sua.",
  },
};
