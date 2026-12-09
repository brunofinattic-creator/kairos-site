// Portuguese (the default language). Every page here has an English twin in en.mjs with the
// same key, the same section ids and the same {tokens}; build.mjs checks it.
// Prices, founding slots, Paddle and videos come from site.config.json.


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
      '<strong>Cole</strong> no Kairos → Configurações (Settings) → Conta (Account)',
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
      copyDone: 'Chave copiada. Agora cole no Kairos → Configurações (Settings) → Conta (Account).',
      copyFailed: 'Não deu para copiar automaticamente. Selecione a chave e aperte Ctrl+C.',
      saved: 'Chave salva como kairos-vip-key.txt na sua pasta de downloads.',
      txtTitle: 'Chave de licença Kairos VIP',
      txtHow: 'Para ativar: abra o Kairos → Configurações (Settings) → Conta (Account), cole a chave em "Chave de licença" e clique em Ativar. Funciona em 1 PC por vez (1 troca a cada 30 dias).',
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
<div><dt>{icon:card}Preço</dt><dd><strong>{price:standard}</strong> por 12 meses, em reais. Oferta de fundador: <strong>{price:founding}</strong> no primeiro ano, só para as {slots:foundingSlots} primeiras compras. O checkout mostra o valor final antes de você pagar.</dd></div>
<div><dt>{icon:refresh}Renovação</dt><dd>Nunca automática. Pagamento único; quando terminar, você decide.</dd></div>
<div><dt>{icon:spark}Teste grátis</dt><dd>2 dias de VIP, uma vez por PC e por jogador do Sigma, iniciado no Kairos → Configurações (Settings) → Conta (Account). Precisa de uma luta ranqueada capturada antes, para saber o seu nome de jogador. Sem cartão, sem e-mail.</dd></div>
<div><dt>{icon:pc}PCs</dt><dd>1 PC por vez. Trocar de PC: uma vez a cada 30 dias.</dd></div>
<div><dt>{icon:undo}Reembolso</dt><dd>Direito de arrependimento de 7 dias <span class="pending">PENDING REVIEW</span>. O reembolso integral desativa a chave.</dd></div>
<div><dt>{icon:calendar}Quando terminar</dt><dd>Nada é apagado. As análises ficam bloqueadas; as lutas capturadas com o VIP continuam abertas, com CSV.</dd></div>
<div><dt>{icon:shield}Quem vende</dt><dd>A Paddle (Paddle.com) cuida da cobrança. O Kairos nunca vê o seu cartão.</dd></div>
</dl>
<div class="split">
<div><h2>Grátis, para sempre</h2><ul class="ticks"><li>{icon:check}<span>O navegador inteiro: abas verticais, perfis, modo idle, mosaico</span></li><li>{icon:check}<span>Campos ensinados, avisos, regras e caçadas</span></li><li>{icon:check}<span>Captura de lutas e o resumo das últimas 20</span></li></ul></div>
<div class="vip-side"><h2>O VIP adiciona</h2><ul class="ticks"><li>{icon:spark}<span>Relatórios completos com Veredito e medidas justas</span></li><li>{icon:spark}<span>Scout, adversários, Meu time e comparar lutas</span></li><li>{icon:spark}<span>Todas as lutas, não só as últimas 20, e exportar CSV</span></li></ul></div>
</div>
<p class="note">Leia os <a href="{page:terms}">termos</a>, a <a href="{page:privacy}">privacidade</a> e o <a href="{page:refunds}">reembolso</a> (rascunhos em revisão). O suporte é na comunidade do Discord.</p>`,
  slip: `<div class="slip">
<p class="slip-label" id="key-label">{icon:key}Sua chave de licença</p>
<output id="vip-key" class="key" aria-labelledby="key-label"></output>
<div class="slip-actions"><button class="btn" id="copy-key" type="button">Copiar chave</button><button class="btn ghost" id="save-key" type="button">{icon:download}Baixar como .txt</button></div>
<p class="msg" id="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="callout warn" data-mail="off">{icon:lock}<p><strong>Aparece só uma vez e não vai por e-mail.</strong> Copie ou baixe agora: se fechar esta página, você perde a chave.</p></div>
<div class="callout" data-mail="on" hidden>{icon:check}<p>Também mandamos a chave para o seu e-mail. Guarde mesmo assim: esta página mostra a chave só uma vez.</p></div>`,
  openKairos: `<section class="open-kairos" aria-labelledby="open-kairos"><h2 id="open-kairos">Agora abra o Kairos</h2>
