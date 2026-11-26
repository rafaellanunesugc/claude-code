@AGENTS.md

# Portfólio da Júlia Ilidia — instruções para o Claude

Este é o site de portfólio da Júlia (UGC Creator / Influenciadora). Next.js (App Router) +
TypeScript + Tailwind CSS. Site 100% estático: sem banco de dados, sem login, sem painel admin.
O contato ("Solicitar proposta") abre o WhatsApp com uma mensagem pronta.

A Júlia não é programadora. Fale com ela em português, de forma simples, sem jargão técnico.
Antes de terminar qualquer mudança, rode `npm run build` para garantir que o site continua
funcionando, e explique em poucas linhas o que mudou.

## Onde fica cada coisa

- `src/lib/i18n/translations.ts` — TODOS os textos do site, em português (`pt`) e inglês (`en`).
  Sempre que mudar um texto em português, atualize também a versão em inglês.
  Trechos entre `[colchetes]` ainda são placeholder e precisam de informação da Júlia.
- `src/lib/data/placeholders.ts` — dados do site:
  - `REAL_PORTFOLIO_VIDEOS` — vídeos do portfólio (YouTube "não listado").
  - `BRAND_LOGOS` — logos das marcas atendidas (a seção só aparece com pelo menos uma logo).
  - `PORTFOLIO_PHOTOS` — fotos de bastidores (a seção só aparece com pelo menos uma foto).
  - `SOCIAL_LINKS`, `SOCIAL_HANDLES`, `WHATSAPP_NUMBER` — contatos e redes sociais.
- `src/lib/site.ts` — nome exibido no site e domínio (`SITE_URL`).
- `public/images/` — fotos do site:
  - `foto-capa.jpg` — topo do site (foto em arco)
  - `about.jpg` — seção "Sobre mim" e seção "Contato"
  - `portrait-2.jpg` — seção "Estúdio" (ainda é um placeholder)
- `tailwind.config.ts` — paleta de cores (#2E1A10, #795239, #B0947A, #E1D3C1, #FFFBF4).
- `src/app/layout.tsx` — fontes (Tenor Sans + Cormorant Garamond).
- `src/components/public/` — as seções da página. A ordem delas está em `PageContent.tsx`.

## Como adicionar um vídeo novo

A Júlia sobe o vídeo no YouTube como "Não listado" e manda o link. Para cadastrar:

1. Pegue o ID do link: o trecho depois de `shorts/` ou de `v=`, sem o `?...` do final.
   Ex.: `https://youtube.com/shorts/HLgXwhBlaG8?is=xja1` → `HLgXwhBlaG8`.
2. Adicione um item em `REAL_PORTFOLIO_VIDEOS` com: `id` (único, sem espaços), `category`
   (`"ugc"` ou `"influenciadora"`), `niche` (ex.: "Skincare", "Maquiagem", "Moda",
   "Alimentação", "Decoração"), `youtubeId`, `gradient` (copie de um item existente) e
   `format` (o nome da marca, se ela informar).
3. Adicione o título do vídeo em `portfolio.videoTitles` nas DUAS línguas, usando o mesmo `id`.
4. Se for um nicho novo, adicione a tradução em `portfolio.nicheLabels` (versão `en`).

Se ela não disser a categoria, o nicho ou a marca, pergunte antes de cadastrar.

## Como trocar ou adicionar uma foto

Quando ela mandar uma foto e disser onde usar, salve em `public/images/` com o nome do lugar
certo (ver lista acima), em JPG, com no máximo ~2000px no lado maior. Fotos verticais (3:4)
ficam melhores. Se ela não disser onde a foto vai, pergunte.

## Regras importantes

- Não invente informações sobre a Júlia (números, marcas atendidas, seguidores, depoimentos).
  Se faltar informação, deixe entre `[colchetes]` e avise.
- Hoje o site NÃO mostra "marcas atendidas", seguidores nem métricas, porque ela ainda está
  começando. As métricas estão escondidas em `InfluencerSection.tsx`
  (`SHOW_PLATFORM_METRICS = false`).
- Mantenha o estilo visual: cantos retos, fotos em arco, títulos serifados, sem estrelinhas.
- O site é publicado automaticamente na Vercel sempre que uma mudança entra na branch `main`.
