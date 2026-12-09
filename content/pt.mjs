// Portuguese (the default language). Every page here has an English twin in en.mjs with the
// same key, the same section ids and the same {tokens}; build.mjs checks it.
// The price, contact e-mail, Paddle and videos come from site.config.json.


const yes = '<td class="yes">{icon:check}<span class="sr">incluído</span></td>'
const no = '<td class="no">{icon:dash}<span class="sr">não incluído</span></td>'

export default {
  lang: 'pt-BR',
  strings: {
    other: 'English',
    otherShort: 'EN',
    skip: 'Pular para o conteúdo',
    navLabel: 'Principal',
    footLabel: 'Páginas do site',
    downloadShort: 'Baixar',
    footer: 'Um navegador feito por um jogador, para a comunidade. Não é afiliado a nenhum jogo.',
    fine: 'O processo de compra é conduzido pela nossa revendedora on-line Paddle.com. A Paddle.com Market Limited é a Merchant of Record (vendedora oficial) de todos os pedidos e cuida da cobrança, dos recibos, dos impostos e dos reembolsos. O Kairos é um projeto pessoal e independente.',
    draft: 'RASCUNHO — revisão jurídica pendente. Este texto ainda não foi revisado, não tem validade legal e pode mudar antes do lançamento.',
    draftTag: 'rascunho',
    shotSoon: 'Captura em breve',
    videoSoon: 'Em breve',
    videoPlay: 'Assistir',
    discordSoon: 'O convite do Discord será publicado aqui em breve.',
    discordJoin: 'Entrar no Discord',
    sandbox: 'Ambiente de teste (sandbox da Paddle): nenhum valor real é cobrado.',
    journeyLabel: 'Como ter o Kairos VIP',
    journeyInvite: '<strong>Abra</strong> seu convite',
    journey: [
      '<strong>Pague</strong> neste site',
      '<strong>Copie</strong> sua chave',
      '<strong>Cole</strong> no Kairos: <strong>Ativar código</strong>, no pé da barra lateral',
    ],
    js: {
      latest: 'Versão {version} · Windows 10 e 11',
      formSoon: 'O formulário abre em breve. Enquanto isso, peça no Discord.',
      formSent: 'Pedido recebido. Obrigado!',
      formError: 'Não deu para enviar agora. Tente de novo mais tarde.',
      vote: 'Votar',
      voted: 'Votado',
      votes: 'votos',
      vote1: 'voto',
      checkoutOpening: 'Abrindo o checkout seguro…',
      offline: 'Sem conexão com a internet. Verifique sua conexão e tente de novo.',
      refused: 'O servidor recusou este pedido. Recarregue a página e tente de novo; se continuar, peça ajuda no Discord do Kairos.',
      checkoutMaybePaid: 'Se você já pagou, sua chave aparece aqui em instantes. Se não, clique em Continuar para o pagamento.',
      serverDown: 'Não foi possível falar com o servidor do Kairos. Se a sua internet estiver funcionando, o servidor pode estar fora do ar: tente de novo em alguns minutos.',
      checkoutUnavailable: 'As compras estão fechadas agora e nada foi cobrado. Tente mais tarde ou pergunte no Discord.',
      checkoutPaddle: 'A janela de pagamento não carregou. Desligue bloqueadores de anúncio ou de scripts nesta página e tente de novo.',
      checkoutRenewUnknown: 'Não encontramos a licença para renovar. Você pode comprar uma chave nova.',
      checkoutRevoked: 'Esta licença foi reembolsada e não pode ser renovada. Você pode comprar uma chave nova.',
      busy: 'Tentativas demais desta conexão. Espere uma hora e tente de novo.',
      checkoutSlow: 'A Paddle ainda não confirmou o pagamento. Deixe esta página aberta: sua chave aparece aqui assim que confirmar.',
      checkoutRetrying: 'A conexão caiu durante a confirmação. Tentando de novo…',
      until: 'até {date}',
      copy: 'Copiar chave',
      copied: 'Copiada!',
      copyDone: 'Chave copiada. Agora, no Kairos, clique em Ativar código no pé da barra lateral e cole.',
      copyFailed: 'Não deu para copiar automaticamente. Selecione a chave e aperte Ctrl+C.',
      saved: 'Chave salva como kairos-vip-key.txt na sua pasta de downloads.',
      txtTitle: 'Chave de licença Kairos VIP',
      txtHow: 'Para ativar: no Kairos, clique em "Ativar código" no pé da barra lateral (abre Configurações → Conta), cole a chave e clique em Ativar. Funciona em 1 PC por vez (1 troca a cada 30 dias).',
      txtLost: 'Perdeu? Receba uma chave nova em {url} com o e-mail da compra e o código da transação do recibo da Paddle.',
      txtPrivate: 'Guarde este arquivo só para você: quem tiver a chave pode usar o seu VIP.',
      recoverSending: 'Enviando…',
      recoverSent: 'Se houver uma compra do Kairos VIP com esse e-mail, um link está a caminho. Ele funciona uma vez, por 30 minutos. Confira também o spam.',
      recoverMailOff: 'O envio de e-mails ainda não está ativado, então nenhum link vai chegar. Use o recibo da Paddle logo abaixo.',
      recoverTest: 'Modo de teste: nenhum e-mail é enviado. Se houver uma compra do VIP com esse e-mail, o link aparece na janela do servidor.',
      recoverBadEmail: 'Esse e-mail parece incompleto. Confira e tente de novo.',
      recoverBadTxn: 'O código da transação começa com txn_. Copie do e-mail de recibo da Paddle.',
      recoverLinkGone: 'Este link expirou ou já foi usado (cada link funciona uma vez, por 30 minutos). Peça outro abaixo.',
      recoverNotFound: 'Nenhuma compra tem esse e-mail e esse código de transação. Confira os dois no recibo da Paddle (o e-mail com que você pagou).',
      recoverByEmail: 'A recuperação por e-mail está ativada: use o formulário de e-mail acima.',
      inviteGone: 'Este convite já foi aberto ou expirou. Peça um novo a quem enviou.',
    },
  },
  nav: [
    ['Recursos', '{page:index}#features'],
    ['Kairos VIP', '{page:index}#vip'],
    ['Preços', '{page:index}#pricing'],
    ['Perguntas', '{page:index}#faq'],
  ],
  footerNav: ['download', 'changelog', 'games', 'creators', 'contact', 'terms', 'privacy', 'refunds'],

  // The checkout page's middle part: one version without a Paddle token, one with.
  checkoutClosed: `<div class="callout">{icon:lock}<p><strong>As compras ainda não estão abertas.</strong> Primeiro vem um beta pequeno; quando as vendas abrirem, o aviso sai no Discord. Nada é cobrado hoje.</p></div>
{facts}`,
  checkoutOpen: `{sandbox}<div id="checkout" class="checkout">
<div data-state="start">
<div data-mode="buy">{facts}</div>
<div data-mode="renew" hidden><div class="callout">{icon:refresh}<p><strong>Renovação:</strong> mais 12 meses para a sua licença atual, somados ao fim dela (ou a partir de hoje, se já terminou). A chave continua a mesma; depois de pagar, clique em <strong>Verificar agora</strong> no Kairos → Configurações (Settings) → Conta (Account).</p></div></div>
<div class="pay-row"><button class="btn btn-lg" id="pay" type="button">{icon:lock}Continuar para o pagamento</button><p class="msg" id="pay-status" role="status" aria-live="polite"></p></div>
<p class="note">O checkout seguro da Paddle abre por cima desta página. Sua chave aparece <strong>aqui</strong> logo depois do pagamento.</p>
</div>
<div data-state="waiting" hidden><div class="callout">{icon:refresh}<p><strong>Confirmando o pagamento…</strong> Normalmente leva alguns segundos. Não feche esta página.</p></div><p class="msg" id="wait-status" role="status" aria-live="polite"></p></div>
<div data-state="key" hidden><div class="callout ok">{icon:check}<p><strong>Pagamento confirmado. Obrigado!</strong></p></div>
{slip}
{open-kairos}</div>
<div data-state="renewed" hidden><div class="callout ok">{icon:check}<p><strong>Renovação confirmada. Obrigado!</strong> Seu VIP agora vale até <span id="renewed-until"></span>. No Kairos, abra Configurações (Settings) → Conta (Account) e clique em <strong>Verificar agora</strong>.</p></div></div>
<div data-state="gone" hidden><div class="callout">{icon:key}<p><strong>Pagamento confirmado.</strong> A chave não pode mais ser mostrada aqui (já foi mostrada em outra aba, passaram 7 dias ou ela foi trocada). Receba uma chave nova em <a href="{page:recover}">Recuperar a chave</a>.</p></div></div>
<div data-state="failed" hidden><div class="callout">{icon:lock}<p><strong>O pagamento não foi concluído.</strong> Nada foi cobrado por este pedido.</p></div><p><button class="btn" id="pay-again" type="button">Tentar de novo</button></p></div>
<noscript><p class="callout">{icon:lock}O pagamento precisa de JavaScript ligado nesta página.</p></noscript>
</div>`,
  // Home pricing ({sales}): closed until a Paddle token is set.
  salesClosed: `<div class="callout">{icon:lock}<p><strong>As vendas ainda não abriram.</strong> Primeiro vem um beta com poucos jogadores. Quando abrirem, a compra é feita aqui no site, pelo checkout da Paddle, e a chave aparece na tela logo depois do pagamento. O aviso sai no Discord. <a href="{page:buy}">Como funciona a compra</a></p></div>`,
  salesOpen: `<div class="actions"><a class="btn btn-lg" href="{page:buy}">{icon:lock}Comprar o Kairos VIP</a></div><p class="note">Você paga aqui no site, pelo checkout da Paddle, e a chave aparece na tela logo depois do pagamento.</p>`,
  // Shared by the buy, recover and invite pages ({facts}, {slip}, {open-kairos}).
  facts: `<dl class="facts">
<div><dt>{icon:card}Preço</dt><dd><strong>{price:standard}</strong> por 12 meses, em reais. O checkout mostra o valor final antes de você pagar.</dd></div>
<div><dt>{icon:refresh}Renovação</dt><dd>Nunca automática. Pagamento único; quando terminar, você decide.</dd></div>
<div><dt>{icon:spark}Teste grátis</dt><dd>2 dias de VIP, uma vez por PC e por jogador do Sigma, iniciado no Kairos → Configurações (Settings) → Conta (Account). Precisa de uma luta ranqueada capturada antes, para saber o seu nome de jogador. Sem cartão, sem e-mail.</dd></div>
<div><dt>{icon:pc}PCs</dt><dd>1 PC por vez. Trocar de PC: uma vez a cada 30 dias.</dd></div>
<div><dt>{icon:undo}Reembolso</dt><dd>Garantia de 30 dias, pedida direto ao Paddle em <a href="https://paddle.net" rel="noopener">paddle.net</a>. O reembolso total desativa a chave; um reembolso parcial mantém o VIP.</dd></div>
<div><dt>{icon:calendar}Quando terminar</dt><dd>Nada é apagado. A Central de Batalhas fica bloqueada; a captura continua guardando suas lutas, e tudo volta a abrir quando você renova.</dd></div>
<div><dt>{icon:shield}Quem vende</dt><dd>Feito por Bruno Cesar Finatti, pessoa física, na Irlanda. A Paddle.com é a revendedora oficial e cuida da cobrança. O Kairos nunca vê o seu cartão.</dd></div>
</dl>
<div class="split">
<div><h2>Grátis, para sempre</h2><ul class="ticks"><li>{icon:check}<span>O navegador inteiro: abas verticais, perfis, modo idle, mosaico</span></li><li>{icon:check}<span>Campos ensinados, avisos, regras e caçadas</span></li><li>{icon:check}<span>Captura de lutas em segundo plano: tudo fica salvo para quando você tiver o VIP</span></li></ul></div>
<div class="vip-side"><h2>O VIP abre</h2><ul class="ticks"><li>{icon:spark}<span>A Central de Batalhas inteira: lista de lutas e relatórios completos com Veredito</span></li><li>{icon:spark}<span>Scout, adversários, Meu time, Testar mudança e comparar lutas</span></li><li>{icon:spark}<span>Todo o histórico já capturado, inclusive de antes da compra, e exportar CSV</span></li></ul></div>
</div>
<p class="note">Leia os <a href="{page:terms}">termos</a>, a <a href="{page:privacy}">privacidade</a> e o <a href="{page:refunds}">reembolso</a> O suporte é na comunidade do Discord.</p>`,
  slip: `<div class="slip">
<p class="slip-label" id="key-label">{icon:key}Sua chave de licença</p>
<output id="vip-key" class="key" aria-labelledby="key-label"></output>
<div class="slip-actions"><button class="btn" id="copy-key" type="button">Copiar chave</button><button class="btn ghost" id="save-key" type="button">{icon:download}Baixar como .txt</button></div>
<p class="msg" id="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="callout warn" data-mail="off">{icon:lock}<p><strong>Aparece só uma vez e não vai por e-mail.</strong> Copie ou baixe agora: se fechar esta página, você perde a chave.</p></div>
<div class="callout" data-mail="on" hidden>{icon:check}<p>Também mandamos a chave para o seu e-mail. Guarde mesmo assim: esta página mostra a chave só uma vez.</p></div>`,
  openKairos: `<section class="open-kairos" aria-labelledby="open-kairos"><h2 id="open-kairos">Agora abra o Kairos</h2>
<ol><li>No Kairos, clique em <strong>Ativar código</strong>, no pé da barra lateral. Ele abre Configurações → Conta no campo da chave.</li><li>Cole a chave e clique em <strong>Ativar</strong>.</li></ol>
<p class="note">Ainda não tem o Kairos? <a href="{page:download}">Baixe aqui</a>, grátis para Windows 10 e 11, e depois cole a chave.</p></section>`,

  pages: {
    index: {
      file: 'index.html',
      layout: 'home',
      nav: 'Início',
      title: 'Kairos: o navegador para quem joga idle e jogos de navegador',
      description:
        'Navegador grátis para Windows: abas verticais, várias contas lado a lado, jogos que não dormem e avisos lidos da tela. Kairos VIP: relatórios de batalha do Sigma Project.',
      body: `<section class="hero">
<div class="wrap hero-grid">
<div class="hero-copy">
<p class="eyebrow">{icon:windows}Navegador grátis para Windows</p>
<h1>Seu jogo continua rodando. <span class="hl">Você olha quando importa.</span></h1>
<p class="lead">O Kairos é um navegador feito por um jogador de Sigma Project para quem joga idle e jogos de navegador: abas verticais, várias contas lado a lado e abas de jogo que nunca dormem em segundo plano.</p>
<div class="actions"><a class="btn btn-lg" href="{releases}" data-download>{icon:download}Baixar grátis</a><a class="btn btn-lg ghost" href="#vip">Conhecer o Kairos VIP</a></div>
<p class="meta"><span data-version>Windows 10 e 11</span> · grátis para sempre · sem conta</p>
<p class="trust">{icon:shield}<span><strong>Não é bot:</strong> o Kairos só lê o que o jogo mostra. Ele nunca clica, digita ou joga por você.</span></p>
</div>
<div class="hero-art">
<div class="window">
<div class="chrome" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="body">
<div class="rail" aria-hidden="true"><b>JOGOS</b><span class="game on">Sigma · conta 1</span><span class="game">Sigma · conta 2</span><span>Batalhas</span><b>ABAS</b><span>Discord</span><span>Wiki</span><span>Notícias</span></div>
<div class="page">{shot:home|Início da Central de Batalhas: resultado da última luta, pontuação da semana e oponentes mais perigosos|eager}</div>
</div>
</div>
<p class="window-note">Central de Batalhas com dados de teste.</p>
</div>
</div>
</section>

<section class="section" id="features">
<div class="wrap">
<header class="section-head"><p class="kicker">Grátis, para sempre</p><h2>Um navegador que entende jogo de navegador</h2><p>Tudo nesta parte é grátis e continua grátis: sem limite de tempo, sem anúncio.</p></header>
<div class="features">
<article class="feature">{shot:tabs|Abas verticais com os jogos em cartões no topo}<div class="ft"><h3>{icon:tabs}Abas verticais</h3><p>As abas ficam numa coluna à esquerda. Seus jogos viram cartões no topo, com miniatura ao vivo e um sinal verde, amarelo ou vermelho para cada cliente.</p></div></article>
<article class="feature">{shot:profiles|Duas contas do mesmo jogo em perfis separados}<div class="ft"><h3>{icon:users}Várias contas, isoladas</h3><p>Cada perfil tem a própria sessão, com cookies e logins separados. Duas contas do mesmo jogo ficam abertas lado a lado, sem uma derrubar a outra.</p></div></article>
<article class="feature">{shot:idle|Jogo rodando com o Kairos minimizado}<div class="ft"><h3>{icon:moon}Modo idle</h3><p>Abas de jogo rodam em velocidade total em segundo plano, minimizadas ou na bandeja. As outras podem dormir para economizar memória.</p></div></article>
<article class="feature">{shot:mosaic|Quatro abas de jogo em mosaico 2×2}<div class="ft"><h3>{icon:grid}Mosaico</h3><p>Duas ou quatro abas na mesma janela (1×2 ou 2×2), cada uma com o próprio foco e som. Ideal para acompanhar várias contas.</p></div></article>
<article class="feature">{shot:fields|Uma caixa desenhada sobre um cronômetro do jogo}<div class="ft"><h3>{icon:timer}Campos ensinados e avisos</h3><p>Desenhe uma caixa sobre um cronômetro ou número do jogo. O Kairos lê (do texto da página ou com OCR no seu PC) e avisa quando acaba, sobe ou para de mudar.</p></div></article>
<article class="feature">{shot:panels|Discord aberto no painel lateral ao lado do jogo}<div class="ft"><h3>{icon:panel}Painéis laterais</h3><p>WhatsApp, Discord ou qualquer site num painel à direita do jogo, com contador de mensagens e resposta rápida pelas bolhas.</p></div></article>
</div>
<div class="also">
<h3>Também grátis</h3>
<p>{icon:key}<span><strong>Senhas</strong> criptografadas pelo Windows; preenche só quando você pede, nunca em jogos.</span></p>
<p>{icon:bell}<span><strong>Modo jogo:</strong> enquanto você joga outra coisa em tela cheia, os avisos esperam e chegam num resumo.</span></p>
<p>{icon:chart}<span><strong>Caçadas:</strong> histórico com XP e lucro por hora, do jeito que o jogo mostra.</span></p>
<p>{icon:target}<span><strong>Regras:</strong> quando algo aparece na tela, avisar, tocar um som ou mostrar a aba.</span></p>
<p>{icon:swords}<span><strong>Captura de lutas</strong> em segundo plano: tudo fica salvo, pronto para o VIP.</span></p>
<p>{icon:pc}<span><strong>Gerenciador de tarefas</strong> com memória e CPU de cada aba.</span></p>
</div>
</div>
</section>

<section class="section vip" id="vip">
<div class="wrap">
<header class="section-head"><p class="kicker">{icon:spark}Kairos VIP · para jogadores do Sigma Project</p><h2>O que você aprende de cada luta</h2><p>A Central de Batalhas guarda cada luta de arena a partir da tela de resultado e do Registro do jogo, sem clicar em nada. Com o VIP, cada luta vira um relatório que explica por que você ganhou ou perdeu, e o que testar na próxima.</p></header>

<div class="show">
<div class="shot-frame">{shot:report|Relatório de uma vitória: resumo com destaques dos dois times, Veredito e momentos importantes}</div>
<div><p class="tag-line">Relatório completo</p><h3>Por que você ganhou (ou perdeu)</h3><p>O resumo diz quem foi o MVP, quem foi a maior ameaça e quanto de vida sobrou. O <strong>Veredito</strong> resume a luta em três linhas.</p>
<ul class="ticks"><li>{icon:check}<span><strong>Medidas justas:</strong> HP inimigo tirado por segundo e dano recebido em relação ao próprio HP, que dá para comparar entre oponentes diferentes.</span></li><li>{icon:check}<span><strong>Força do oponente:</strong> HP máximo pelo log e quanto cada golpe dele tirou de você, comparado ao seu time.</span></li><li>{icon:check}<span>Dano, controle, buffs cancelados, cura, linha do tempo e o registro inteiro, para quem gosta de ir a fundo.</span></li></ul></div>
</div>

<div class="show flip">
<div class="shot-frame tall">{shot:scout|Cartão de Scout de um oponente: histórico, força de cada criatura dele e seus melhores contra ele}</div>
<div><p class="tag-line">Scout</p><h3>Saiba contra quem vai lutar, antes de lutar</h3><p>Na tela da Arena, um cartão abre ao lado do jogo: seu histórico com aquele jogador, quão forte é cada criatura do time dele e quais das suas renderam mais contra ele.</p><p>O Kairos só sugere. Quem monta o time é você.</p></div>
</div>

<div class="show">
<div class="shot-frame">{shot:team|Meu time: pontuação ao longo do tempo e médias por batalha de cada membro do time}</div>
<div><p class="tag-line">Meu time</p><h3>Quem carrega, quem sofre, quem sobra</h3><p>Médias por batalha de cada membro: dano causado e recebido, cura, controle, sobrevivência, contra quem rende e contra quem sofre.</p><ul class="ticks"><li>{icon:check}<span>Também por posição (frente e trás), por formação e por golpe.</span></li><li>{icon:check}<span>Sua pontuação ao longo do tempo.</span></li></ul></div>
</div>

<div class="show flip">
<div class="shot-frame">{shot:compare|Comparação de duas lutas, membro a membro}</div>
<div><p class="tag-line">Comparar duas lutas</p><h3>O que mudou de uma luta para a outra</h3><p>Escolha duas lutas e veja a diferença, membro a membro. Contra o mesmo oponente a comparação é completa; contra oponentes diferentes, valem as medidas justas.</p></div>
</div>

<div class="show">
<div class="shot-frame">{shot:history|Histórico com todos os oponentes: vitórias, medidas justas e lutas recentes}</div>
<div><p class="tag-line">Histórico</p><h3>Como você está indo de verdade</h3><p>Todos os oponentes juntos: vitórias, medidas justas e tendências, filtrados por período, resultado e força do oponente, para comparar situações parecidas.</p></div>
</div>

<div class="show flip">
<div class="shot-frame">{shot:opponent|Página de um oponente: time de sempre, quem é perigoso e o que funcionou}</div>
<div><p class="tag-line">Adversários</p><h3>Uma ficha para cada oponente</h3><p>O time de sempre, quem é perigoso, o que costumam fazer e o que funcionou para você.</p></div>
</div>

<div class="extras">
<div class="mini"><h3>{icon:flask}Testar uma mudança</h3><p>Trocou um golpe? Lute em modo teste e compare com as lutas de antes.</p></div>
<div class="mini"><h3>{icon:card}Suas cartas</h3><p>Anote o que a carta mostra no jogo para completar o HP máximo que o log não dá.</p></div>
<div class="mini"><h3>{icon:file}Exportar CSV</h3><p>Leve seus números para a planilha que quiser.</p></div>
</div>
<p class="fineprint">Capturas com dados de teste e nomes fictícios. A Central de Batalhas funciona hoje com o Sigma Project. O Kairos não é afiliado, endossado nem parceiro do Sigma Project. Para o relatório completo, abra o Registro da luta no jogo; sem ele fica o resumo da tela de resultado.</p>
</div>
</section>

<section class="section" id="compare">
<div class="wrap">
<header class="section-head"><p class="kicker">Grátis e VIP</p><h2>O que muda com o VIP</h2><p>O navegador inteiro é grátis. O VIP abre a Central de Batalhas inteira.</p></header>
<div class="table-wrap" tabindex="0" role="region" aria-label="Tabela Grátis e VIP">
<table class="compare">
<thead><tr><th scope="col">Recurso</th><th scope="col">Grátis</th><th scope="col">VIP</th></tr></thead>
<tbody>
<tr class="group"><th scope="rowgroup" colspan="3">Navegador</th></tr>
<tr><th scope="row">Abas verticais, perfis isolados, modo idle, mosaico</th>${yes}${yes}</tr>
<tr><th scope="row">Painéis laterais, senhas, modo jogo, gerenciador de tarefas</th>${yes}${yes}</tr>
<tr><th scope="row">Campos ensinados, cronômetros, avisos, regras e caçadas</th>${yes}${yes}</tr>
<tr class="group"><th scope="rowgroup" colspan="3">Central de Batalhas (Sigma Project)</th></tr>
<tr><th scope="row">Captura de lutas<small>sempre, de graça; tudo fica salvo</small></th>${yes}${yes}</tr>
<tr><th scope="row">Lista de lutas e resumo da tela de resultado</th>${no}${yes}</tr>
<tr><th scope="row">Relatório completo, Veredito e medidas justas</th>${no}${yes}</tr>
<tr><th scope="row">Força do oponente</th>${no}${yes}</tr>
<tr><th scope="row">Scout antes da luta</th>${no}${yes}</tr>
<tr><th scope="row">Adversários e histórico de cada oponente</th>${no}${yes}</tr>
<tr><th scope="row">Meu time: por membro, posição, formação e golpe</th>${no}${yes}</tr>
<tr><th scope="row">Comparar duas lutas</th>${no}${yes}</tr>
<tr><th scope="row">Histórico com todos os oponentes</th>${no}${yes}</tr>
<tr><th scope="row">Testar uma mudança e suas cartas</th>${no}${yes}</tr>
<tr><th scope="row">Exportar CSV</th>${no}${yes}</tr>
<tr class="group"><th scope="rowgroup" colspan="3">Suporte</th></tr>
<tr><th scope="row">Comunidade no Discord<small>sem suporte individual</small></th>${yes}${yes}</tr>
</tbody>
</table>
</div>
</div>
</section>

<section class="section alt" id="pricing">
<div class="wrap">
<header class="section-head"><p class="kicker">Preço</p><h2>Um preço, um ano, sem pegadinha</h2><p>Pagamento único por 12 meses. Nada renova sozinho: no fim, você decide se quer mais um ano.</p></header>
<div class="prices single">
<div class="plan featured">
<h3>Kairos VIP</h3>
<p class="amount">{price:standard}</p>
<p class="per">por 12 meses</p>
<ul>
<li>{icon:check}<span>Pagamento único, sem renovação automática</span></li>
<li>{icon:check}<span>Renove quando quiser, pelo preço publicado no dia</span></li>
<li>{icon:check}<span>Renovar antes do fim soma 12 meses ao que falta</span></li>
</ul>
</div>
</div>
<div class="both">
<p>{icon:pc}<span>1 PC por vez, com troca pelo próprio app</span></p>
<p>{icon:chat}<span>Suporte pela comunidade no Discord</span></p>
<p>{icon:lock}<span>Pagamento pela Paddle; o Kairos nunca vê seu cartão</span></p>
</div>
<div class="howbuy">
{sales}
<p class="note">Preço em reais (BRL); o valor final aparece no checkout antes de você pagar. <a href="{page:refunds}">Reembolso</a> · <a href="{page:terms}">Termos</a></p>
</div>
</div>
</section>

<section class="section" id="licence">
<div class="wrap">
<header class="section-head"><p class="kicker">Licença</p><h2>Como a licença funciona</h2><p>Sem conta, sem senha: uma chave de licença, guardada no seu PC.</p></header>
<div class="cards">
<div class="card"><h3>{icon:key}Chave de licença</h3><p>Depois do pagamento, a chave aparece na página da compra. Cole-a no Kairos com <strong>Ativar código</strong>, no pé da barra lateral. Guarde a chave e o recibo da Paddle.</p></div>
<div class="card"><h3>{icon:pc}1 PC por vez</h3><p>Trocou de PC? Clique em <strong>Desativar neste PC</strong>, ou só ative a chave no novo: o antigo é desativado automaticamente. 1 troca a cada 30 dias.</p></div>
<div class="card"><h3>{icon:offline}Sem internet</h3><p>O Kairos confere a licença ao abrir e uma vez por dia. Sem conexão, o VIP continua por até 14 dias; a partir do 7º dia, o Kairos pede para você conectar.</p></div>
<div class="card wide"><h3>{icon:calendar}Quando o VIP vence</h3><p>A Central de Batalhas fica bloqueada, mas <strong>nada é apagado</strong>. A captura continua guardando suas lutas, e todo o histórico volta a abrir se você renovar. O navegador continua grátis. O Kairos avisa 30, 7 e 1 dia antes.</p></div>
<div class="card"><h3>{icon:refresh}Renovação manual</h3><p>Nada é cobrado automaticamente. Você renova se quiser, pelo preço publicado no dia.</p></div>
<div class="card"><h3>{icon:undo}Perdeu a chave?</h3><p>Em <a href="{page:recover}">Recuperar a chave</a>, digite o e-mail da compra e receba um link para uma chave nova. A antiga deixa de ativar novos PCs.</p></div>
<div class="card"><h3>{icon:shield}Garantia de 30 dias</h3><p>Peça o reembolso ao Paddle em <a href="https://paddle.net" rel="noopener">paddle.net</a>, em até 30 dias. O reembolso total desativa a licença; suas lutas ficam guardadas no PC, bloqueadas até você ter VIP de novo. <a href="{page:refunds}">Detalhes</a></p></div>
<div class="card"><h3>{icon:chat}Suporte na comunidade</h3><p>Dúvidas e problemas no Discord. É um projeto pessoal: não há suporte individual nem prazo de resposta.</p></div>
</div>
</div>
</section>

<section class="section alt" id="videos">
<div class="wrap">
<header class="section-head"><p class="kicker">Vídeos</p><h2>Veja funcionando</h2><p>Vídeos curtos, gravados com dados de teste.</p></header>
<div class="videos">
{video:install|Como instalar|install}
{video:center|Central de Batalhas em 2 minutos|report}
{video:scout|Scout antes da luta|scout}
</div>
</div>
</section>

<section class="section" id="faq">
<div class="wrap">
<header class="section-head"><p class="kicker">Perguntas</p><h2>Perguntas frequentes</h2></header>
<div class="faq">
<details><summary>O Kairos é um bot? Posso ser banido?</summary><p>Não é bot. O Kairos nunca clica, digita ou joga por você: ele só lê o que já está na tela, como você leria. Mesmo assim, cada jogo tem as próprias regras (inclusive sobre várias contas) e quem decide é o jogo. Confira as regras do seu; ninguém pode garantir o que um jogo vai decidir.</p></details>
<details><summary>Meus dados saem do meu PC?</summary><p>Suas lutas, histórico, senhas, abas e leituras de tela ficam no seu computador, e o Kairos não tem telemetria. Ele só fala com a internet para abrir os sites que você visita, procurar atualizações, conferir a licença VIP (a chave e um código do PC; para o teste grátis ou um código de guilda, também resumos dos números de série do PC e do seu nome de jogador, e com um código o próprio nome de jogador; nunca suas lutas) e enviar um comentário quando você clica em enviar. Veja a <a href="{page:privacy}">privacidade</a>.</p></details>
<details><summary>Funciona sem internet?</summary><p>A leitura de tela e o OCR rodam no seu PC, sem nuvem nem serviço pago. O VIP confere a licença ao abrir e uma vez por dia, e funciona até 14 dias sem conexão; a partir do 7º dia, pede para você conectar. Os jogos, claro, precisam de internet.</p></details>
<details><summary>Preciso pagar para usar o navegador?</summary><p>Não. Navegador, perfis, modo idle, mosaico, campos ensinados, avisos e captura de lutas são grátis para sempre. O VIP abre a Central de Batalhas; a captura das lutas continua grátis.</p></details>
<details><summary>Posso testar o VIP antes?</summary><p>Sim: um teste grátis de 2 dias, uma vez por PC e por jogador do Sigma. Capture uma luta ranqueada, depois abra Configurações (Settings) → Conta (Account) no Kairos e comece o teste. Não precisa de cartão nem de e-mail. Usar um código de guilda não gasta o teste: dá para ter os dois.</p></details>
<details><summary>O VIP renova sozinho?</summary><p>Não. É um pagamento único por 12 meses. No fim você escolhe se renova, pelo preço publicado no dia.</p></details>
<details><summary>O que acontece quando o VIP vence?</summary><p>A Central de Batalhas fica bloqueada até você renovar, mas nada é apagado. O navegador e a captura continuam funcionando, e todo o histórico volta a abrir quando você renova.</p></details>
<details><summary>Posso usar em dois PCs?</summary><p>Um PC por vez. Para trocar, desative no PC antigo ou só ative a chave no novo (1 troca a cada 30 dias).</p></details>
<details><summary>Perdi minha chave. E agora?</summary><p>Em <a href="{page:recover}">Recuperar a chave</a> (ou “Perdeu sua chave?” em Configurações (Settings) → Conta (Account)), informe o e-mail da compra e o código da transação (txn_…) do recibo da Paddle: a chave nova aparece na hora. A antiga deixa de ativar novos PCs; o PC já ativado continua funcionando.</p></details>
<details><summary>Posso pedir reembolso?</summary><p>Sim: garantia de 30 dias a partir da compra, pedida direto ao Paddle em <a href="https://paddle.net" rel="noopener">paddle.net</a>. O reembolso total desativa a licença (um parcial mantém o VIP) e não mexe nas suas lutas. Veja <a href="{page:refunds}">reembolso</a>.</p></details>
<details><summary>Como é o pagamento?</summary><p>Pelo checkout da Paddle, a revendedora que vende e cobra o Kairos VIP. Os meios de pagamento disponíveis aparecem no checkout. O Kairos nunca vê os dados do seu cartão.</p></details>
<details><summary>O login com Google não funciona no Kairos</summary><p>O Google recusa login em alguns navegadores que não são o Chrome. O Kairos nunca finge ser o Chrome nem copia cookies de outro navegador, então nem sempre dá. Quando o jogo tiver login por e-mail e senha, use esse; o Kairos explica isso na barra de ferramentas quando acontece.</p></details>
<details><summary>Como funciona o suporte?</summary><p>Só pela comunidade no Discord: dúvidas, bugs e ideias. É um projeto pessoal, então não há suporte individual nem prazo de resposta garantido, inclusive para quem é VIP.</p></details>
</div>
</div>
</section>

<section class="section alt" id="download">
<div class="wrap band">
<div class="get">
<h2>Baixe o Kairos</h2>
<p>Grátis, para Windows 10 e 11. Depois de instalado, ele se atualiza sozinho e só reinicia quando você pedir.</p>
<div class="actions"><a class="btn btn-lg" href="{releases}" data-download>{icon:download}Baixar para Windows</a></div>
<p class="note"><span data-version>Windows 10 e 11</span> · O Windows avisa na primeira instalação: <a href="{page:download}">veja como passar pelo SmartScreen</a>.</p>
</div>
<div id="community">
<h2>Comunidade</h2>
<p>Suporte, bugs, ideias e novidades ficam no Discord. Você também pode mandar um comentário pelo próprio Kairos.</p>
<div class="actions">{discord}</div>
<ul class="links"><li><a href="{page:changelog}">Novidades</a></li><li><a href="{page:games}">Pedir um jogo</a></li><li><a href="{page:creators}">Kit para criadores</a></li></ul>
</div>
</div>
</section>`,
    },

    download: {
      file: 'baixar.html',
      nav: 'Baixar',
      title: 'Baixar o Kairos para Windows',
      description: 'Instalador grátis para Windows 10 e 11.',
      body: `<h1>Baixar o Kairos</h1>
<p class="lead">Grátis, para Windows 10 e 11.</p>
<div class="actions"><a class="btn btn-lg" href="{releases}" data-download>{icon:download}Baixar para Windows</a><a class="btn btn-lg ghost" href="{releases}">Todas as versões</a></div>
<p class="note" data-version>Windows 10 e 11</p>
<h2>O aviso do SmartScreen</h2>
<p>O instalador ainda não tem assinatura digital (um certificado pago), então o Windows avisa na primeira instalação. Clique em <strong>Mais informações</strong> e depois em <strong>Executar assim mesmo</strong>.</p>
<figure><img src="{assets}smartscreen-pt.svg" alt="Ilustração do aviso do SmartScreen: Mais informações e depois Executar assim mesmo" width="720" height="340" loading="lazy"></figure>
<p>Baixe somente por esta página ou pelo repositório oficial de versões. Depois de instalado, o Kairos se atualiza sozinho e só reinicia quando você pedir.</p>
<h2>Primeiros passos</h2>
<ol><li>Abra seu jogo e clique no <strong>+</strong> em JOGOS (ou Ctrl+D) para salvá-lo.</li><li>Para outra conta, crie um perfil em Configurações (Settings) → Perfis e jogos (Profiles &amp; games).</li><li>No cartão do jogo, use “Ensinar um cronômetro ou número” (Teach a timer or number…) para receber avisos.</li><li>Abra a Central de Batalhas pelo item Batalhas na barra lateral.</li></ol>`,
    },

    buy: {
      noindex: true,
      file: 'comprar.html',
      nav: 'Comprar',
      title: 'Comprar o Kairos VIP',
      description: 'Pagamento do Kairos VIP pela Paddle: 12 meses, pagamento único, sem renovação automática.',
      body: `<h1>Comprar o Kairos VIP</h1>
<p class="lead">12 meses da Central de Batalhas, pagamento único, sem renovação automática.</p>
<div data-mode="buy">{journey:1}</div>
{checkout}`,
    },

    recover: {
      noindex: true,
      file: 'recuperar.html',
      nav: 'Recuperar a chave',
      title: 'Recuperar a chave do Kairos VIP',
      description: 'Receba uma chave nova do Kairos VIP com o e-mail da compra.',
      body: `<h1>Recuperar a chave</h1>
<p class="lead">Receba uma chave nova com o e-mail da compra e o código da transação do recibo da Paddle. A chave antiga deixa de funcionar em PCs novos; o PC onde o VIP já está ativo continua com ele.</p>
{journey:2}
<div id="recover" class="checkout">
<div data-state="ask">
<form id="recover-form" class="form" novalidate><label for="recover-email">E-mail da compra</label><input id="recover-email" name="email" type="email" autocomplete="email" required maxlength="254" aria-describedby="recover-status"><button class="btn" type="submit">{icon:undo}Enviar link</button><p class="msg" id="recover-status" role="status" aria-live="polite"></p></form>
<details id="receipt" open><summary>Recuperar com o recibo da Paddle</summary>
<p>Use o e-mail da compra e o código da transação (começa com txn_) do recibo que a Paddle mandou por e-mail.</p>
<form id="receipt-form" class="form" novalidate><label for="receipt-email">E-mail da compra</label><input id="receipt-email" name="email" type="email" autocomplete="email" required maxlength="254"><label for="receipt-txn">Código da transação</label><input id="receipt-txn" name="transactionId" type="text" required maxlength="80" placeholder="txn_…" spellcheck="false" autocomplete="off" aria-describedby="receipt-status"><button class="btn" type="submit">{icon:key}Receber chave nova</button><p class="msg" id="receipt-status" role="status" aria-live="polite"></p></form>
</details>
</div>
<div data-state="confirm" hidden><div class="callout">{icon:key}<p><strong>Quase lá.</strong> Clique para receber sua chave nova. A chave antiga deixa de funcionar em PCs novos; o PC onde o VIP já está ativo continua com ele.</p></div><div class="pay-row"><button class="btn btn-lg" id="recover-confirm" type="button">{icon:key}Receber minha chave nova</button><p class="msg" id="confirm-status" role="status" aria-live="polite"></p></div></div>
<div data-state="key" hidden><div class="callout ok">{icon:check}<p><strong>Pronto.</strong> Esta é a sua chave nova.</p></div>
{slip}
{open-kairos}</div>
<noscript><p class="callout">{icon:lock}Esta página precisa de JavaScript.</p></noscript>
</div>`,
    },

    invite: {
      noindex: true,
      file: 'convite.html',
      nav: 'Convite VIP',
      title: 'Seu convite Kairos VIP',
      description: 'Você ganhou alguns dias de Kairos VIP.',
      body: `<h1>Convite Kairos VIP</h1>
{journey:2|invite}
<div id="invite" class="checkout">
<div data-state="open" hidden><div class="callout">{icon:key}<p><strong>Alguém te deu alguns dias de Kairos VIP.</strong> Este link funciona uma vez: a chave aparece quando você clica, e depois só você a tem.</p></div><div class="pay-row"><button class="btn btn-lg" id="invite-open" type="button">{icon:key}Mostrar minha chave</button><p class="msg" id="invite-status" role="status" aria-live="polite"></p></div></div>
<div data-state="key" hidden><div class="callout ok">{icon:check}<p><strong>Sua chave VIP</strong>, válida <span id="invite-until"></span>.</p></div>
{slip}
{open-kairos}</div>
<div data-state="gone" hidden><div class="callout">{icon:lock}<p id="invite-gone"></p></div></div>
<noscript><p class="callout">{icon:lock}Esta página precisa de JavaScript.</p></noscript>
</div>`,
    },

    changelog: {
      file: 'novidades.html',
      nav: 'Novidades',
      title: 'Novidades por versão',
      description: 'O que mudou em cada versão do Kairos.',
      body: `<h1>Novidades</h1>
<p class="lead">As notas completas de cada versão aparecem no Kairos depois de atualizar.</p>
<h2>0.4.7</h2><ul><li>Relatórios: “← Batalhas” volta para a lista com os filtros que você tinha.</li><li>Mesma criatura nos dois times (mesma espécie e nível) agora fica separada por time em todas as tabelas, no Scout e nos totais.</li><li>Nova seção “Buffs cancelados”: quanto tempo cada buff durou, quem cancelou e o dano com e sem ele.</li><li>Navegador: uma página de pagamento que um jogo abre depois do seu clique abre no navegador padrão do seu sistema. O Kairos só abre o link; nunca clica nem preenche nada.</li></ul>
<h2>0.4.6</h2><ul><li>Bônus de tipo (como Sunny Day) aparecem em “Passivos”, não como buffs.</li><li>Erros sem alvo no log não mostram mais “em ?”.</li></ul>
<h2>0.4.5</h2><ul><li>O trio de frente sugerido pelo Scout diz em que se baseia (tipos, fraquezas e nível).</li><li>Uma caixa ensinada não lê nada quando o elemento não está na tela.</li></ul>
<h2>0.4.4</h2><ul><li>O Registro agora completa a luta certa, e lutas que tinham ficado separadas em duas agora são juntadas.</li><li>Um relatório só com resumo diz o que falta, passo a passo.</li></ul>
<h2>0.4.3</h2><ul><li>Scout com fraquezas do seu trio de frente, melhores golpes e trio sugerido.</li><li>Relatório com “Golpes” e “Quem bateu em quem”.</li><li>Senhas em páginas de login de jogos.</li></ul>
<h2>0.4.2</h2><ul><li>Atualização automática, com canais estável e beta.</li></ul>
<h2>0.4.1</h2><ul><li>Relatórios completos e cartão de Scout antes da luta.</li></ul>
<h2>0.4.0</h2><ul><li>Central de Batalhas: resultado salvo sem clicar, adversários, meu time, testar uma mudança.</li></ul>`,
    },

    games: {
      file: 'jogos.html',
      nav: 'Jogos',
      title: 'Jogos no Kairos',
      description: 'O que funciona em cada jogo e como pedir o seu.',
      body: `<h1>Jogos</h1>
<div class="grid2"><div class="card"><h2>{icon:swords}Sigma Project</h2><p>Suporte completo: idle, avisos, caçadas e Central de Batalhas.</p></div>
<div class="card"><h2>{icon:tabs}Outros jogos de navegador</h2><p>Ferramentas genéricas: modo idle, perfis, cronômetros, leitura de tela e regras.</p></div></div>
<h2>Seu jogo não está aqui? Peça</h2>
<form id="request"><label>Nome do jogo<input name="name" required maxlength="80"></label><label>Endereço<input name="url" type="url" required maxlength="300" placeholder="https://"></label><label>O que você quer que o Kairos faça?<textarea name="wants" rows="4" required maxlength="1000"></textarea></label><button class="btn" type="submit">Enviar pedido</button><p class="note" id="form-status" role="status"></p></form>
<ul class="requests" id="requests"></ul>
<p class="note">Pedir não garante que o jogo será feito; os mais votados vêm primeiro.</p>`,
    },

    creators: {
      file: 'criadores.html',
      nav: 'Criadores',
      title: 'Kit para criadores de conteúdo',
      description: 'Logo, cores e texto para quem vai mostrar o Kairos.',
      body: `<h1>Kit para criadores</h1>
<h2>Logo</h2><p><img src="{assets}logo.svg" alt="Logo do Kairos" width="128" height="128"></p><div class="actions"><a class="btn ghost" href="{assets}logo.svg" download>Baixar o logo (SVG)</a><a class="btn ghost" href="{assets}icon.svg" download>Ícone (SVG)</a></div>
<h2>Cores</h2><p><span class="swatch" style="background:#f5b544;color:#1d1505">#f5b544</span><span class="swatch" style="background:#1e1f22">#1e1f22</span></p>
<h2>Descrição curta</h2><p>“Kairos é um navegador para quem joga no navegador: jogos que não dormem, várias contas, avisos lidos da tela e relatórios de batalha.”</p>
<h2>Regras simples</h2><ul><li>Pode gravar e mostrar o Kairos à vontade.</li><li>Não apresente o Kairos como bot: ele não joga por ninguém.</li><li>Não diga que há parceria oficial com um jogo.</li><li>Esconda nomes de outros jogadores nas suas capturas de tela e vídeos, quando der.</li></ul>`,
    },

    contact: {
      file: 'contato.html',
      nav: 'Contato',
      title: 'Contato',
      description: 'Como falar com o Kairos.',
      body: `<h1>Contato</h1>
<p>O suporte é pela comunidade no Discord, com canais para dúvidas, bugs, sugestões e pedidos de jogos. É um projeto pessoal: não há suporte individual nem prazo de resposta garantido.</p>
<div class="actions">{discord}</div>
<p>No Kairos, você também pode mandar um comentário (com captura e diagnóstico, se quiser) pelo botão de comentários.</p>
<p>Pagamentos, recibos e reembolsos são tratados direto com o Paddle, em <a href="https://paddle.net" rel="noopener">paddle.net</a> ou pelo link do recibo. Pedidos sobre os seus dados: veja a <a href="{page:privacy}">Política de Privacidade</a>.</p>`,
    },

    terms: {
      file: 'termos.html',
      nav: 'Termos de uso',
      title: 'Termos de Uso e Licença VIP',
      description: 'Termos de uso do Kairos e da licença Kairos VIP.',
      body: `<h1>Termos de Uso e Licença VIP</h1>
<p class="note">Última atualização: 9 de dezembro de 2026</p>
<p><strong>1. Quem somos.</strong> O Kairos é um navegador para jogos idle, desenvolvido e vendido por Bruno Cesar Finatti, pessoa física, na Irlanda. Contato: {email}.</p>
<p><strong>2. Aceitação.</strong> Ao baixar, instalar ou usar o Kairos, você concorda com estes termos. Se não concordar, não use o programa.</p>
<p><strong>3. Versão gratuita e VIP.</strong> O Kairos é gratuito. Os recursos VIP exigem uma licença paga. A licença VIP custa R$ 49,90 e vale por 12 meses a partir da compra. Ela não renova automaticamente. Para continuar com o VIP depois de 12 meses, basta comprar uma nova licença.</p>
<p><strong>4. Quem processa o pagamento.</strong> As compras são feitas pelo Paddle.com, que é o revendedor autorizado e o “Merchant of Record” das vendas. O Paddle cobra, emite a nota e cuida dos impostos. A compra também segue os <a href="https://www.paddle.com/legal/checkout-buyer-terms" rel="noopener">Termos do Comprador do Paddle</a>.</p>
<p><strong>5. Teste grátis.</strong> Cada pessoa pode fazer um teste VIP de 2 dias. O teste é limitado a um por computador e um por nome de jogador do Sigma. Resgatar um código de guilda não gasta o teste. Para liberar o teste, a conta do jogo precisa ter pelo menos uma batalha ranqueada registrada no Kairos.</p>
<p><strong>6. Chaves de convite.</strong> Podemos enviar chaves VIP temporárias, de 3 a 7 dias, para testadores convidados. Elas são pessoais, valem uma única vez e não podem ser vendidas.</p>
<p><strong>7. Uso da licença.</strong></p>
<ul><li>Cada licença funciona em 1 computador por vez.</li><li>Você pode transferir a licença para outro computador uma vez a cada 30 dias.</li><li>A chave é pessoal. É proibido compartilhar, revender ou publicar a chave.</li></ul>
<p><strong>8. Verificação online.</strong> O Kairos confirma a licença com nosso servidor a cada 24 horas. Sem internet, o VIP continua funcionando por até 14 dias. A partir do 7º dia, o programa pede para você conectar. Depois de 14 dias sem verificação, o VIP fica bloqueado até a próxima conexão.</p>
<p><strong>9. Cancelamento da licença.</strong> Podemos desativar uma licença se houver:</p>
<ul><li>reembolso total ou estorno (chargeback) da compra;</li><li>compartilhamento ou revenda da chave;</li><li>fraude, inclusive uso de dados falsos para obter testes grátis.</li></ul>
<p>Um reembolso parcial não cancela a licença.</p>
<p><strong>10. Recuperação da chave.</strong> Se perder a chave, você pode recuperá-la pelo e-mail usado na compra, ou pelo e-mail junto com o código da transação (começa com “txn_”).</p>
<p><strong>11. Sem afiliação.</strong> O Kairos é um projeto independente. Ele não é afiliado, patrocinado nem aprovado pelo Sigma ou por qualquer outro jogo que abra. Os nomes de jogos pertencem aos seus donos. Você é responsável por seguir as regras de cada jogo que usar.</p>
<p><strong>12. Seus dados de jogo.</strong> Os registros de batalha ficam salvos no seu computador. Veja a <a href="{page:privacy}">Política de Privacidade</a>.</p>
<p><strong>13. Sem garantia.</strong> O Kairos é fornecido “como está”. Jogos mudam sem aviso, e alguns recursos podem parar de funcionar até sairmos com uma atualização. Seus direitos de consumidor previstos em lei continuam valendo.</p>
<p><strong>14. Limite de responsabilidade.</strong> Na medida permitida pela lei, nossa responsabilidade total fica limitada ao valor que você pagou nos últimos 12 meses.</p>
<p><strong>15. Mudanças.</strong> Podemos atualizar estes termos. Mudanças importantes serão avisadas no site ou no programa antes de valerem.</p>
<p><strong>16. Lei aplicável.</strong> Estes termos seguem a lei da Irlanda, sem tirar os direitos que a lei do seu país dá a você como consumidor.</p>`,
    },

    privacy: {
      file: 'privacidade.html',
      nav: 'Privacidade',
      title: 'Política de Privacidade',
      description: 'O que o Kairos guarda, onde e por quê (GDPR e LGPD).',
      body: `<h1>Política de Privacidade</h1>
<p class="note">Última atualização: 9 de dezembro de 2026</p>
<p>O responsável pelos dados é Bruno Cesar Finatti, pessoa física, na Irlanda. Contato: {email}.</p>
<h2>O que fica só no seu computador</h2>
<p>Os registros de batalha, os times e as configurações do Kairos ficam salvos no seu PC. Esses dados não são enviados para nós.</p>
<h2>O que coletamos e por quê</h2>
<div class="table-wrap" tabindex="0" role="region" aria-label="Dados coletados">
<table>
<thead><tr><th scope="col">Dado</th><th scope="col">Para que serve</th><th scope="col">Base legal (GDPR)</th><th scope="col">Por quanto tempo</th></tr></thead>
<tbody>
<tr><td>E-mail da compra</td><td>Entregar e recuperar a chave VIP, dar suporte</td><td>Execução do contrato</td><td>Até 12 meses depois que a licença acaba ou é reembolsada</td></tr>
<tr><td>Código da transação e status do pagamento (vindos do Paddle)</td><td>Ativar, reembolsar ou cancelar a licença</td><td>Execução do contrato</td><td>Enquanto a licença existir, mais 6 anos (impostos e contestações)</td></tr>
<tr><td>Identificador do computador, guardado como hash (não dá para reverter), e o nome do PC que você escolher (opcional), guardado junto da ativação</td><td>Limitar a licença a 1 PC, o teste grátis a um por PC e cada código de guilda a um uso por PC (separados: usar um código nunca gasta o teste)</td><td>Interesse legítimo (prevenção de fraude)</td><td>Enquanto a ativação existir; os hashes do teste grátis e dos códigos de guilda, até 12 meses depois que esse teste ou o VIP do código acaba</td></tr>
<tr><td>Nome do jogador no Sigma, guardado como hash</td><td>Limitar o teste grátis a um por jogador e cada código de guilda a um uso por jogador (separados: usar um código nunca gasta o teste)</td><td>Interesse legítimo (prevenção de fraude)</td><td>Até 12 meses depois que o teste ou o VIP do código acaba</td></tr>
<tr><td>Código de guilda usado, nome do jogador no Sigma (em texto) e nome do PC, se você deu um</td><td>Mostrar ao administrador quem usou cada código e permitir revogar um uso</td><td>Interesse legítimo (prevenção de fraude e suporte)</td><td>Até 12 meses depois que o VIP do código acaba</td></tr>
<tr><td>Endereço IP, guardado só como hash ou por pouco tempo</td><td>Bloquear abuso automatizado (limite de pedidos)</td><td>Interesse legítimo (segurança)</td><td>Em limites de pedidos: até 48 horas. Junto de um teste grátis ou do uso de um código de guilda: 30 dias. No registro de segurança do painel de administração: 2 anos.</td></tr>
<tr><td>E-mail de quem recebe chave de convite</td><td>Enviar o link do convite</td><td>Consentimento / interesse legítimo</td><td>Até 30 dias depois que a chave acaba</td></tr>
<tr><td>Comentário enviado pelo app: texto, versão do Kairos e, se você escolher, captura da janela e diagnóstico</td><td>Responder e corrigir problemas</td><td>Consentimento (você aperta Enviar depois de ver tudo)</td><td>12 meses no nosso servidor; a cópia no nosso canal privado do Discord é apagada quando você pedir</td></tr>
</tbody>
</table>
</div>
<p>Não vendemos dados. Não usamos anúncios nem rastreadores de publicidade.</p>
<h2>Pagamentos</h2>
<p>Os dados do cartão são tratados só pelo Paddle, que é o vendedor oficial da compra. Nós nunca vemos o número do cartão. O Paddle tem a própria <a href="https://www.paddle.com/legal/privacy" rel="noopener">política de privacidade</a>.</p>
<h2>Quem mais trata os dados</h2>
<ul>
<li>Cloudflare: site, servidor de licenças e encaminhamento do e-mail de contato.</li>
<li>Discord: cópias dos comentários enviados pelo app e a comunidade de suporte.</li>
<li>GitHub: downloads e atualizações do app.</li>
<li>Google: a caixa de entrada que recebe o e-mail de contato.</li>
<li>Paddle: pagamentos, quando as vendas abrirem.</li>
</ul>
<h2>Seus direitos</h2>
<p>Você pode pedir acesso, correção, exclusão ou cópia dos seus dados, e também se opor ao uso deles. Basta escrever para {email}. Respondemos em até 30 dias. Excluir os dados pode desativar a licença.</p>
<h2>Reclamações</h2>
<p>Na Irlanda, a autoridade é a Data Protection Commission (<a href="https://www.dataprotection.ie" rel="noopener">dataprotection.ie</a>). No Brasil, a ANPD.</p>
<h2>Idade</h2>
<p>O Kairos não é feito para menores de 16 anos sem autorização dos responsáveis.</p>`,
    },

    refunds: {
      file: 'reembolso.html',
      nav: 'Reembolso',
      title: 'Política de Reembolso',
      description: 'Garantia de 30 dias para o Kairos VIP, pedida pelo Paddle.',
      body: `<h1>Política de Reembolso</h1>
<p class="note">Última atualização: 9 de dezembro de 2026</p>
<p><strong>Garantia de 30 dias.</strong> Se o VIP não servir para você, peça o reembolso em até 30 dias depois da compra e devolvemos o valor total. Não precisa explicar o motivo.</p>
<p><strong>Como pedir.</strong> Peça direto ao Paddle, que processa todos os pagamentos e reembolsos do Kairos, em <a href="https://paddle.net" rel="noopener">paddle.net</a>.</p>
<p><strong>O que acontece depois.</strong></p>
<ul><li>O reembolso volta pela mesma forma de pagamento. O prazo depende do Paddle e do seu banco.</li><li>Um reembolso total desativa a chave VIP.</li><li>Um reembolso parcial, como uma compensação, mantém o VIP ativo.</li></ul>
<p><strong>Depois de 30 dias.</strong> Os pedidos são analisados caso a caso. Sempre devolvemos o valor em caso de cobrança duplicada ou de produto com defeito que não conseguirmos corrigir.</p>
<p><strong>Seus direitos de consumidor continuam valendo.</strong> Esta política não tira nenhum direito que a lei do seu país dá a você.</p>
<p>Esta política funciona junto com a <a href="https://www.paddle.com/legal/refund-policy" rel="noopener">Política de Reembolso do Paddle</a> e os <a href="https://www.paddle.com/legal/checkout-buyer-terms" rel="noopener">Termos do Comprador do Paddle</a>.</p>`,
    },
  },
}