<ol><li>No Kairos, clique em <strong>Configurações (Settings)</strong>, a engrenagem, e abra <strong>Conta (Account)</strong>.</li><li>Cole a chave em <strong>Chave de licença</strong> e clique em <strong>Ativar</strong>.</li></ol>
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
<p>{icon:swords}<span><strong>Captura de lutas</strong> e resumo das 20 lutas mais recentes.</span></p>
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
<header class="section-head"><p class="kicker">Grátis e VIP</p><h2>O que muda com o VIP</h2><p>O navegador inteiro é grátis. O VIP abre as análises da Central de Batalhas.</p></header>
<div class="table-wrap" tabindex="0" role="region" aria-label="Tabela Grátis e VIP">
<table class="compare">
<thead><tr><th scope="col">Recurso</th><th scope="col">Grátis</th><th scope="col">VIP</th></tr></thead>
<tbody>
<tr class="group"><th scope="rowgroup" colspan="3">Navegador</th></tr>
<tr><th scope="row">Abas verticais, perfis isolados, modo idle, mosaico</th>${yes}${yes}</tr>
<tr><th scope="row">Painéis laterais, senhas, modo jogo, gerenciador de tarefas</th>${yes}${yes}</tr>
<tr><th scope="row">Campos ensinados, cronômetros, avisos, regras e caçadas</th>${yes}${yes}</tr>
<tr class="group"><th scope="rowgroup" colspan="3">Central de Batalhas (Sigma Project)</th></tr>
<tr><th scope="row">Captura de lutas<small>sempre, de graça</small></th>${yes}${yes}</tr>
<tr><th scope="row">Resumo da tela de resultado</th><td><span class="txt">20 lutas mais recentes</span></td><td><span class="txt">todas</span></td></tr>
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
<div class="prices">
<div class="plan featured">
<span class="ribbon">Oferta de fundador</span>
<h3>Kairos VIP · primeiro ano</h3>
<p class="amount">{price:founding}</p>
<p class="per">pelos primeiros 12 meses</p>
<p class="slots">{icon:spark}Restam {slots:foundingLeft} de {slots:foundingSlots} vagas</p>
<ul>
<li>{icon:check}<span>Só para as {slots:foundingSlots} primeiras compras pagas</span></li>
<li>{icon:check}<span>Desconto do primeiro ano; não é vitalício</span></li>
<li>{icon:check}<span>Depois de 12 meses, a renovação sai pelo preço normal do dia</span></li>
</ul>
</div>
<div class="plan">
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
<p class="note">O contador de vagas é atualizado à mão. Preços em reais (BRL); o valor final aparece no checkout antes de você pagar. <a href="{page:refunds}">Reembolso</a> · <a href="{page:terms}">Termos</a></p>
</div>
</div>
</section>

