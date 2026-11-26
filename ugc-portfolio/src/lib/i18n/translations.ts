export type Locale = "pt" | "en";

export const LOCALE_LABELS: Record<Locale, { flag: string; short: string }> = {
  pt: { flag: "🇧🇷", short: "PT" },
  en: { flag: "🇺🇸", short: "EN" },
};

type WorkFormat = { title: string; description: string };

export type Translations = {
  blackFridayBanner: {
    text: string;
    cta: string;
  };
  nav: {
    sobre: string;
    portfolio: string;
    trabalhar: string;
    feedbacks: string;
    contato: string;
    cta: string;
  };
  hero: {
    availability: string;
    tagline: string;
    stats: { value: string; label: string }[];
    ctaPrimary: string;
    ctaSecondary: string;
    coverPlaceholder: string;
  };
  marquee: string[];
  statement: { line1: string; line2: string };
  brandLogos: { eyebrow: string; titleBold: string; titleItalic: string; subtitle: string };
  studio: {
    eyebrow: string;
    title: string;
    items: { title: string; description: string }[];
    gear: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    commitment: string;
    chips: string[];
    stats: { value: string; label: string }[];
    criaBadge: string;
  };
  influencer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    followersSuffix: string;
    profileTopicsTitle: string;
    topics: string[];
    metrics: {
      periodLabel: string;
      genderLabel: string;
      ageLabel: string;
      locationLabel: string;
      citiesLabel: string;
      instagram: {
        heading: string;
        stats: { label: string; value: string }[];
        topFormats: string;
        gender: { label: string; value: number }[];
        age: { label: string; value: number }[];
        location: { brazil: number; cities: string[] };
      };
      tiktok: {
        heading: string;
        stats: { label: string; value: string }[];
        gender: { label: string; value: number }[];
        age: { label: string; value: number }[];
      };
    };
  };
  ugc: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formats: string[];
  };
  work: {
    eyebrow: string;
    titleSuffix: string;
    localNote: string;
    scrollHint: string;
    ctaLabel: string;
    formats: WorkFormat[];
    deliveryLabels: { prazoPadrao: string; prazoExpress: string; nota: string };
    delivery: { prazoPadrao: string; prazoExpress: string; emiteNota: string };
    mentoria: {
      tag: string;
      title: string;
      description: string;
      price: string;
      cta: string;
      whatsappMessage: string;
    };
  };
  portfolio: {
    title: string;
    subtitle: string;
    filters: { todos: string; influenciadora: string; ugc: string };
    videoTitles: Record<string, string>;
  };
  photos: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  feedbacks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { category: string; caption: string; name?: string; meta?: string; image?: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  whyUgc: {
    eyebrow: string;
    title: string;
    paragraph: string;
    stats: string[];
  };
  contact: {
    title: string;
    subtitle: string;
    fields: {
      name: string;
      brand: string;
      email: string;
      whatsapp: string;
      budget: string;
      budgetPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    submit: string;
    submitting: string;
    successMessage: string;
    validationError: string;
    submitError: string;
  };
  footer: { rights: string; admin: string };
  popup: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    fields: { name: string; brand: string; email: string; message: string };
    submit: string;
    successMessage: string;
  };
};

