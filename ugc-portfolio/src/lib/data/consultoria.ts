import { whatsappLink } from "@/lib/data/links";

// Textos da página /consultoria (consultoria de conteúdo para profissionais liberais e
// empresários). Para trocar qualquer texto, é só editar aqui.

export const CONSULTORIA_PAGE = {
  ctaHref: whatsappLink("Oi, Rafa! Vi a página da consultoria para profissionais e quero saber como funciona pra minha área."),
  cta: "Quero atrair mais clientes",

  hero: {
    eyebrow: "Consultoria de conteúdo para profissionais",
    text: "Pra psicólogas, nutricionistas, advogadas, médicas, dentistas, empresárias e todo profissional que quer atrair clientes mostrando quem é e o que sabe. Eu te ajudo a criar conteúdo com a sua cara, que gera confiança e faz a pessoa te chamar.",
  },

  proof: [
    { value: "+110", label: "campanhas criadas" },
    { value: "6 anos", label: "no comercial" },
    { value: "1:1", label: "feita pra sua área" },
  ],

  // Por que conteúdo e conexão importam pra quem vende serviço.
  why: {
    title: "As pessoas contratam",
    accent: "quem elas confiam.",
    text: "Serviço não dá pra testar antes de comprar. Ninguém escolhe psicóloga, advogado ou nutricionista pela vitrine. A pessoa escolhe quem ela sente que conhece. O conteúdo é o jeito de ela te conhecer antes da primeira consulta, e quando chega, já chega confiando em você.",
    reasons: [
      {
        title: "Confiança antes do primeiro contato",
        text: "Quem te acompanha já ouviu sua voz, entendeu como você pensa e sabe como você atende.",
      },
      {
        title: "Autoridade sem parecer propaganda",
        text: "Ensinar o que você sabe mostra competência muito mais do que qualquer anúncio.",
      },
      {
        title: "Clientes que já chegam prontos",
        text: "Menos explicação, menos negociação de preço. A pessoa te chama porque já decidiu que é com você.",
      },
      {
        title: "Indicação que não depende da sorte",
        text: "O boca a boca continua, mas agora cada indicação encontra um perfil que confirma o que ouviu.",
      },
    ],
  },

  // A jornada de quem vira cliente pelo conteúdo.
  journey: {
    title: "Do seguidor",
    accent: "ao cliente.",
    panel: {
    eyebrow: "Bônus",
    title: "Painel de gestão",
    accent: "pra sua rotina.",
    text: "Você recebe um painel de gestão adaptado pra sua profissão, o mesmo modelo que eu uso pra me organizar. Conteúdo, agenda e faturamento num lugar só, pra você parar de se perder entre atendimento, post e planilha.",
    bullets: [
      "Tarefas do dia e prioridades",
      "Calendário e roteiros de conteúdo",
      "Clientes novos e de onde eles vieram",
      "Mensagens e agendamentos pra responder",
      "Faturamento do mês e a sua meta",
    ],
    caption: "Imagem ilustrativa, com dados fictícios.",
  },

  offer: {
    title: "Vagas limitadas",
    text: "O formato e o investimento são definidos junto com você, de acordo com a sua área e o seu momento.",
    includes: [
      "Diagnóstico do seu perfil e do seu público",
      "Estratégia de conteúdo pra sua profissão",
      "Roteiro, gravação e edição na prática",
      "Acompanhamento comigo no WhatsApp",
      "Painel de gestão adaptado pra sua rotina",
    ],
    scarcity: "Me chama no WhatsApp pra saber se ainda tem vaga.",
  },

  steps: [
      { title: "Te encontra", text: "Um vídeo responde uma dúvida que ela tinha." },
      { title: "Se identifica", text: "Ela percebe que você entende o problema dela." },
      { title: "Confia", text: "Acompanha seus conteúdos e vê como você trabalha." },
      { title: "Te chama", text: "Manda mensagem pra agendar, sem precisar de convencimento." },
    ],
  },

  // Profissões: cada card mostra o tipo de conteúdo que funciona pra área.
  professions: [
    { name: "Psicólogas", text: "Conteúdo que acolhe e educa: como funciona a primeira sessão, mitos sobre terapia, sinais de que é hora de buscar ajuda." },
    { name: "Nutricionistas", text: "Rotina possível, receitas práticas, o que é mito e o que é verdade na alimentação e os bastidores do consultório." },
    { name: "Advogadas", text: "Direitos explicados em linguagem simples: o que fazer quando acontece tal coisa, dúvidas que todo mundo tem e casos comuns." },
    { name: "Médicas", text: "Sintomas, exames e prevenção explicados com clareza e responsabilidade, pra pessoa entender e confiar." },
    { name: "Dentistas", text: "Cuidados do dia a dia, como é cada procedimento por dentro e respostas pro medo de ir ao dentista." },
    { name: "Estética e beleza", text: "Antes de agendar, a cliente quer ver como você trabalha, o ambiente, os cuidados e o seu jeito de atender." },
    { name: "Personal e fisioterapia", text: "Exercícios, postura e rotina de movimento que a pessoa consegue aplicar, mostrando o seu método." },
    { name: "Empresárias", text: "A história por trás da marca, os bastidores do negócio e o rosto de quem faz acontecer. Gente compra de gente." },
  ],
  professionsNote: "Não achou a sua área? Arquiteta, contadora, corretora, terapeuta, fotógrafa... Se você vende o seu conhecimento, a consultoria é pra você.",

  // O que a gente trabalha junto.
  learn: [
    "Posicionamento: como você quer ser lembrada",
    "Perfil e bio que explicam o que você faz e pra quem",
    "Linhas de conteúdo pensadas pra sua profissão",
    "Roteiros e ganchos que prendem nos primeiros segundos",
    "Gravar com o celular e perder a vergonha da câmera",
    "Edição simples no CapCut",
    "Uma rotina de conteúdo que cabe na sua agenda",
    "Transformar seguidor em cliente: chamada, direct e WhatsApp",
  ],
  ethics: {
    title: "Dentro das regras da sua profissão.",
    text: "Cada área tem o seu conselho e as suas regras de publicidade. A gente cria conteúdo que educa e aproxima, sem promessa de resultado e sem expor paciente ou cliente.",
  },

  difference: {
    title: "Você entende da sua área.",
    accent: "Eu entendo de conteúdo e de venda.",
    text: "Sou formanda em Marketing, passei 6 anos no corporativo como head comercial liderando equipes de vendas e hoje vivo de criação de conteúdo, com mais de 110 campanhas feitas pra marcas. Eu sei o que faz alguém parar no vídeo e o que faz essa pessoa comprar. Juntas, a gente traduz o seu conhecimento em conteúdo que vende o seu serviço.",
  },

  panel: {
    eyebrow: "Bônus",
    title: "Painel de gestão",
    accent: "pra sua rotina.",
    text: "Você recebe um painel de gestão adaptado pra sua profissão, o mesmo modelo que eu uso pra me organizar. Conteúdo, agenda e faturamento num lugar só, pra você parar de se perder entre atendimento, post e planilha.",
    bullets: [
      "Tarefas do dia e prioridades",
      "Calendário e roteiros de conteúdo",
      "Clientes novos e de onde eles vieram",
      "Mensagens e agendamentos pra responder",
      "Faturamento do mês e a sua meta",
    ],
    caption: "Imagem ilustrativa, com dados fictícios.",
  },

  offer: {
    title: "Vagas limitadas",
    text: "O formato e o investimento são definidos junto com você, de acordo com a sua área e o seu momento.",
    includes: [
      "Diagnóstico do seu perfil e do seu público",
      "Estratégia de conteúdo pra sua profissão",
      "Roteiro, gravação e edição na prática",
      "Acompanhamento comigo no WhatsApp",
      "Painel de gestão adaptado pra sua rotina",
    ],
    scarcity: "Me chama no WhatsApp pra saber se ainda tem vaga.",
  },

  steps: [
    { title: "Diagnóstico", text: "Eu analiso o seu perfil, a sua área e quem é o cliente que você quer atrair." },
    { title: "Estratégia", text: "A gente define posicionamento, linhas de conteúdo e o caminho até o agendamento." },
    { title: "Prática", text: "Roteiro, gravação e edição na prática, com os seus conteúdos de verdade." },
    { title: "Acompanhamento", text: "Eu acompanho a sua evolução e ajusto o que for preciso até virar rotina." },
  ],
  personal: {
    title: "Nenhuma consultoria é igual a outra.",
    text: "Uma psicóloga e uma advogada não falam do mesmo jeito nem com o mesmo público. Por isso o formato, os temas e o ritmo são definidos junto com você, de acordo com a sua área e o seu momento.",
  },

  faq: [
    {
      question: "Não tenho tempo pra produzir conteúdo. Funciona pra mim?",
      answer: "Funciona. A gente monta uma rotina que cabe na sua agenda, com poucos conteúdos bem pensados em vez de postar todo dia sem estratégia.",
    },
    {
      question: "Tenho vergonha de aparecer. E agora?",
      answer: "Quase todo mundo começa assim. Eu te ensino a gravar de um jeito leve, e existem formatos que funcionam mesmo pra quem ainda não se sente à vontade na câmera.",
    },
    {
      question: "Minha profissão tem regras de publicidade. Posso fazer conteúdo?",
      answer: "Pode, e deve. O conteúdo educativo é o caminho mais seguro e o que mais gera confiança. A gente cria tudo respeitando as regras do seu conselho.",
    },
    {
      question: "Preciso ter muitos seguidores?",
      answer: "Não. Você não precisa de milhares de seguidores, precisa das pessoas certas te acompanhando. Um perfil pequeno e bem posicionado já traz cliente.",
    },
    {
      question: "Qual a diferença pra mentoria?",
      answer: "A mentoria é pra quem quer viver de criação de conteúdo e trabalhar com marcas, como UGC ou influenciadora. A consultoria é pra quem quer usar o conteúdo pra vender o próprio serviço.",
    },
    {
      question: "Quanto custa e como funciona?",
      answer: "Depende do formato que faz sentido pra você. Me chama no WhatsApp, me conta sua área e o seu momento, que eu te explico tudo.",
    },
  ],

  final: {
    text: "Me conta qual é a sua área e onde você está hoje. Eu te mostro como o conteúdo pode trazer cliente pra você.",
  },
};