<section class="section" id="licence">
<div class="wrap">
<header class="section-head"><p class="kicker">Licença</p><h2>Como a licença funciona</h2><p>Sem conta, sem senha: uma chave de licença, guardada no seu PC.</p></header>
<div class="cards">
<div class="card"><h3>{icon:key}Chave de licença</h3><p>Depois do pagamento, a chave aparece na página da compra. Cole-a em Configurações (Settings) → Conta (Account) no Kairos. Guarde a chave e o recibo da Paddle.</p></div>
<div class="card"><h3>{icon:pc}1 PC por vez</h3><p>Trocou de PC? Clique em <strong>Desativar neste PC</strong>, ou só ative a chave no novo: o antigo é desativado automaticamente. 1 troca a cada 30 dias.</p></div>
<div class="card"><h3>{icon:offline}Sem internet</h3><p>O Kairos confere a licença ao abrir e uma vez por dia. Sem conexão, o VIP continua por até 7 dias.</p></div>
<div class="card wide"><h3>{icon:calendar}Quando o VIP vence</h3><p>As análises do VIP ficam bloqueadas, mas <strong>nada é apagado</strong>. As lutas capturadas enquanto o VIP estava ativo continuam abertas por completo, com CSV, para sempre. Lutas novas continuam sendo guardadas e aparecem completas se você renovar. O navegador continua grátis. O Kairos avisa 30, 7 e 1 dia antes.</p></div>
<div class="card"><h3>{icon:refresh}Renovação manual</h3><p>Nada é cobrado automaticamente. Você renova se quiser, pelo preço publicado no dia.</p></div>
<div class="card"><h3>{icon:undo}Perdeu a chave?</h3><p>Em <a href="{page:recover}">Recuperar a chave</a>, digite o e-mail da compra e receba um link para uma chave nova. A antiga deixa de ativar novos PCs.</p></div>
<div class="card"><h3>{icon:shield}Reembolso em 7 dias <span class="pending">PENDING REVIEW</span></h3><p>Direito de arrependimento de 7 dias. O reembolso integral desativa a licença; suas lutas continuam no PC. <a href="{page:refunds}">Detalhes</a></p></div>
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
<details><summary>Meus dados saem do meu PC?</summary><p>Suas lutas, histórico, senhas, abas e leituras de tela ficam no seu computador, e o Kairos não tem telemetria. Ele só fala com a internet para abrir os sites que você visita, procurar atualizações, conferir a licença VIP (a chave e um código do PC; para o teste grátis, também resumos dos números de série do PC e do seu nome de jogador; nunca suas lutas) e enviar um comentário quando você clica em enviar. Veja a <a href="{page:privacy}">privacidade</a>.</p></details>
<details><summary>Funciona sem internet?</summary><p>A leitura de tela e o OCR rodam no seu PC, sem nuvem nem serviço pago. O VIP confere a licença ao abrir e uma vez por dia, e funciona até 7 dias sem conexão. Os jogos, claro, precisam de internet.</p></details>
<details><summary>Preciso pagar para usar o navegador?</summary><p>Não. Navegador, perfis, modo idle, mosaico, campos ensinados, avisos e captura de lutas são grátis para sempre. O VIP é só para as análises da Central de Batalhas.</p></details>
<details><summary>Posso testar o VIP antes?</summary><p>Sim: um teste grátis de 2 dias, uma vez por PC e por jogador do Sigma. Capture uma luta ranqueada, depois abra Configurações (Settings) → Conta (Account) no Kairos e comece o teste. Não precisa de cartão nem de e-mail.</p></details>
<details><summary>O VIP renova sozinho?</summary><p>Não. É um pagamento único por 12 meses. No fim você escolhe se renova, pelo preço publicado no dia. A oferta de fundador vale só para o primeiro ano.</p></details>
<details><summary>O que acontece quando o VIP vence?</summary><p>As análises ficam bloqueadas até você renovar, mas nada é apagado. As lutas capturadas enquanto o VIP estava ativo continuam abertas por completo, com CSV. O navegador e a captura continuam funcionando.</p></details>
<details><summary>Posso usar em dois PCs?</summary><p>Um PC por vez. Para trocar, desative no PC antigo ou só ative a chave no novo (1 troca a cada 30 dias).</p></details>
<details><summary>Perdi minha chave. E agora?</summary><p>Em <a href="{page:recover}">Recuperar a chave</a> (ou “Perdeu sua chave?” em Configurações (Settings) → Conta (Account)), informe o e-mail da compra e o código da transação (txn_…) do recibo da Paddle: a chave nova aparece na hora. A antiga deixa de ativar novos PCs; o PC já ativado continua funcionando.</p></details>
<details><summary>Posso pedir reembolso?</summary><p>Sim: 7 dias de direito de arrependimento a partir da compra <span class="pending">PENDING REVIEW</span>. O reembolso integral desativa a licença e não mexe nas suas lutas. Veja <a href="{page:refunds}">reembolso</a>.</p></details>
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
<p class="lead">12 meses de análises da Central de Batalhas, pagamento único, sem renovação automática.</p>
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
<p>Para assuntos privados (pagamento, reembolso, privacidade): <span class="ph">[e-mail de contato a definir]</span>. Pagamentos e recibos também podem ser tratados direto com a Paddle, pelo link do recibo.</p>`,
    },

    terms: {
      file: 'termos.html',
      nav: 'Termos de uso',
      title: 'Termos de uso (rascunho)',
      description: 'Rascunho dos termos de uso do Kairos e do Kairos VIP, em revisão jurídica.',
      draft: true,
      body: `<h1>Termos de uso</h1>
