# Guia do seu portfólio, Júlia ✨

Oi, Júlia! Este guia mostra, passo a passo, como colocar o seu portfólio no ar e como mudar
o que quiser depois, só conversando com o Claude.

**Resumo de como funciona:**

1. O arquivo **portfolio-julia.zip** que você recebeu é o "código" do site. Ele não abre
   sozinho como um site: é preciso publicá-lo uma vez.
2. Você vai guardar esse código no **GitHub**, que é como um Google Drive para sites.
3. A **Vercel** pega o código do GitHub e transforma num site com endereço na internet.
4. O **Claude Code** (o Claude que mexe em código) faz as mudanças no seu site, a seu pedido.
   Toda vez que uma mudança é aprovada, a Vercel atualiza o site sozinha.

A configuração inicial leva uns 30 a 40 minutos, e você só faz uma vez. Depois disso, mudar
o site é só conversar com o Claude.

---

## O que você vai precisar

| O quê | Para quê | Quanto custa |
|---|---|---|
| Conta no **GitHub** (github.com) | Guardar o código do site | Grátis |
| Conta na **Vercel** (vercel.com) | Colocar o site no ar | Grátis (plano Hobby) |
| Plano pago do **Claude** (Pro ou Max) | Usar o Claude Code para mudar o site | Assinatura do Claude |
| Conta no **YouTube** | Hospedar os vídeos do portfólio | Grátis |
| **Domínio** próprio (opcional) | Ter um endereço como juliailidia.com.br | Cerca de R$ 40 por ano |

> 💡 Use o mesmo e-mail em todas as contas para facilitar.

---

## Passo 1: Descompacte o arquivo

1. Baixe o **portfolio-julia.zip** no **computador**. Essa parte inicial é bem mais fácil no
   computador do que no celular.
2. Clique duas vezes no arquivo para descompactar. Vai aparecer uma pasta chamada
   **portfolio-julia**.
3. Abra a pasta. Dentro dela tem arquivos como `package.json`, `README.md` e as pastas `src`
   e `public`.

---

## Passo 2: Coloque o site no GitHub

1. Entre em **github.com** e crie uma conta (botão **Sign up**).
2. Já logada, clique no **+** no canto superior direito e depois em **New repository**.
3. Em **Repository name**, escreva: `portfolio-julia`
4. Pode deixar como **Private** (só você vê o código; o site continua público).
5. Clique em **Create repository**.
6. Na página que abrir, clique no link **uploading an existing file**.
7. Abra a pasta **portfolio-julia** no seu computador, selecione **tudo o que está dentro
   dela** (no Mac: Cmd + A; no Windows: Ctrl + A) e **arraste para a página do GitHub**.
    - ⚠️ Arraste o **conteúdo** da pasta, e não a pasta em si. No GitHub, o arquivo
     `package.json` tem que aparecer logo na primeira lista, e não dentro de outra pasta.
8. Espere carregar tudo e clique em **Commit changes**.

---

## Passo 3: Coloque o site no ar com a Vercel

1. Entre em **vercel.com** e clique em **Sign Up**.
2. Escolha o plano **Hobby** e entre com **Continue with GitHub**, autorizando o acesso.
3. Clique em **Add New… → Project**.
4. Na lista, encontre **portfolio-julia** e clique em **Import**.
    - Se ele não aparecer, clique no link para ajustar as permissões do GitHub e dê acesso a
     esse repositório.
5. Não precisa mudar nada: a Vercel reconhece sozinha que é um site Next.js.
   Clique em **Deploy**.
6. Espere uns 2 minutos. Vai aparecer uma tela de parabéns com o link do seu site, algo como
   **portfolio-julia.vercel.app**. 🎉

Abra o link no celular e confira. O seu site já está no ar e você já pode mandar esse link
para as marcas.

---

## Passo 4 (opcional): Tenha o seu próprio domínio

Um domínio é o endereço "bonito" do site, como **juliailidia.com.br**.