export const translations: Record<Locale, Translations> = {
  pt: {
    blackFridayBanner: {
      text: "🎄 As festas de fim de ano estão chegando e sua marca ainda não tem conteúdo pra aproveitar essa época, vamos criar agora?",
      cta: "Solicitar orçamento",
    },
    nav: {
      sobre: "Sobre",
      portfolio: "Portfólio",
      trabalhar: "Trabalhar comigo",
      feedbacks: "Feedbacks",
      contato: "Contato",
      cta: "Solicitar proposta",
    },
    hero: {
      availability: "Disponível para novas campanhas",
      tagline: "vídeos que conectam e vendem",
      stats: [
        { value: "+60", label: "marcas atendidas" },
        { value: "25K", label: "seguidores" },
      ],
      ctaPrimary: "Solicitar proposta",
      ctaSecondary: "Ver portfólio",
      coverPlaceholder: "Foto de capa (em breve)",
    },
    marquee: [
      "UGC Creator",
      "Influenciadora",
      "Publicidade no Perfil",
      "Anúncios",
      "UGC Manager",
    ],
    statement: {
      line1: "UGC, INFLUÊNCIA E VIDEOMAKER",
      line2: "pensados pra vender de verdade.",
    },
    brandLogos: {
      eyebrow: "Marcas atendidas",
      titleBold: "Marcas, histórias",
      titleItalic: "sendo feitas juntas.",
      subtitle: "Marcas que já confiaram no meu trabalho.",
    },
    studio: {
      eyebrow: "Como eu trabalho",
      title: "Estúdio & Qualidade Técnica.",
      items: [
        {
          title: "Equipamento pensado pra conversão",
          description:
            "Gravo em iPhone 17 Pro Max com estabilização Hollyland, iluminação Tomate e acessórios Ulanzi, em estúdio próprio: imagem nítida, áudio limpo e luz consistente, prontos pra rodar em anúncio sem precisar de ajuste extra.",
        },
        {
          title: "Estratégia de marketing",
          description:
            "5 anos de mercado corporativo em eventos e comercial trazem visão estratégica pra cada vídeo vender, não só aparecer bonito.",
        },
      ],
      gear: ["iPhone 17 Pro Max", "Hollyland", "Tomate", "Ulanzi", "Estúdio próprio"],
    },
    about: {
      eyebrow: "Sobre mim",
      title: "Muito além de uma creator.",
      paragraphs: [
        "Sou Rafa Nunes, tenho 25 anos, estou me formando em Marketing pela Universidade Católica de Brasília e moro em Goiânia.",
        "Antes de criar conteúdo, passei 5 anos no mercado corporativo, incluindo uma passagem pela Amcham Brasil, fui líder das áreas de eventos, onde saí como sênior da área comercial. Fui maquiadora por mais de 10 anos. **Sempre fui a pessoa que enxerga estratégia em tudo**: num evento bem planejado, numa campanha de marca, num vídeo que vende sem parecer que está vendendo. Foi esse olhar que me trouxe pra criação de conteúdo.",
        "**Hoje transformei isso em profissão**. Já criei conteúdo sobre produtos da Nivea com mais de **435 mil visualizações no orgânico**, **conteúdo educativo para a E-lens com 337 mil visualizações**, conteúdo orgânico para a **L'Oréal Paris com 243 mil visualizações**, e um **criativo de tráfego pago para a Peça Rara alcançando quase 92 mil contas**. Atuo principalmente nos nichos de beleza e saúde e bem-estar.",
        "Não penso só no vídeo bonito. **Penso em roteiro pensado pra conversão, edição alinhada com o algoritmo e estratégia de marca por trás de cada entrega.** A faculdade me deu a base, os 5 anos de corporativo me deram visão comercial, e a prática me deu o repertório.",
        "Hoje também sou **mentora de creators**: criei o método CRIA, onde ensino quem está começando a transformar conteúdo em parceria paga. Isso me deixa ainda mais afiada do lado das marcas, porque entendo os dois lados da mesa.",
      ],
      commitment:
        "Meu compromisso: entregar conteúdo que faça sentido pra marca, pro público e pro resultado. Sempre.",
      chips: ["UGC Creator", "Influenciadora", "Videomaker", "Mentora de Creators", "Especialista em Tráfego Pago"],
      criaBadge:
        "Idealizadora do método CRIA: mentoria pra creators que querem profissionalizar o conteúdo.",
      stats: [
        { value: "25 anos", label: "Idade" },
        { value: "Goiânia-GO", label: "Base" },
        { value: "8 anos", label: "De experiência" },
        { value: "25K", label: "Seguidores" },
      ],
    },
    influencer: {
      eyebrow: "Como influenciadora",
      title: "Converso de perto com o público feminino, todos os dias.",
      subtitle:
        "Minha audiência confia no que eu recomendo porque a relação é próxima e diária: não é publicidade genérica, é conversa de verdade sobre beleza, saúde e rotina.",
      followersSuffix: "seguidores",
      profileTopicsTitle: "O que você vai encontrar no meu perfil",
      topics: [
        "Cachos",
        "Transição capilar",
        "Maquiagem",
        "Skincare",
        "Vida saudável",
        "Emagrecimento",
        "Treinos",
        "Rotina",
        "Relacionamento",
        "UGC",
        "Criação de conteúdo",
      ],
      metrics: {
        periodLabel: "Últimos 60 dias",
        genderLabel: "Gênero",
        ageLabel: "Faixa etária",
        locationLabel: "Localização",
        citiesLabel: "Principais cidades",
        instagram: {
          heading: "Instagram",
          stats: [
            { label: "Visualizações", value: "638.186" },
            { label: "Seguidores líquidos", value: "+1.196" },
            { label: "Interações", value: "53.143" },
            { label: "Visitas ao perfil", value: "4.478" },
            { label: "Seguidores totais", value: "7.300" },
          ],
          topFormats: "Os formatos que mais performam são Reels e Stories.",
          gender: [
            { label: "Mulheres", value: 72 },
            { label: "Homens", value: 28 },
          ],
          age: [
            { label: "18–24", value: 13.2 },
            { label: "25–34", value: 49.4 },
            { label: "35–44", value: 22.4 },
            { label: "45–54", value: 10.4 },
          ],
          location: {
            brazil: 96.3,
            cities: ["Jataí", "Goiânia", "Campo Grande", "São Paulo"],
          },
        },
        tiktok: {
          heading: "TikTok",
          stats: [
            { label: "Seguidores", value: "17,7K" },
            { label: "Visualizações", value: "301 mil" },
            { label: "Visitas ao perfil", value: "5,2 mil" },
          ],
          gender: [
            { label: "Mulheres", value: 80 },
            { label: "Homens", value: 20 },
          ],
          age: [
            { label: "18–24", value: 35.1 },
            { label: "25–34", value: 47.3 },
            { label: "35–44", value: 12.1 },
          ],
        },
      },
    },
    ugc: {
      eyebrow: "Como UGC Creator",
      title: "Conteúdo feito pra vender, gravado com cara de gente real.",
      subtitle:
        "Gosto de explorar diferentes formatos e ângulos, desde tutoriais e demonstrações até storytelling, reviews, conteúdos de rotina e criativos para anúncios.",
      formats: [
        "Tutoriais e demonstrações",
        "Storytelling",
        "Reviews",
        "Conteúdos de rotina",
        "Criativos para anúncios",
      ],
    },
    work: {
      eyebrow: "Como podemos trabalhar juntos",
      titleSuffix: "formas de trabalhar comigo",
      localNote:
        "Atendimento presencial em Goiânia-GO e Jataí-GO, datas a combinar conforme disponibilidade na região.",
      scrollHint: "Tudo que posso entregar pra sua marca · cada serviço abre no WhatsApp.",
      ctaLabel: "Solicitar orçamento",
      formats: [
        {
          title: "Publicidade no meu perfil",
          description:
            "Conteúdo publicado no meu perfil, no Instagram (@rafaellanunesx) ou no TikTok (@rafaellanunesxx). Comunidade, engajamento real, presença diária, orgânico.",
        },
        {
          title: "UGC",
          description:
            "Vídeos no estilo depoimento real, gravados pra rodar como anúncio de performance ou publicação orgânica da marca. Roteiro próprio e variações por entrega.",
        },
        {
          title: "UGC Manager",
          description:
            "Gestão de campanhas de UGC para marcas: curadoria de creators, briefing, aprovação e entrega final.",
        },
        {
          title: "Estratégia & Consultoria UGC",
          description:
            "Consultoria de estratégia UGC pra creators: como iniciar no UGC, criação de portfólio, abordagem de marcas, profissionalização, equipamentos e como escalar.",
        },
        {
          title: "UGC Canvas",
          description:
            "Criativos estáticos no estilo UGC montados no Canva: prints, depoimentos e fotos de produto combinados num layout pronto pra rodar em anúncio.",
        },
        {
          title: "Stories",
          description:
            "Divulgação de produtos ou serviços nos stories, com audiência de até 1.000 visualizadores e comunidade engajada.",
        },
        {
          title: "Visitas presenciais",
          description:
            "Visita em loja para divulgação do espaço e dos produtos, com conteúdo publicado nos stories e no feed. Para empresas da região metropolitana de Goiânia e de Jataí.",
        },
        {
          title: "Provador",
          description:
            "Prova de looks em lojas físicas ou virtuais de roupas, com conteúdo em vídeo do processo de escolha e resultado final.",
        },
        {
          title: "Videomaker",
          description:
            "Captação e edição de vídeos em eventos, consultórios, lojas e outros espaços, do registro bruto à entrega final editada.",
        },
        {
          title: "Calendário de Conteúdos",
          description:
            "Para creators e empresas: consultoria de criação de conteúdo para perfis em redes sociais, com acompanhamento, mentoria, comunicação e plano personalizado.",
        },
      ],
      deliveryLabels: {
        prazoPadrao: "Prazo padrão",
        prazoExpress: "Prazo expresso",
        nota: "Nota fiscal",
      },
      delivery: {
        prazoPadrao: "5 a 7 dias úteis após o produto/briefing em mãos",
        prazoExpress: "48h úteis (sob consulta, com taxa adicional)",
        emiteNota: "Sim, emito nota fiscal como profissional autônoma (MEI).",
      },
      mentoria: {
        tag: "Mentora de Creators",
        title: "Também ensino quem está começando.",
        description:
          "Além de atender marcas, sou mentora de creators: 30 dias comigo, 4 encontros individuais, do posicionamento até você fechar sua primeira parceria paga.",
        price: "R$ 998",
        cta: "Quero minha vaga na mentoria",
        whatsappMessage: "Oi, Rafa! Quero garantir minha vaga na mentoria.",
      },
    },
    portfolio: {
      title: "Portfólio",
      subtitle:
        "Arraste pra ver os vídeos de cada nicho · clique pra assistir.",
      filters: { todos: "Todos", influenciadora: "Influenciadora", ugc: "UGC" },
      videoTitles: {
        "influencer-1": "Rotina de skincare (exemplo)",
        "influencer-2": "Get ready with me (exemplo)",
        "influencer-3": "Transição capilar (exemplo)",
        "influencer-4": "Treino e rotina saudável (exemplo)",
        "ugc-1": "Depoimento de produto (exemplo)",
        "ugc-2": "Unboxing pra anúncio (exemplo)",
        "ugc-3": "Review estilo review real (exemplo)",
        "ugc-4": "Storytelling de marca (exemplo)",
      },
    },
    photos: {
      eyebrow: "Fotos",
      title: "Bastidores e resultados em imagem",
      subtitle: "Arraste pra ver fotos reais de gravações, produtos e entregas pras marcas que já trabalhei.",
    },
    feedbacks: {
      eyebrow: "Feedbacks",
      title: "O que estão falando do meu trabalho",
      subtitle: "Feedbacks e resultados verdadeiros de trabalhos que já entreguei.",
      items: [
        {
          category: "Resultado",
          caption:
            "Print de resultado de reels orgânico, no meu perfil. O objetivo do vídeo era apresentar o serviço da minha cabeleireira de corte de cabelo. Mas isso prova o quanto é importante um bom storytelling no conteúdo, porque foi a partir disso que eu consegui fazer a retenção e a viralização desse conteúdo: linguagem simples, resultado, vídeo dinâmico, com uma boa história que conectava com o meu público.",
          name: "Resultado orgânico",
          meta: "152,8 mil visualizações · 236 novos seguidores · colab. com @jaqueilumina",
          image: "/images/resultado-reel-corte-cabelo-2.png",
        },
        {
          category: "Qualidade",
          caption:
            "“Oi Rafa, passando pra te parabenizar sobre sua entrega. Você é muito competente, ágil e criativa. No mês que vem te chamaremos para uma nova campanha. Parabéns.”",
          name: "Cliente recorrente",
          meta: "Nicho de beleza",
        },
        {
          category: "Performance",
          caption:
            "“Rafa o vídeo que você produziu foi muito bom para nossas campanhas! Deu um ar menos propaganda e mais comunidade, eu sempre falo o que funciona no orgânico tende a funcionar no pago, vai ser um vídeo atemporal e ainda irei usar muito.”",
          name: "Fernanda Carneiro",
          meta: "Gestora de Tráfego Pago, Peça Rara",
        },
        {
          category: "Alinhamento",
          caption:
            "“Nós amamos muuuito o seu trabalho! ✨ Os conteúdos ficaram incríveis e você conseguiu captar super bem a ideia que queríamos transmitir, deixando-a muito natural e com a sua personalidade. Além de ser super solícita durante todo o processo e cumprir os prazos certinho 🌸 Ficamos muito felizes com o resultado e com a parceria. Com certeza vamos querer trabalhar juntas mais vezes! Foi um prazer ter você com a gente 💜”",
          name: "Geovana",
          meta: "Gerente de Conteúdo, Bloomie Wellness",
        },
      ],
    },
    faq: {
      eyebrow: "Dúvidas frequentes",
      title: "Perguntas frequentes",
      items: [
        {
          question: "Como posso usar o conteúdo?",
          answer:
            "Os conteúdos podem ser usados nas redes sociais, tráfego pago (ads), catálogos, sites, e-commerces, marketplaces...",
        },
        {
          question: "Por quanto tempo?",
          answer:
            "Uso vitalício para redes sociais, e um prazo de alguns meses para uso em tráfego pago, a combinar conforme a campanha.",
        },
        {
          question: "Tem exclusividade?",
          answer:
            "Para garantir exclusividade do seu nicho é necessário uma conversa/investimento extra.",
        },
        {
          question: "Qual o tempo de entrega?",
          answer:
            "Os conteúdos são entregues em até 7 dias após o produto chegar na minha casa.",
        },
        {
          question: "Você também é mentora de creators?",
          answer:
            "Sim! Além de atender marcas, sou mentora de creators: ensino quem está começando a transformar conteúdo em parceria paga através da minha mentoria individual. Manda mensagem no WhatsApp que te conto mais.",
        },
      ],
    },
    whyUgc: {
      eyebrow: "Sobre o UGC",
      title: "Por que investir em UGC agora",
      paragraph:
        "User Generated Content (UGC) é conteúdo criado por pessoas reais (vídeos, fotos e reviews) no lugar de anúncios tradicionais. É autêntico, criativo e aumenta a confiança e o engajamento dos consumidores.",
      stats: [
        "Conteúdo autêntico que gera confiança",
        "Até 7x mais vendas que a publicidade tradicional",
        "Melhora o SEO da marca",
        "Terceirização eficiente de conteúdo, sem precisar de equipe interna",
      ],
    },
    contact: {
      title: "Vamos transformar a sua marca.",
      subtitle: "Conta o que sua marca precisa, eu volto com uma proposta.",
      fields: {
        name: "Seu nome",
        brand: "Marca",
        email: "Email",
        whatsapp: "WhatsApp",
        budget: "Faixa de orçamento",
        budgetPlaceholder: "Selecione uma faixa",
        message: "Mensagem",
        messagePlaceholder:
          "Conte um pouco sobre a campanha, produto e prazo desejado.",
      },
      submit: "Enviar mensagem",
      submitting: "Enviando...",
      successMessage: "Recebi sua mensagem! Retorno em breve.",
      validationError: "Preencha ao menos nome, email e mensagem.",
      submitError: "Não foi possível enviar agora. Tente novamente em instantes.",
    },
    footer: {
      rights: "Todos os direitos reservados.",
      admin: "Área administrativa",
    },
    popup: {
      eyebrow: "Solicitar proposta",
      title: "Vamos criar conteúdo que",
      titleHighlight: "gera resultado?",
      subtitle: "Conta rapidinho o que você precisa.",
      fields: {
        name: "Seu nome",
        brand: "Nome da marca",
        email: "email@empresa.com",
        message: "Objetivo da campanha, prazo, referências",
      },
      submit: "Solicitar proposta",
      successMessage: "Recebi sua mensagem! Retorno em breve.",
    },
  },
  en: {
    blackFridayBanner: {
      text: "🎄 The holiday season is almost here and your brand still doesn't have content ready for it, let's create it now?",
      cta: "Request a quote",
    },
    nav: {
      sobre: "About",
      portfolio: "Portfolio",
      trabalhar: "Work with me",
      feedbacks: "Feedbacks",
      contato: "Contact",
      cta: "Request a quote",
    },
    hero: {
      availability: "Available for new campaigns",
      tagline: "videos that connect and sell",
      stats: [
        { value: "+60", label: "brands served" },
        { value: "25K", label: "followers" },
      ],
      ctaPrimary: "Request a quote",
      ctaSecondary: "View portfolio",
      coverPlaceholder: "Cover photo (coming soon)",
    },
    marquee: [
      "UGC Creator",
      "Influencer",
      "Profile Advertising",
      "Ads",
      "UGC Manager",
    ],
    statement: {
      line1: "UGC, INFLUENCE AND VIDEOMAKER",
      line2: "built to actually sell.",
    },
    brandLogos: {
      eyebrow: "Brands I've worked with",
      titleBold: "Brands, stories",
      titleItalic: "made together.",
      subtitle: "Brands that have already trusted my work.",
    },
    studio: {
      eyebrow: "How I work",
      title: "Studio & Technical Quality.",
      items: [
        {
          title: "Gear built for conversion",
          description:
            "I shoot on an iPhone 17 Pro Max with Hollyland stabilization, Tomate lighting and Ulanzi accessories, in my own studio: sharp image, clean audio and consistent light, ready to run as an ad with no extra tweaking.",
        },
        {
          title: "Marketing strategy",
          description:
            "5 years in corporate events and sales bring a strategic view to every video, so it sells, not just looks good.",
        },
      ],
      gear: ["iPhone 17 Pro Max", "Hollyland", "Tomate", "Ulanzi", "Private studio"],
    },
    about: {
      eyebrow: "About me",
      title: "Much more than a creator.",
      paragraphs: [
        "I'm Rafa Nunes, I'm 25 years old, finishing my Marketing degree at Universidade Católica de Brasília, and I live in Goiânia, Brazil.",
        "Before creating content, I spent 5 years in the corporate world, including a stint at Amcham Brasil, where I led events teams and left as a senior commercial professional. I was also a makeup artist for over 10 years. **I've always been the person who sees strategy in everything**: in a well-planned event, in a brand campaign, in a video that sells without looking like it's selling. That perspective is what brought me into content creation.",
        "**Today I've turned that into a career.** I've created content for Nivea with over **435,000 organic views**, **educational content for E-lens with 337,000 views**, organic content for **L'Oréal Paris with 243,000 views**, and a **paid traffic creative for Peça Rara that reached almost 92,000 accounts**. I mainly work in the beauty and health & wellness niches.",
        "I don't just think about a pretty video. **I think about a script built for conversion, editing aligned with the algorithm, and brand strategy behind every delivery.** College gave me the foundation, 5 years in corporate gave me business vision, and practice gave me the repertoire.",
        "Today I'm also a **creator mentor**: I created the CRIA method, where I teach creators who are just starting out how to turn content into paid partnerships. That keeps me even sharper on the brand side, because I understand both sides of the table.",
      ],
      commitment:
        "My commitment: deliver content that makes sense for the brand, the audience, and the result. Always.",
      chips: ["UGC Creator", "Influencer", "Videomaker", "Creator Mentor", "Paid Traffic Ads Specialist"],
      criaBadge:
        "Creator of the CRIA method: mentoring creators who want to professionalize their content.",
      stats: [
        { value: "25 years old", label: "Age" },
        { value: "Goiânia, Brazil", label: "Based in" },
        { value: "8 years", label: "Of experience" },
        { value: "25K", label: "Followers" },
      ],
    },
    influencer: {
      eyebrow: "As an influencer",
      title: "I talk closely with a female audience, every single day.",
      subtitle:
        "My audience trusts what I recommend because the relationship is close and daily: it's not generic advertising, it's a real conversation about beauty, health and routine.",
      followersSuffix: "followers",
      profileTopicsTitle: "What you'll find on my profile",
      topics: [
        "Curly hair",
        "Hair transition",
        "Makeup",
        "Skincare",
        "Healthy living",
        "Weight loss",
        "Workouts",
        "Daily routine",
        "Relationships",
        "UGC",
        "Content creation",
      ],
      metrics: {
        periodLabel: "Last 60 days",
        genderLabel: "Gender",
        ageLabel: "Age range",
        locationLabel: "Location",
        citiesLabel: "Top cities",
        instagram: {
          heading: "Instagram",
          stats: [
            { label: "Views", value: "638,186" },
            { label: "Net followers", value: "+1,196" },
            { label: "Interactions", value: "53,143" },
            { label: "Profile visits", value: "4,478" },
            { label: "Total followers", value: "7,300" },
          ],
          topFormats: "The best-performing formats are Reels and Stories.",
          gender: [
            { label: "Women", value: 72 },
            { label: "Men", value: 28 },
          ],
          age: [
            { label: "18–24", value: 13.2 },
            { label: "25–34", value: 49.4 },
            { label: "35–44", value: 22.4 },
            { label: "45–54", value: 10.4 },
          ],
          location: {
            brazil: 96.3,
            cities: ["Jataí", "Goiânia", "Campo Grande", "São Paulo"],
          },
        },
        tiktok: {
          heading: "TikTok",
          stats: [
            { label: "Followers", value: "17.7K" },
            { label: "Views", value: "301K" },
            { label: "Profile visits", value: "5.2K" },
          ],
          gender: [
            { label: "Women", value: 80 },
            { label: "Men", value: 20 },
          ],
          age: [
            { label: "18–24", value: 35.1 },
            { label: "25–34", value: 47.3 },
            { label: "35–44", value: 12.1 },
          ],
        },
      },
    },
    ugc: {
      eyebrow: "As a UGC Creator",
      title: "Content built to sell, shot to feel like a real person.",
      subtitle:
        "I enjoy exploring different formats and angles, from tutorials and demos to storytelling, reviews, routine content, and ad creatives.",
      formats: [
        "Tutorials & demos",
        "Storytelling",
        "Reviews",
        "Routine content",
        "Ad creatives",
      ],
    },
    work: {
      eyebrow: "How we can work together",
      titleSuffix: "ways to work with me",
      localNote:
        "In-person services available in Goiânia-GO and Jataí-GO, Brazil, dates to be arranged based on availability in the region.",
      scrollHint: "Everything I can deliver for your brand · each service opens on WhatsApp.",
      ctaLabel: "Request a quote",
      formats: [
        {
          title: "Advertising on my profile",
          description:
            "Content published on my own profile, on Instagram (@rafaellanunesx) or TikTok (@rafaellanunesxx). Community, real engagement, daily presence, organic.",
        },
        {
          title: "UGC",
          description:
            "Real-testimonial style videos, shot to run as performance ads or as the brand's own organic post. Original script and variations per delivery.",
        },
        {
          title: "UGC Manager",
          description:
            "UGC campaign management for brands: creator curation, briefing, approval and final delivery.",
        },
        {
          title: "UGC Strategy & Consulting",
          description:
            "Strategy consulting for creators: how to start in UGC, building a portfolio, approaching brands, professionalizing, equipment, and how to scale.",
        },
        {
          title: "UGC Canvas",
          description:
            "Static UGC-style ad creatives built in Canva: screenshots, testimonials and product photos combined into a layout ready to run as an ad.",
        },
        {
          title: "Stories",
          description:
            "Product or service promotion on stories, with an audience of up to 1,000 viewers and an engaged community.",
        },
        {
          title: "In-person visits",
          description:
            "In-store visits to promote the space and products, with content posted to stories and feed. For companies in the greater Goiânia metro area and in Jataí.",
        },
        {
          title: "Fitting room",
          description:
            "Trying on looks at physical or online clothing stores, with video content of the selection process and final result.",
        },
        {
          title: "Videomaker",
          description:
            "Filming and editing videos at events, clinics, stores and other venues, from raw footage to the final edited delivery.",
        },
        {
          title: "Content Calendar",
          description:
            "For creators and companies: content creation consulting for social media profiles, with follow-up, mentoring, communication and a personalized plan.",
        },
      ],
      deliveryLabels: {
        prazoPadrao: "Standard turnaround",
        prazoExpress: "Express turnaround",
        nota: "Invoice",
      },
      delivery: {
        prazoPadrao: "5 to 7 business days after receiving the product/briefing",
        prazoExpress: "48 business hours (on request, with an extra fee)",
        emiteNota: "Yes, I issue invoices as a registered self-employed professional (MEI).",
      },
      mentoria: {
        tag: "Creator Mentor",
        title: "I also teach creators just starting out.",
        description:
          "Besides working with brands, I'm a creator mentor: 30 days with me, 4 one-on-one sessions, from positioning all the way to closing your first paid partnership.",
        price: "R$ 998",
        cta: "Get my mentoring spot",
        whatsappMessage: "Hi, Rafa! I'd like to secure my spot in the mentoring program.",
      },
    },
    portfolio: {
      title: "Portfolio",
      subtitle:
        "Swipe through each niche's videos · click to watch.",
      filters: { todos: "All", influenciadora: "Influencer", ugc: "UGC" },
      videoTitles: {
        "influencer-1": "Skincare routine (example)",
        "influencer-2": "Get ready with me (example)",
        "influencer-3": "Hair transition (example)",
        "influencer-4": "Workout & healthy routine (example)",
        "ugc-1": "Product testimonial (example)",
        "ugc-2": "Unboxing for an ad (example)",
        "ugc-3": "Real-review style review (example)",
        "ugc-4": "Brand storytelling (example)",
      },
    },
    photos: {
      eyebrow: "Photos",
      title: "Behind the scenes and results in pictures",
      subtitle: "Swipe through real photos from shoots, products and deliveries for brands I've worked with.",
    },
    feedbacks: {
      eyebrow: "Feedbacks",
      title: "What people are saying about my work",
      subtitle: "Real feedback and results from work I've already delivered.",
      items: [
        {
          category: "Results",
          caption:
            "Result screenshot from an organic reel on my own profile. The video's goal was to promote my hairdresser's haircut service. But it proves how important good storytelling is in content, because that's what drove the retention and virality of this piece: simple language, a clear payoff, dynamic editing, and a story that connected with my audience.",
          name: "Organic result",
          meta: "152.8K views · 236 new followers · collab with @jaqueilumina",
          image: "/images/resultado-reel-corte-cabelo-2.png",
        },
        {
          category: "Quality",
          caption:
            "“Hi Rafa, just wanted to congratulate you on your delivery. You're very competent, quick and creative. We'll bring you on for a new campaign next month. Congrats.”",
          name: "Repeat client",
          meta: "Beauty niche",
        },
        {
          category: "Performance",
          caption:
            "“Rafa, the video you produced was great for our campaigns! It felt less like an ad and more like community, what works organically tends to work paid too. It's a timeless video and I'll keep using it a lot.”",
          name: "Fernanda Carneiro",
          meta: "Paid Traffic Manager, Peça Rara",
        },
        {
          category: "Alignment",
          caption:
            "“We loooove your work so much! ✨ The content turned out amazing and you really captured the idea we wanted to convey, making it feel very natural and full of your own personality. On top of that, you were super attentive throughout the whole process and always kept to the deadlines 🌸 We're so happy with the result and the partnership. We'll definitely want to work together again! It was a pleasure having you with us 💜”",
          name: "Geovana",
          meta: "Content Manager, Bloomie Wellness",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently asked",
      title: "Frequently asked questions",
      items: [
        {
          question: "How can I use the content?",
          answer:
            "The content can be used on social media, paid traffic (ads), catalogs, websites, e-commerces, marketplaces...",
        },
        {
          question: "For how long?",
          answer:
            "Lifetime use for social media, and a few months for paid traffic use, to be agreed based on the campaign.",
        },
        {
          question: "Is there exclusivity?",
          answer:
            "To guarantee exclusivity in your niche, an extra conversation/investment is required.",
        },
        {
          question: "What's the turnaround time?",
          answer:
            "Content is delivered within 7 days after the product arrives at my home.",
        },
        {
          question: "Are you also a creator mentor?",
          answer:
            "Yes! Besides working with brands, I'm a creator mentor: I teach creators who are just starting out how to turn content into paid partnerships through my 1:1 mentoring. Message me on WhatsApp to learn more.",
        },
      ],
    },
    whyUgc: {
      eyebrow: "About UGC",
      title: "Why invest in UGC now",
      paragraph:
        "User Generated Content (UGC) is content created by real people (videos, photos and reviews) instead of traditional ads. It's authentic, creative, and increases consumer trust and engagement.",
      stats: [
        "Authentic content that builds trust",
        "Up to 7x more sales than traditional advertising",
        "Improves brand SEO",
        "Efficient content outsourcing, no need for an in-house team",
      ],
    },
    contact: {
      title: "Let's transform your brand.",
      subtitle: "Tell me what your brand needs, I'll get back with a proposal.",
      fields: {
        name: "Your name",
        brand: "Brand",
        email: "Email",
        whatsapp: "WhatsApp",
        budget: "Budget range",
        budgetPlaceholder: "Select a range",
        message: "Message",
        messagePlaceholder:
          "Tell me a bit about the campaign, product and desired timeline.",
      },
      submit: "Send message",
      submitting: "Sending...",
      successMessage: "Got your message! I'll get back to you soon.",
      validationError: "Please fill in at least name, email and message.",
      submitError: "Couldn't send right now. Please try again shortly.",
    },
    footer: {
      rights: "All rights reserved.",
      admin: "Admin area",
    },
    popup: {
      eyebrow: "Request a quote",
      title: "Let's create content that",
      titleHighlight: "gets results?",
      subtitle: "Tell me quickly what you need.",
      fields: {
        name: "Your name",
        brand: "Brand name",
        email: "email@company.com",
        message: "Campaign goal, timeline, references",
      },
      submit: "Request a quote",
      successMessage: "Got your message! I'll get back to you soon.",
    },
  },
};