<p class="note">Rascunho de dezembro de 2026. Os trechos <span class="ph">[entre colchetes]</span> ainda serão preenchidos.</p>
<h2>1. Quem oferece o Kairos</h2><p>O Kairos é um projeto pessoal e independente de <span class="ph">[nome do responsável a preencher]</span>. Contato: <a href="{page:contact}">Contato</a>. O Kairos não é afiliado a nenhum jogo.</p>
<h2>2. O navegador</h2><p>O navegador Kairos é grátis. Ele é oferecido como está e pode ter falhas; mantenha cópias do que for importante.</p>
<h2>3. Jogos</h2><p>O Kairos não clica, não digita e não joga por você: ele só lê o que o jogo mostra. Cada jogo tem as próprias regras, inclusive sobre várias contas; cumpri-las é responsabilidade sua. O Kairos depende do que cada jogo mostra na tela, e uma mudança no jogo pode deixar recursos fora do ar até serem corrigidos.</p>
<h2>4. Kairos VIP</h2>
<ul><li>O VIP libera as análises da Central de Batalhas descritas na <a href="index.html#compare">tabela Grátis e VIP</a>, por 12 meses a partir da confirmação do pagamento.</li><li>É um pagamento único. Não há renovação automática: renovar é uma nova compra, pelo preço publicado no dia. Renovar antes do fim soma 12 meses ao tempo que falta.</li><li>Oferta de fundador: {price:founding} pelos primeiros 12 meses, só para as {slots:foundingSlots} primeiras compras pagas. Não é vitalícia e não garante desconto na renovação.</li><li>Não prometemos recursos futuros. O VIP dá acesso ao que está descrito no momento da compra.</li><li>O teste grátis (2 dias, uma vez por PC e por jogador) e as chaves de amigo (3 a 7 dias, dadas pelo Kairos) não podem ser renovados, estendidos nem trocados de PC, e terminam sozinhos.</li></ul>
<h2>5. Licença</h2><ul><li>A chave de licença é pessoal e funciona em 1 PC por vez, com 1 troca a cada 30 dias.</li><li>É proibido revender, compartilhar ou publicar a chave, ou contornar o licenciamento. Uma licença usada assim pode ser desativada <span class="ph">[procedimento a definir]</span>.</li></ul>
<h2>6. Vencimento e reembolso</h2><p>Quando o VIP vence, as análises ficam bloqueadas e nada é apagado: as lutas capturadas enquanto o VIP estava ativo continuam abertas por completo, com CSV. Um reembolso integral ou um estorno desativa a licença (um reembolso parcial mantém o VIP); os dados no seu PC não são tocados. Veja a <a href="{page:refunds}">política de reembolso</a>.</p>
<h2>7. Pagamento</h2><p>O processo de compra é conduzido pela nossa revendedora on-line Paddle.com. A Paddle.com Market Limited é a Merchant of Record (vendedora oficial) de todos os pedidos e cuida da cobrança, dos recibos, dos impostos e dos reembolsos. Os <a href="https://www.paddle.com/legal/checkout-buyer-terms" rel="noopener">termos da Paddle para compradores</a> também se aplicam à compra.</p>
<h2>8. Suporte</h2><p>O suporte é só pela comunidade no Discord. Não há suporte individual, prazo de resposta, ajuda privada de instalação nem desenvolvimento sob encomenda.</p>
<h2>9. Responsabilidade</h2><p>Nos limites da lei, não respondemos por perdas indiretas, como perda de progresso em jogos. Seus direitos de consumidor continuam valendo.</p>
<h2>10. Mudanças e lei aplicável</h2><p>Mudanças importantes serão avisadas aqui e no Kairos. Uma mudança de preço não afeta o período já pago. Lei aplicável e foro: <span class="ph">[a definir com assessoria jurídica]</span>, sem prejuízo das regras de proteção do consumidor do seu país.</p>`,
    },

    privacy: {
      file: 'privacidade.html',
      nav: 'Privacidade',
      title: 'Política de privacidade (rascunho)',
      description: 'Rascunho: o que o Kairos guarda, onde e por quê (LGPD e GDPR).',
      draft: true,
      body: `<h1>Privacidade</h1>