**Comprar o domínio:**

1. Entre em **registro.br** (é onde se compram domínios .com.br) e faça um cadastro com o
   seu CPF.
2. Pesquise o nome que você quer (ex.: `juliailidia`) e, se estiver livre, faça a compra.
   Custa cerca de R$ 40 por ano.

**Ligar o domínio ao site:**

1. Na **Vercel**, abra o projeto **portfolio-julia** → **Settings** → **Domains**.
2. Digite o seu domínio (ex.: `juliailidia.com.br`) e clique em **Add**.
3. A Vercel vai mostrar o que precisa ser configurado. O jeito mais simples é trocar os
   **servidores DNS** do domínio no registro.br:
    - No **registro.br**, entre no painel do seu domínio, procure a opção de
     **alterar servidores DNS** e coloque:
        - `ns1.vercel-dns.com`
        - `ns2.vercel-dns.com`
    - Se a Vercel mostrar outras instruções, siga as da Vercel.
4. Espere. Pode levar de alguns minutos até 24 a 48 horas para o domínio começar a funcionar.
   Quando estiver tudo certo, a Vercel mostra um ✅ ao lado do domínio.
5. Depois, peça ao Claude: *"Meu domínio agora é juliailidia.com.br, atualiza no site."*

---

## Passo 5: Conecte o Claude Code ao seu site

1. Entre em **claude.ai/code** (ou abra o app do Claude e vá em **Code**).
2. Conecte a sua conta do **GitHub** quando o Claude pedir.
3. Escolha o repositório **portfolio-julia** e comece uma conversa.
4. Na primeira conversa, mande:

> Oi! Esse é o meu site de portfólio. Lê o arquivo CLAUDE.md e me explica, de um jeito
> simples, como o meu site está organizado e o que ainda falta eu preencher.

O arquivo **CLAUDE.md** já está no seu projeto e explica para o Claude onde fica cada coisa
do site. Então você não precisa saber nada de programação: é só pedir.

### Como uma mudança vai para o ar

1. Você pede a mudança ao Claude.
2. O Claude faz a mudança. Peça para ele **abrir um pull request** (é a "proposta de mudança").
3. A Vercel cria automaticamente um **link de prévia** com a mudança. O link aparece no pull
   request, no GitHub. Abra e confira se ficou do jeito que você queria.
4. Se gostou, clique em **Merge pull request** no GitHub (ou peça ao Claude para fazer o
   merge). Em uns 2 minutos o site oficial é atualizado.

Se não gostou, é só dizer ao Claude o que quer diferente, antes de publicar.

---

## Passo 6: Como mudar as coisas no site

Fale com o Claude como se falasse com uma pessoa. Alguns exemplos:

**Textos**

- *"Troca a frase do topo para 'Verdade que vende'. Atualiza a versão em inglês também."*
- *"No Sobre mim, troca o texto entre colchetes por esta curiosidade: …"*
- *"Meu prazo de entrega é de 7 dias úteis e o prazo expresso é de 3 dias. Atualiza no site e
  nas perguntas frequentes."*
- *"Eu emito nota fiscal como MEI. Coloca isso no site."*

**Depoimentos e marcas**

- *"Adiciona este depoimento da marca X: '…' – Nome, cargo, empresa."*
- *"Fechei meu primeiro trabalho com a marca Y! Adiciona a logo dela nas marcas atendidas."*
  (mande a logo junto)

**Números e métricas** (quando você tiver)

- *"Mostra de novo as métricas do Instagram com estes números: …"* (mande o print do painel)

**Visual**

- *"Muda a ordem das seções: coloca o portfólio logo depois do topo."*
- *"Esconde a seção de perguntas frequentes por enquanto."*

**Dicas**

- Peça **uma coisa de cada vez**. Fica mais fácil conferir.
- Sempre confira no **link de prévia** antes de publicar.
- Se algo ficar estranho, peça: *"Desfaz a última mudança."*

