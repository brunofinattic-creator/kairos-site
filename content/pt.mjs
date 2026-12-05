export default {
  lang: 'pt-BR',
  strings: {
    other: 'English',
    footer: 'Kairos é um navegador independente. Não é afiliado a nenhum jogo.',
    draft: 'Rascunho, revisar antes do lançamento.',
    discordSoon: 'O convite do Discord será publicado aqui em breve.',
    discordJoin: 'Entrar no Discord',
    formSoon: 'O formulário abre em breve. Enquanto isso, peça no Discord.',
    formSent: 'Pedido recebido. Obrigado!',
    formError: 'Não deu para enviar agora. Tente de novo mais tarde.',
    vote: 'Votar',
    voted: 'Votado',
    votes: 'votos',
    latest: 'Baixar o Kairos {version} para Windows',
  },
  nav: ['battle-center', 'features', 'pricing', 'download', 'help'],
  footerNav: ['sigma', 'games', 'changelog', 'creators', 'privacy', 'terms', 'refunds', 'contact'],
  pages: {
    index: {
      nav: 'Início',
      title: 'Kairos: o navegador para jogos de navegador e idle',
      description:
        'Abas verticais, jogos que não dormem, avisos na hora certa e relatórios das suas batalhas. Para Windows.',
      body: `<h1>Seu jogo continua rodando. Você é avisado quando importa.</h1>
<p class="lead">Kairos é um navegador para Windows feito para quem joga idle e jogos de navegador: abas verticais, várias contas lado a lado, jogos que nunca dormem em segundo plano e avisos lidos direto da tela do jogo.</p>
<div class="actions"><a class="btn" href="download.html">Baixar para Windows</a><a class="btn ghost" href="battle-center.html">Conhecer a Central de Batalhas</a></div>
<div class="shot">Captura 1: o Kairos com dois jogos em mosaico</div>
<div class="grid">
<div class="card"><h3>Modo idle</h3><p>Abas marcadas como jogo rodam em velocidade total em segundo plano, minimizadas ou na bandeja. O resto pode dormir e economizar memória.</p></div>
<div class="card"><h3>Várias contas</h3><p>Cada perfil tem sua própria sessão. Duas contas do mesmo jogo, lado a lado.</p></div>
<div class="card"><h3>Conselheiro</h3><p>Você mostra um cronômetro ou número na tela; o Kairos lê e avisa. Ele só lê: nunca clica no jogo.</p></div>
<div class="card"><h3>Modo jogo</h3><p>Jogando outra coisa em tela cheia? Os avisos esperam e chegam em um resumo depois.</p></div>
</div>
<p class="note">Fase beta fechada: tudo está liberado enquanto testamos.</p>`,
    },
    'battle-center': {
      nav: 'Central de Batalhas',
      title: 'Central de Batalhas: relatórios das suas lutas',
      description:
        'Cada batalha salva no seu computador, com relatório, adversários, seu time e testes de mudanças.',
      body: `<h1>Entenda por que ganhou ou perdeu</h1>
<p class="lead">A Central de Batalhas salva cada luta a partir da própria tela do jogo, sem clicar em nada, e transforma o registro em frases simples e números.</p>
<div class="shot">Captura 2: o resumo de uma batalha</div>
<div class="grid">
<div class="card"><h3>Relatório</h3><p>Destaques dos dois times, dano por golpe, controle, buffs, cura e linha do tempo.</p></div>
<div class="card"><h3>Scout antes da luta</h3><p>Na tela da arena, um cartão mostra seu histórico com aquele adversário, ou como você se saiu contra cada criatura do time dele.</p></div>
<div class="card"><h3>Meu time</h3><p>Sua pontuação ao longo do tempo, quem mais bate, quem sobrevive, melhores e piores confrontos.</p></div>
<div class="card"><h3>Testar uma mudança</h3><p>Trocou um golpe? Jogue em modo teste e compare com as lutas de antes.</p></div>
</div>
<div class="shot">Captura 3: o cartão de scout ao lado do jogo</div>
<p>Hoje a Central de Batalhas funciona com o <a href="sigma.html">Sigma Project</a>. Os dados ficam no seu computador.</p>`,
    },
    sigma: {
      nav: 'Sigma Project',
      title: 'Kairos para Sigma Project',
      description:
        'Idle sem travar, várias contas, avisos de boost e relatórios de batalha para quem joga Sigma Project.',
      body: `<h1>Feito para quem joga Sigma Project</h1>
<p class="lead">Deixe a caçada rodando, acompanhe duas contas e veja o relatório de cada luta.</p>
<ul><li>A caçada continua em velocidade total em segundo plano.</li><li>Duas contas ao mesmo tempo, cada uma no seu perfil.</li><li>Avisos quando um boost ou cronômetro que você marcou termina.</li><li>Histórico das caçadas, com XP e lucro por hora como o jogo mostra.</li><li>Relatório de batalha, scout do adversário e testes de time.</li></ul>
<div class="shot">Captura 4: o cartão do jogo com cronômetros</div>
<div class="actions"><a class="btn" href="download.html">Baixar</a></div>
<p class="note">Kairos não é afiliado ao Sigma Project e nunca joga por você: ele só lê o que está na tela.</p>`,
    },
    features: {
      nav: 'Recursos',
      title: 'Recursos do Kairos',
      description: 'Tudo o que o Kairos faz.',
      body: `<h1>Recursos</h1>
<h2>Navegador</h2><ul><li>Abas verticais, várias janelas, mosaico 1×2 e 2×2.</li><li>Paleta de comandos (Ctrl+K), downloads, histórico, zoom por site.</li><li>Gerenciador de senhas criptografado pelo Windows, com importação do Chrome.</li><li>Painéis laterais para WhatsApp, Discord ou qualquer site, com resposta rápida.</li></ul>
<h2>Jogos</h2><ul><li>Cartões com miniatura ao vivo e estado de cada cliente.</li><li>Perfis com sessões separadas e proxy opcional por perfil.</li><li>Avisos de travamento, queda e tela de login.</li><li>Cronômetros que contam mesmo com o Kairos fechado.</li><li>Regras: quando algo acontece na tela, avisar, tocar um som ou mostrar a aba.</li><li>Gerenciador de tarefas com memória e CPU por aba.</li></ul>
<h2>O que o Kairos não faz</h2><p>Nunca clica nem digita em um jogo. Não é um bot.</p>`,
    },
    pricing: {
      nav: 'Preços',
      title: 'Preços: Grátis e Pro',
      description: 'O navegador é grátis para sempre. O Pro aprofunda a Central de Batalhas.',
      body: `<h1>O navegador é grátis. Para sempre.</h1>
<p class="lead">O Kairos Pro aprofunda a Central de Batalhas. Durante o beta, tudo está liberado.</p>
<div class="grid">
<div class="card"><h3>Grátis</h3><div class="price">R$ 0</div><ul><li>Navegador e todos os recursos manuais</li><li>Captura de batalhas</li><li>Resumo da última luta e as 20 últimas batalhas</li><li>Imagem para compartilhar (com marca d’água)</li></ul></div>
<div class="card featured"><h3>Pro mensal</h3><div class="price">R$ 9,90<small>/mês</small></div><ul><li>Relatório detalhado</li><li>Adversários e scout</li><li>Testar uma mudança e tendências do time</li><li>Histórico sem limite e exportação CSV</li><li>Recursos futuros de IA e nuvem</li></ul></div>
<div class="card"><h3>Pro anual</h3><div class="price">R$ 74,90<small>/ano</small></div><p>Tudo do Pro, economizando cerca de 37% sobre o mensal.</p></div>
<div class="card"><h3>Fundadores</h3><div class="price">R$ 59,90<small>/ano</small></div><p>Para as primeiras 200 assinaturas anuais, enquanto a assinatura continuar ativa.</p></div>
</div>
<p><strong>Teste de 14 dias, sem cartão.</strong> Começa na primeira batalha capturada. Indique um amigo: 7 dias a mais para os dois (até 4 por mês).</p>
<p class="note">O pagamento ainda não está aberto. Nada é cobrado hoje.</p>
<h2>Pix e pagamento</h2>
<details><summary>Vou poder pagar com Pix?</summary><p>A intenção é oferecer Pix e Pix Automático, além de cartão e PayPal, pelo nosso parceiro de pagamentos (Paddle). O que estiver disponível no dia do lançamento aparece na tela de pagamento.</p></details>
<details><summary>Pix Automático renova sozinho?</summary><p>Sim: com o Pix Automático você autoriza a cobrança uma vez no seu banco e pode cancelar por lá ou pela sua conta quando quiser.</p></details>
<details><summary>E se eu deixar de assinar?</summary><p>Você volta para o Grátis. Suas batalhas continuam salvas no seu computador.</p></details>`,
    },
    download: {
      nav: 'Baixar',
      title: 'Baixar o Kairos para Windows',
      description: 'Instalador para Windows 10 e 11.',
      body: `<h1>Baixar o Kairos</h1>
<p class="lead">Windows 10 e 11.</p>
<div class="actions"><a class="btn" id="download" href="{releases}">Ver a versão mais recente</a></div>
<h2>O aviso do SmartScreen</h2>
<p>O instalador ainda não tem assinatura digital (um certificado pago), então o Windows avisa na primeira instalação. Clique em <strong>Mais informações</strong> e depois em <strong>Executar assim mesmo</strong>.</p>
<figure><img src="{assets}smartscreen-pt.svg" alt="Ilustração do aviso do SmartScreen: Mais informações e depois Executar assim mesmo" width="720" height="340"></figure>
<p>Baixe somente por esta página ou pelo repositório oficial de versões. Depois de instalado, o Kairos se atualiza sozinho e só reinicia quando você pedir.</p>`,
    },
    games: {
      nav: 'Jogos',
      title: 'Jogos no Kairos',
      description: 'O que funciona em cada jogo e como pedir o seu.',
      body: `<h1>Jogos</h1>
<div class="grid"><div class="card featured"><h3>Sigma Project</h3><p>Suporte completo: idle, avisos, caçadas e Central de Batalhas.</p></div>
<div class="card"><h3>Outros jogos de navegador</h3><p>Ferramentas genéricas: modo idle, perfis, cronômetros, leitura de tela e regras.</p></div></div>
<h2>Seu jogo não está aqui? Peça</h2>
<form id="request"><label>Nome do jogo<input name="name" required maxlength="80"></label><label>Endereço<input name="url" type="url" required maxlength="300" placeholder="https://"></label><label>O que você quer que o Kairos faça?<textarea name="wants" rows="4" required maxlength="1000"></textarea></label><button class="btn" type="submit">Enviar pedido</button><p class="note" id="form-status" role="status"></p></form>
<ul class="requests" id="requests"></ul>`,
    },
    changelog: {
      nav: 'Novidades',
      title: 'Novidades por versão',
      description: 'O que mudou em cada versão do Kairos.',
      body: `<h1>Novidades</h1>
<h2>0.4.2</h2><ul><li>Atualização automática, com canais estável e beta.</li><li>Conta Kairos, teste do Pro e envio de comentários.</li></ul>
<h2>0.4.1</h2><ul><li>Relatórios completos abertos por padrão.</li><li>Cartão de scout antes da luta.</li><li>Correções: lados trocados em um resumo; janela de chave de acesso do Windows abrindo sozinha.</li></ul>
<h2>0.4.0</h2><ul><li>Central de Batalhas: resultado salvo sem clicar, adversários, meu time, testar uma mudança.</li></ul>
<h2>0.3</h2><ul><li>Relatórios de batalha a partir do registro do jogo.</li></ul>`,
    },
    help: {
      nav: 'Ajuda',
      title: 'Ajuda do Kairos',
      description: 'Primeiros passos e perguntas frequentes.',
      body: `<h1>Ajuda</h1>
<h2>Primeiros passos</h2><ol><li>Abra seu jogo e clique no <strong>+</strong> em JOGOS (ou Ctrl+D) para salvá-lo.</li><li>Para outra conta, crie um perfil em Configurações → Perfis e jogos.</li><li>No cartão do jogo, use “Ensinar um cronômetro ou número” para receber avisos.</li><li>Abra a Central de Batalhas pelo item Batalhas na barra lateral.</li></ol>
<h2>Perguntas</h2>
<details><summary>Posso ser banido?</summary><p>O Kairos não envia cliques nem teclas para jogos: ele só lê a tela. Mesmo assim, as regras são de cada jogo; confira as do seu.</p></details>
<details><summary>Minhas batalhas vão para algum servidor?</summary><p>Não. Elas ficam no seu computador. Veja a <a href="privacy.html">privacidade</a>.</p></details>
<details><summary>A batalha apareceu só como resumo</summary><p>Abra o Registro no jogo: a mesma batalha vira um relatório completo.</p></details>
<details><summary>O Google recusa o login</summary><p>O Google bloqueia alguns navegadores. O Kairos nunca finge ser o Chrome; use o login por e-mail do jogo quando houver.</p></details>`,
    },
    creators: {
      nav: 'Criadores',
      title: 'Kit para criadores de conteúdo',
      description: 'Logo, cores e texto para quem vai mostrar o Kairos.',
      body: `<h1>Kit para criadores</h1>
<h2>Logo</h2><p><img src="{assets}logo.svg" alt="Logo do Kairos" width="128" height="128"></p><div class="actions"><a class="btn ghost" href="{assets}logo.svg" download>Baixar o logo (SVG)</a><a class="btn ghost" href="{assets}icon.svg" download>Ícone (SVG)</a></div>
<h2>Cores</h2><p><span class="swatch" style="background:#f5b544;color:#1d1505">#f5b544</span><span class="swatch" style="background:#1e1f22">#1e1f22</span></p>
<h2>Descrição curta</h2><p>“Kairos é um navegador para quem joga no navegador: jogos que não dormem, várias contas, avisos lidos da tela e relatórios de batalha.”</p>
<h2>Regras simples</h2><ul><li>Pode gravar e mostrar o Kairos à vontade.</li><li>Não apresente o Kairos como bot: ele não joga por ninguém.</li><li>Não diga que há parceria oficial com um jogo.</li><li>Esconda nomes de outros jogadores nas suas capturas, quando der.</li></ul>`,
    },
    privacy: {
      nav: 'Privacidade',
      title: 'Política de privacidade',
      description: 'O que o Kairos guarda, onde e por quê (LGPD e GDPR).',
      draft: true,
      body: `<h1>Privacidade</h1>
<p class="lead">Os dados do seu jogo ficam no seu computador.</p>
<h2>O que fica só no seu computador</h2><p>Abas, histórico, senhas, cookies, perfis, jogos salvos, cronômetros, leituras de tela, caçadas e batalhas.</p>
<h2>O que o servidor guarda, se você criar uma conta</h2>
<table><tr><th>Dado</th><th>Para quê</th></tr>
<tr><td>E-mail e, se usar Google, o identificador da conta Google</td><td>Entrar na conta</td></tr>
<tr><td>Um código do aparelho (um resumo criptográfico; não identifica as peças do computador) e o nome que o Windows dá a ele</td><td>Limite de 2 aparelhos e um teste por aparelho</td></tr>
<tr><td>Plano, datas do teste e do acesso, códigos beta usados, código de indicação e quem indicou quem</td><td>Liberar o Pro</td></tr>
<tr><td>Sessões de acesso (somente o resumo da chave) e links de e-mail enviados</td><td>Segurança</td></tr>
<tr><td>Um resumo criptográfico do e-mail e do aparelho que já usaram o teste (fica mesmo se a conta for excluída)</td><td>Um teste por pessoa e aparelho</td></tr>
<tr><td>Comentários que você enviar, com o diagnóstico só se você marcar (a captura de tela é apenas repassada à equipe)</td><td>Corrigir problemas</td></tr>
<tr><td>Pedidos de jogos e votos (o voto guarda um resumo do endereço de rede)</td><td>Escolher o que fazer</td></tr></table>
<p>Quando o pagamento abrir, a Paddle será a vendedora e tratará os dados de pagamento; o Kairos guardará o identificador e a situação da assinatura.</p>
<h2>Comentários</h2><p>Nada é enviado sem você clicar. O diagnóstico é mostrado antes e nunca inclui o conteúdo de páginas, nomes ou senhas.</p>
<h2>Outros serviços</h2><p>O servidor roda na Cloudflare; os e-mails de acesso são enviados por um provedor de e-mail; os comentários são repassados a um canal privado no Discord; as atualizações vêm do GitHub. Este site é hospedado no GitHub Pages, sem cookies de rastreamento.</p>
<h2>Seus direitos (LGPD e GDPR)</h2><p>Você pode pedir acesso, correção, cópia ou exclusão da sua conta pelo contato abaixo. Base legal: execução do contrato (conta e assinatura) e seu consentimento (comentários). Guardamos os dados enquanto a conta existir; comentários por até 12 meses.</p>
<p>Responsável: [nome ou empresa a preencher]. Contato: veja <a href="contact.html">Contato</a>.</p>`,
    },
    terms: {
      nav: 'Termos',
      title: 'Termos de uso',
      description: 'Regras de uso do Kairos.',
      draft: true,
      body: `<h1>Termos de uso</h1>
<h2>O programa</h2><p>O Kairos é fornecido como está, em fase beta. Pode ter falhas; mantenha cópias do que for importante.</p>
<h2>Jogos</h2><p>O Kairos não clica nem digita em jogos. Cada jogo tem as próprias regras, inclusive sobre várias contas; cumpri-las é responsabilidade sua.</p>
<h2>Conta e Pro</h2><p>Uma conta é pessoal e vale em até 2 aparelhos. O Pro dá acesso aos recursos descritos em <a href="pricing.html">Preços</a> enquanto o teste ou a assinatura estiver ativo. Podemos suspender contas usadas para burlar o licenciamento.</p>
<h2>Proibido</h2><p>Revender o acesso, contornar o licenciamento ou usar o Kairos para atacar serviços.</p>
<h2>Responsabilidade</h2><p>Nos limites da lei, não respondemos por perdas indiretas, como perda de progresso em jogos. Seus direitos de consumidor continuam valendo.</p>
<h2>Mudanças e lei aplicável</h2><p>Avisaremos mudanças importantes aqui e no programa. Aplica-se a lei brasileira, sem prejuízo das regras de proteção do consumidor do seu país.</p>`,
    },
    refunds: {
      nav: 'Reembolso',
      title: 'Política de reembolso',
      description: 'Reembolso em até 14 dias.',
      draft: true,
      body: `<h1>Reembolso em 14 dias</h1>
<p>Se não ficar satisfeito, peça reembolso integral em até 14 dias da compra (ou da renovação anual). Não precisa justificar.</p>
<p>Peça pelo <a href="contact.html">contato</a> ou pelo recibo que a Paddle enviar. O valor volta pelo mesmo meio de pagamento, no prazo do seu banco ou operadora. Depois do reembolso a conta volta para o Grátis; suas batalhas continuam no seu computador.</p>
<p>Isso não reduz o direito de arrependimento do Código de Defesa do Consumidor.</p>`,
    },
    contact: {
      nav: 'Contato',
      title: 'Contato',
      description: 'Como falar com a gente.',
      body: `<h1>Contato</h1>
<p>O jeito mais rápido é o Discord, com canais para suporte, bugs, sugestões e pedidos de jogos.</p>
<div class="actions">{discord}</div>
<p>Para assuntos privados (conta, reembolso, privacidade): <strong>[e-mail de contato a definir]</strong>.</p>`,
    },
  },
}