<p class="lead">Os dados do seu jogo ficam no seu computador. O Kairos não tem telemetria.</p>
<h2>O que fica só no seu computador</h2><p>Abas, histórico, senhas, cookies, perfis, jogos salvos, cronômetros, leituras de tela, caçadas e lutas. A leitura de tela (incluindo o OCR) roda no seu PC.</p>
<h2>O que o servidor do Kairos guarda, se você usar o VIP (compra, teste ou chave de amigo)</h2>
<table><tr><th>Dado</th><th>Para quê</th></tr>
<tr><td>Um resumo criptográfico da chave de licença (nunca a chave em si)</td><td>Reconhecer sua licença</td></tr>
<tr><td>Um resumo criptográfico do e-mail da compra, lido da Paddle (apagado 12 meses depois que a licença termina ou é reembolsada)</td><td>Enviar o link de recuperação da chave</td></tr>
<tr><td>Códigos da transação e do cliente na Paddle, valor, moeda, datas e situação (paga, reembolsada, estornada)</td><td>Liberar, renovar ou desativar o VIP</td></tr>
<tr><td>Um código do PC: um resumo criptográfico com chave do identificador da instalação do Windows e, para o teste grátis, dos números de série da BIOS, da placa-mãe e do disco (nunca os números em si); datas de ativação e trocas de PC; o nome do PC se você deixar o Kairos enviá-lo</td><td>Limite de 1 PC por vez e de 1 troca em 30 dias; o teste grátis uma vez por PC</td></tr>
<tr><td>Se você começar o teste grátis: um resumo criptográfico com chave dos nomes de jogador do Sigma das suas lutas ranqueadas (nunca os nomes em si) e um resumo do seu endereço de rede</td><td>O teste grátis uma vez por jogador; detectar abuso por scripts</td></tr>
<tr><td>Pedidos de compra feitos neste site (só o resumo de um segredo que fica no seu navegador) e, por 7 dias, a chave criptografada para a página da compra</td><td>Mostrar a chave só para quem pagou</td></tr></table>
<p>Nenhum dado de cartão passa pelo Kairos. A Paddle é a revendedora e trata os dados de pagamento conforme a política de privacidade dela.</p>
<h2>Outras coisas que chegam ao servidor</h2>
<ul><li><strong>Comentários</strong> que você enviar, com diagnóstico e captura só se você marcar. Tudo é mostrado antes de enviar e repassado a um canal privado no Discord.</li><li><strong>Pedidos de jogos e votos</strong> neste site (o voto guarda um resumo do endereço de rede).</li></ul>
<h2>Outros serviços</h2><p>O servidor roda na Cloudflare; as atualizações e o botão de download vêm do GitHub; a página de compra carrega o Paddle.js da Paddle. Este site não usa cookies de rastreamento; ele guarda só sua escolha de idioma no navegador.</p>
<h2>Seus direitos (LGPD e GDPR)</h2><p>Você pode pedir acesso, correção, cópia ou exclusão dos seus dados pelo <a href="{page:contact}">contato</a>. Base legal: execução do contrato (licença VIP) e seu consentimento (comentários). Prazo de guarda: <span class="ph">[a definir, incluindo o que a lei fiscal exige]</span>.</p>
<p>Responsável: <span class="ph">[nome ou empresa a preencher]</span>. Contato: <span class="ph">[e-mail a definir]</span>.</p>`,
    },

    refunds: {
      file: 'reembolso.html',
      nav: 'Reembolso',
      title: 'Política de reembolso (rascunho)',
      description: 'Rascunho: 7 dias de direito de arrependimento para o Kairos VIP.',
      draft: true,
      body: `<h1>Reembolso</h1>
<p class="lead">7 dias de direito de arrependimento <span class="pending">PENDING REVIEW</span></p>
<p>Se não ficar satisfeito, peça o reembolso integral em até 7 dias da compra ou da renovação. Não precisa justificar.</p>
<h2>Como pedir</h2><p>Pelo link do recibo que a Paddle mandou por e-mail, ou pelo <a href="{page:contact}">contato</a> com o código da transação (txn_…). O valor volta pelo mesmo meio de pagamento, no prazo do seu banco ou operadora.</p>
<h2>O que acontece depois</h2><ul><li>A licença é desativada quando a Paddle confirma um reembolso integral. Um reembolso parcial mantém o VIP.</li><li>Nada é apagado do seu PC: suas lutas e o navegador continuam lá.</li><li>Um estorno pelo cartão (chargeback) tem o mesmo efeito.</li></ul>
<h2>Depois de 7 dias</h2><p><span class="ph">[a definir com assessoria jurídica e com as regras da Paddle]</span></p>
<p class="note">Esta política não reduz nenhum direito que a lei de consumo do seu país garante.</p>`,
    },
  },
}