---

## Passo 7: Como adicionar um vídeo novo

**1. Suba o vídeo no YouTube como "Não listado":**

1. No app do YouTube, toque no **+** e escolha **Enviar um vídeo**. Pode ser como Short.
2. Na tela de detalhes, em **Visibilidade**, escolha **Não listado**.
    - "Não listado" = só quem tem o link vê. O vídeo não aparece no seu canal nem na busca.
    - ⚠️ **Não** escolha "Privado": vídeo privado não toca no site.
3. Publique, toque em **Compartilhar** e depois em **Copiar link**.

**2. Mande para o Claude neste formato:**

> Adiciona esse vídeo no portfólio:
>
> - Link: https://youtube.com/shorts/…
> - Categoria: UGC *(ou Influenciadora)*
> - Nicho: Skincare *(Maquiagem, Moda, Alimentação, Decoração…)*
> - Marca: …
> - Título: …

**Outros pedidos úteis:**

- *"Tira o vídeo da Cotih do portfólio."*
- *"Coloca o vídeo do espelho como primeiro da lista."*
- *"Os 3 vídeos de decoração são da marca X. Atualiza."*

---

## Passo 8: Como trocar ou adicionar fotos

1. Na conversa com o Claude, **anexe a foto** (clipe 📎 ou arraste a imagem para a conversa).
2. Diga onde ela vai:
    - *"Usa essa foto na seção Estúdio."*
    - *"Troca a foto de capa por essa."*
    - *"Usa essa foto só na seção de Contato."*
    - *"Adiciona essas fotos na seção de bastidores."*

**Dicas de foto:** vertical, boa luz, boa resolução (a foto original do celular, sem
compressão do WhatsApp).

**Se o Claude disser que não conseguiu salvar a foto:** suba pelo GitHub. Abra o repositório
**portfolio-julia** → pasta **public** → pasta **images** → **Add file** → **Upload files**.
Use exatamente o nome do arquivo que vai substituir:

| Arquivo | Onde aparece |
|---|---|
| `foto-capa.jpg` | Topo do site (foto em arco) |
| `about.jpg` | Sobre mim e Contato |
| `portrait-2.jpg` | Estúdio |

---

## O que ainda falta preencher no seu site

- [ ] Foto do **estúdio** (seu cantinho de gravação)
- [ ] Marca e produto dos **3 vídeos de decoração**
- [ ] **Prazo de entrega** padrão e expresso
- [ ] Se você **emite nota fiscal**
- [ ] **Prazo de uso de imagem** (redes sociais e anúncios), para as perguntas frequentes
- [ ] Uma **curiosidade** ou parte da sua história (Sobre mim)
- [ ] Por que o seu público **confia nas suas indicações** (seção Como influenciadora)
- [ ] Quais **formatos de UGC** você produz (tutorial, review, rotina, storytelling…)
- [ ] **Depoimentos** de marcas, quando tiver
- [ ] **Domínio** próprio (opcional)

Tudo o que ainda está entre **[colchetes]** no site é algo que falta preencher. Você pode
pedir ao Claude: *"Me lista tudo o que ainda está entre colchetes no site."*

---

## Se algo der errado

| Problema | O que fazer |
|---|---|
| A Vercel mostrou erro (**Failed**) | Copie a mensagem de erro e mande para o Claude: *"O deploy na Vercel deu esse erro, pode corrigir?"* |
| A mudança não apareceu no site | Confira se você clicou em **Merge**. Espere 2 minutos e abra o site numa aba anônima. |
| O domínio não abre | Pode levar até 48 horas. Confira na Vercel (Settings → Domains) se aparece algum aviso. |
| O Claude mudou algo que você não queria | *"Desfaz a última mudança."* |
| Não sabe por onde começar | *"Me explica o que eu posso mudar no meu site."* |

Qualquer dúvida, é só perguntar ao Claude. Ele foi preparado para te ajudar com este site. 💛
