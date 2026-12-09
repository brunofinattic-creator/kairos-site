// English. Every page mirrors pt.mjs: same keys, same section ids, same {tokens}.


const yes = '<td class="yes">{icon:check}<span class="sr">included</span></td>'
const no = '<td class="no">{icon:dash}<span class="sr">not included</span></td>'

export default {
  lang: 'en',
  strings: {
    other: 'Português',
    otherShort: 'PT',
    skip: 'Skip to content',
    navLabel: 'Main',
    footLabel: 'Site pages',
    downloadShort: 'Download',
    footer: 'A browser made by a player, for the community. Not affiliated with any game.',
    fine: 'Our order process is conducted by our online reseller Paddle.com. Paddle.com Market Limited is the Merchant of Record for all our orders and handles billing, receipts, taxes and refunds. Kairos is a personal, independent project.',
    draft: 'DRAFT — legal review pending. This text has not been reviewed yet, has no legal standing and may change before launch.',
    draftTag: 'draft',
    shotSoon: 'Screenshot coming soon',
    videoSoon: 'Coming soon',
    videoPlay: 'Watch',
    discordSoon: 'The Discord invite will be posted here soon.',
    discordJoin: 'Join the Discord',
    sandbox: 'Test environment (Paddle sandbox): no real money is charged.',
    journeyLabel: 'How to get Kairos VIP',
    journeyInvite: '<strong>Open</strong> your invite',
    journey: [
      '<strong>Pay</strong> on this site',
      '<strong>Copy</strong> your key',
      '<strong>Paste</strong> it in Kairos: <strong>Activate code</strong>, bottom of the sidebar',
    ],
    js: {
      latest: 'Version {version} · Windows 10 and 11',
      formSoon: 'The form opens soon. Meanwhile, ask on Discord.',
      formSent: 'Request received. Thank you!',
      formError: "Couldn't send it right now. Please try again later.",
      vote: 'Vote',
      voted: 'Voted',
      votes: 'votes',
      vote1: 'vote',
      checkoutOpening: 'Opening the secure checkout…',
      offline: 'No internet connection. Check your connection and try again.',
      refused: 'The server refused this request. Reload the page and try again; if it keeps happening, ask in the Kairos Discord.',
      checkoutMaybePaid: 'If you already paid, your key appears here in a moment. If not, click Continue to payment to finish.',
      serverDown: "Couldn't reach the Kairos server. If your internet works, the server may be down: try again in a few minutes.",
      checkoutUnavailable: 'Purchases are closed right now and nothing was charged. Try again later, or ask on Discord.',
      checkoutPaddle: "The payment window didn't load. Turn off ad or script blockers for this page and try again.",
      checkoutRenewUnknown: "We couldn't find the licence to renew. You can buy a new key instead.",
      checkoutRevoked: 'This licence was refunded, so it cannot be renewed. You can buy a new key instead.',
      busy: 'Too many tries from this connection. Wait an hour and try again.',
      checkoutSlow: "Paddle hasn't confirmed the payment yet. Keep this page open: your key appears here as soon as it does.",
      checkoutRetrying: 'Connection lost while confirming. Trying again…',
      until: 'until {date}',
      copy: 'Copy key',
      copied: 'Copied!',
      copyDone: 'Key copied. Now, in Kairos, click Activate code at the bottom of the sidebar and paste it.',
      copyFailed: "Couldn't copy automatically. Select the key and press Ctrl+C.",
      saved: 'Saved as kairos-vip-key.txt in your downloads folder.',
      txtTitle: 'Kairos VIP licence key',
      txtHow: 'To activate: in Kairos, click "Activate code" at the bottom of the sidebar (it opens Settings → Account), paste the key and click Activate. It works on 1 PC at a time (1 move every 30 days).',
      txtLost: 'Lost it? Get a new key at {url} with the e-mail you paid with and the transaction code from Paddle\'s receipt.',
      txtPrivate: 'Keep this file private: anyone with the key can use your VIP.',
      recoverSending: 'Sending…',
      recoverSent: 'If this e-mail bought Kairos VIP, a link is on its way. It works once, for 30 minutes. Check your spam folder too.',
      recoverMailOff: "E-mail sending isn't on yet, so no link will arrive. Use your Paddle receipt below instead.",
      recoverTest: 'Test mode: no e-mail is sent. If this e-mail bought VIP, the link is printed in the server window.',
      recoverBadEmail: 'That e-mail looks incomplete. Check it and try again.',
      recoverBadTxn: 'The transaction code starts with txn_. Copy it from the Paddle receipt e-mail.',
      recoverLinkGone: 'This link has expired or was already used (links work once, for 30 minutes). Ask for a new one below.',
      recoverNotFound: 'No purchase matches this e-mail and this transaction code. Check both against the Paddle receipt (the e-mail you paid with).',
      recoverByEmail: 'E-mail recovery is on: use the e-mail form above instead.',
      inviteGone: 'This invite was already opened or has ended. Ask the person who sent it for a new one.',
    },
  },
  nav: [
    ['Features', '{page:index}#features'],
    ['Kairos VIP', '{page:index}#vip'],
    ['Pricing', '{page:index}#pricing'],
    ['FAQ', '{page:index}#faq'],
  ],
  footerNav: ['download', 'changelog', 'games', 'creators', 'contact', 'terms', 'privacy', 'refunds'],

  checkoutClosed: `<div class="callout">{icon:lock}<p><strong>Purchases are not open yet.</strong> A small beta comes first; when sales open, it is announced on Discord. Nothing is charged today.</p></div>
{facts}`,
  checkoutOpen: `{sandbox}<div id="checkout" class="checkout">
<div data-state="start">
<div data-mode="buy">{facts}</div>
<div data-mode="renew" hidden><div class="callout">{icon:refresh}<p><strong>Renewal:</strong> 12 more months for your current licence, added to its end (or from today if it has ended). Your key stays the same; after paying, click <strong>Check now</strong> in Kairos → Settings → Account.</p></div></div>
<div class="pay-row"><button class="btn btn-lg" id="pay" type="button">{icon:lock}Continue to payment</button><p class="msg" id="pay-status" role="status" aria-live="polite"></p></div>
<p class="note">Paddle's secure checkout opens over this page. Your key shows up <strong>here</strong> right after payment.</p>
</div>
<div data-state="waiting" hidden><div class="callout">{icon:refresh}<p><strong>Confirming the payment…</strong> It usually takes a few seconds. Don't close this page.</p></div><p class="msg" id="wait-status" role="status" aria-live="polite"></p></div>
<div data-state="key" hidden><div class="callout ok">{icon:check}<p><strong>Payment confirmed. Thank you!</strong></p></div>
{slip}
{open-kairos}</div>
<div data-state="renewed" hidden><div class="callout ok">{icon:check}<p><strong>Renewal confirmed. Thank you!</strong> Your VIP now runs <span id="renewed-until"></span>. In Kairos, open Settings → Account and click <strong>Check now</strong>.</p></div></div>
<div data-state="gone" hidden><div class="callout">{icon:key}<p><strong>Payment confirmed.</strong> The key can no longer be shown here (it was already shown in another tab, 7 days passed, or it was replaced). Get a new key in <a href="{page:recover}">Recover your key</a>.</p></div></div>
<div data-state="failed" hidden><div class="callout">{icon:lock}<p><strong>The payment wasn't completed.</strong> Nothing was charged for this order.</p></div><p><button class="btn" id="pay-again" type="button">Try again</button></p></div>
<noscript><p class="callout">{icon:lock}The payment needs JavaScript on this page.</p></noscript>
</div>`,
  // Home pricing ({sales}): closed until a Paddle token is set.
  salesClosed: `<div class="callout">{icon:lock}<p><strong>Sales are not open yet.</strong> A small beta with a few players comes first. When they open, you buy here on the site, with Paddle's checkout, and the key shows on screen right after payment. It will be announced on Discord. <a href="{page:buy}">How buying works</a></p></div>`,
  salesOpen: `<div class="actions"><a class="btn btn-lg" href="{page:buy}">{icon:lock}Buy Kairos VIP</a></div><p class="note">You pay on this site with Paddle's checkout, and the key shows on screen right after payment.</p>`,
  // Shared by the buy, recover and invite pages ({facts}, {slip}, {open-kairos}).
  facts: `<dl class="facts">
<div><dt>{icon:card}Price</dt><dd><strong>{price:standard}</strong> for 12 months, in Brazilian reais. The checkout shows the final amount before you pay.</dd></div>
<div><dt>{icon:refresh}Renewal</dt><dd>Never automatic. One payment; when it ends, you choose.</dd></div>
<div><dt>{icon:spark}Free trial</dt><dd>2 days of VIP, once per PC and per Sigma player, started in Kairos → Settings → Account. It needs one ranked battle captured first, to know your player name. No card, no e-mail.</dd></div>
<div><dt>{icon:pc}PCs</dt><dd>1 PC at a time. Moving to another PC: once every 30 days.</dd></div>
<div><dt>{icon:undo}Refund</dt><dd>30-day guarantee, requested from Paddle at <a href="https://paddle.net" rel="noopener">paddle.net</a>. A full refund turns the key off; a partial refund keeps VIP.</dd></div>
<div><dt>{icon:calendar}When it ends</dt><dd>Nothing is deleted. The Battle Center locks; capture keeps saving your battles, and everything opens again when you renew.</dd></div>
<div><dt>{icon:shield}Seller</dt><dd>Made by Bruno Cesar Finatti, sole trader, Ireland. Paddle.com is the authorised reseller and handles billing. Kairos never sees your card.</dd></div>
</dl>
<div class="split">
<div><h2>Free, forever</h2><ul class="ticks"><li>{icon:check}<span>The whole browser: vertical tabs, profiles, idle mode, mosaic</span></li><li>{icon:check}<span>Taught fields, alerts, rules and hunts</span></li><li>{icon:check}<span>Battle capture in the background: everything is saved for when you get VIP</span></li></ul></div>
<div class="vip-side"><h2>VIP opens</h2><ul class="ticks"><li>{icon:spark}<span>The whole Battle Center: the battle list and full reports with the Verdict</span></li><li>{icon:spark}<span>Scout, opponents, My team, Test a build and comparing battles</span></li><li>{icon:spark}<span>Your whole captured history, from before you bought too, and CSV export</span></li></ul></div>
</div>
<p class="note">Read the <a href="{page:terms}">terms</a>, <a href="{page:privacy}">privacy</a> and <a href="{page:refunds}">refunds</a> Support is in the Discord community.</p>`,
  slip: `<div class="slip">
<p class="slip-label" id="key-label">{icon:key}Your licence key</p>
<output id="vip-key" class="key" aria-labelledby="key-label"></output>
<div class="slip-actions"><button class="btn" id="copy-key" type="button">Copy key</button><button class="btn ghost" id="save-key" type="button">{icon:download}Download as .txt</button></div>
<p class="msg" id="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="callout warn" data-mail="off">{icon:lock}<p><strong>Shown only once, and not e-mailed.</strong> Copy it or download it now: closing this page loses it.</p></div>
<div class="callout" data-mail="on" hidden>{icon:check}<p>We also e-mailed the key to you. Keep it anyway: this page shows it only once.</p></div>`,
  openKairos: `<section class="open-kairos" aria-labelledby="open-kairos"><h2 id="open-kairos">Now open Kairos</h2>
<ol><li>In Kairos, click <strong>Activate code</strong> at the bottom of the sidebar. It opens Settings → Account on the key field.</li><li>Paste the key and click <strong>Activate</strong>.</li></ol>
<p class="note">No Kairos yet? <a href="{page:download}">Download it</a>, free for Windows 10 and 11, then paste the key.</p></section>`,

  pages: {
    index: {
      file: 'index.html',
      layout: 'home',
      nav: 'Home',
      title: 'Kairos: the browser for idle and browser game players',
      description:
        'A free Windows browser: vertical tabs, several accounts side by side, games that never sleep and alerts read from the screen. Kairos VIP: battle reports for Sigma Project.',
      body: `<section class="hero">
<div class="wrap hero-grid">
<div class="hero-copy">
<p class="eyebrow">{icon:windows}Free browser for Windows</p>
<h1>Your game keeps running. <span class="hl">You look when it matters.</span></h1>
<p class="lead">Kairos is a browser made by a Sigma Project player for people who play idle and browser games: vertical tabs, several accounts side by side, and game tabs that never sleep in the background.</p>
<div class="actions"><a class="btn btn-lg" href="{releases}" data-download>{icon:download}Download free</a><a class="btn btn-lg ghost" href="#vip">See Kairos VIP</a></div>
<p class="meta"><span data-version>Windows 10 and 11</span> · free forever · no account</p>
<p class="trust">{icon:shield}<span><strong>Not a bot:</strong> Kairos only reads what the game shows. It never clicks, types or plays for you.</span></p>
</div>
<div class="hero-art">
<div class="window">
<div class="chrome" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="body">
<div class="rail" aria-hidden="true"><b>GAMES</b><span class="game on">Sigma · account 1</span><span class="game">Sigma · account 2</span><span>Battles</span><b>TABS</b><span>Discord</span><span>Wiki</span><span>News</span></div>
<div class="page">{shot:home|Battle Center home: the last battle's result, this week's score and the most dangerous opponents|eager}</div>
</div>
</div>
<p class="window-note">Battle Center with test data, shown in Portuguese.</p>
</div>
</div>
</section>

<section class="section" id="features">
<div class="wrap">
<header class="section-head"><p class="kicker">Free, forever</p><h2>A browser that gets browser games</h2><p>Everything in this part is free and stays free: no time limit, no ads.</p></header>
<div class="features">
<article class="feature">{shot:tabs|Vertical tabs with the games as cards at the top}<div class="ft"><h3>{icon:tabs}Vertical tabs</h3><p>Tabs sit in a column on the left. Your games become cards at the top, with a live thumbnail and a green, yellow or red light for each client.</p></div></article>
<article class="feature">{shot:profiles|Two accounts of the same game in separate profiles}<div class="ft"><h3>{icon:users}Several accounts, isolated</h3><p>Each profile has its own session, with separate cookies and logins. Two accounts of the same game stay open side by side without logging each other out.</p></div></article>
<article class="feature">{shot:idle|A game running with Kairos minimized}<div class="ft"><h3>{icon:moon}Idle mode</h3><p>Game tabs run at full speed in the background, minimized or in the tray. Other tabs can sleep to save memory.</p></div></article>
<article class="feature">{shot:mosaic|Four game tabs in a 2×2 mosaic}<div class="ft"><h3>{icon:grid}Mosaic</h3><p>Two or four tabs in one window (1×2 or 2×2), each with its own focus and sound. Made for keeping an eye on several accounts.</p></div></article>
<article class="feature">{shot:fields|A box drawn over a game timer}<div class="ft"><h3>{icon:timer}Taught fields and alerts</h3><p>Draw a box over a timer or number in the game. Kairos reads it (from the page text, or with OCR on your PC) and tells you when it ends, goes up or stops changing.</p></div></article>
<article class="feature">{shot:panels|Discord open in the side panel next to the game}<div class="ft"><h3>{icon:panel}Side panels</h3><p>WhatsApp, Discord or any site in a panel to the right of the game, with an unread count and quick replies from bubbles.</p></div></article>
</div>
<div class="also">
<h3>Also free</h3>
<p>{icon:key}<span><strong>Passwords</strong> encrypted by Windows; filled only when you ask, never on games.</span></p>
<p>{icon:bell}<span><strong>Game mode:</strong> while you play something else full screen, alerts wait and arrive as one summary.</span></p>
<p>{icon:chart}<span><strong>Hunts:</strong> history with XP and profit per hour, the way the game shows them.</span></p>
<p>{icon:target}<span><strong>Rules:</strong> when something shows up on screen, notify, play a sound or show the tab.</span></p>
<p>{icon:swords}<span><strong>Battle capture</strong> in the background: everything is saved, ready for VIP.</span></p>
<p>{icon:pc}<span><strong>Task manager</strong> with memory and CPU per tab.</span></p>
</div>
</div>
</section>

<section class="section vip" id="vip">
<div class="wrap">
<header class="section-head"><p class="kicker">{icon:spark}Kairos VIP · for Sigma Project players</p><h2>What you learn from each battle</h2><p>The Battle Center keeps every arena battle from the game's result screen and its Registro (battle log), without clicking anything. With VIP, each battle becomes a report that explains why you won or lost, and what to try next time.</p></header>

<div class="show">
<div class="shot-frame">{shot:report|Report of a win: summary with both teams' standouts, the Verdict and key moments}</div>
<div><p class="tag-line">Full report</p><h3>Why you won (or lost)</h3><p>The summary says who was the MVP, who was the biggest threat and how much health was left. The <strong>Verdict</strong> sums the battle up in three lines.</p>
<ul class="ticks"><li>{icon:check}<span><strong>Fair measures:</strong> enemy HP taken per second and damage taken relative to your own HP, which you can compare across different opponents.</span></li><li>{icon:check}<span><strong>Opponent strength:</strong> max HP from the log and how much each of their hits took from you, compared to your team.</span></li><li>{icon:check}<span>Damage, control, cancelled buffs, healing, the timeline and the whole log, for those who like to dig.</span></li></ul></div>
</div>

<div class="show flip">
<div class="shot-frame tall">{shot:scout|Scout card for an opponent: history, the strength of each of their creatures and your best against them}</div>
<div><p class="tag-line">Scout</p><h3>Know who you are about to fight, before the fight</h3><p>On the Arena screen, a card opens next to the game: your history with that player, how strong each creature on their team is, and which of yours did best against them.</p><p>Kairos only suggests. You build the team.</p></div>
</div>

<div class="show">
<div class="shot-frame">{shot:team|My team: score over time and per-battle averages for each team member}</div>
<div><p class="tag-line">My team</p><h3>Who carries, who suffers, who's spare</h3><p>Per-battle averages for each member: damage dealt and taken, healing, control, survival, who they do well against and who they struggle with.</p><ul class="ticks"><li>{icon:check}<span>Also by position (front and back), by formation and by move.</span></li><li>{icon:check}<span>Your score over time.</span></li></ul></div>
</div>

<div class="show flip">
<div class="shot-frame">{shot:compare|Two battles compared, member by member}</div>
<div><p class="tag-line">Compare two battles</p><h3>What changed from one battle to the next</h3><p>Pick two battles and see the difference, member by member. Against the same opponent the comparison is complete; against different opponents, the fair measures count.</p></div>
</div>

<div class="show">
<div class="shot-frame">{shot:history|History across all opponents: wins, fair measures and recent battles}</div>
<div><p class="tag-line">History</p><h3>How you are really doing</h3><p>All opponents together: wins, fair measures and trends, filtered by period, result and opponent strength, so you compare like with like.</p></div>
</div>

<div class="show flip">
<div class="shot-frame">{shot:opponent|An opponent's page: usual team, who is dangerous and what worked}</div>
<div><p class="tag-line">Opponents</p><h3>A file on every opponent</h3><p>Their usual team, who is dangerous, what they tend to do and what worked for you.</p></div>
</div>

<div class="extras">
<div class="mini"><h3>{icon:flask}Test a change</h3><p>Swapped a move? Fight in test mode and compare with earlier battles.</p></div>
<div class="mini"><h3>{icon:card}Your cards</h3><p>Note what the in-game card shows to fill in the max HP the log doesn't give.</p></div>
<div class="mini"><h3>{icon:file}CSV export</h3><p>Take your numbers to any spreadsheet.</p></div>
</div>
<p class="fineprint">Screenshots use test data and made-up names; the app is shown in Portuguese. The Battle Center works with Sigma Project today. Kairos is not affiliated with, endorsed by or a partner of Sigma Project. For the full report, open the battle's Registro in the game; without it you get the result-screen summary.</p>
</div>
</section>

<section class="section" id="compare">
<div class="wrap">
<header class="section-head"><p class="kicker">Free and VIP</p><h2>What VIP adds</h2><p>The whole browser is free. VIP opens the whole Battle Center.</p></header>
<div class="table-wrap" tabindex="0" role="region" aria-label="Free and VIP table">
<table class="compare">
<thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col">VIP</th></tr></thead>
<tbody>
<tr class="group"><th scope="rowgroup" colspan="3">Browser</th></tr>
<tr><th scope="row">Vertical tabs, isolated profiles, idle mode, mosaic</th>${yes}${yes}</tr>
<tr><th scope="row">Side panels, passwords, game mode, task manager</th>${yes}${yes}</tr>
<tr><th scope="row">Taught fields, timers, alerts, rules and hunts</th>${yes}${yes}</tr>
<tr class="group"><th scope="rowgroup" colspan="3">Battle Center (Sigma Project)</th></tr>
<tr><th scope="row">Battle capture<small>always, for free; everything is saved</small></th>${yes}${yes}</tr>
<tr><th scope="row">Battle list and result-screen summary</th>${no}${yes}</tr>
<tr><th scope="row">Full report, Verdict and fair measures</th>${no}${yes}</tr>
<tr><th scope="row">Opponent strength</th>${no}${yes}</tr>
<tr><th scope="row">Scout before the battle</th>${no}${yes}</tr>
<tr><th scope="row">Opponents and each opponent's history</th>${no}${yes}</tr>
<tr><th scope="row">My team: by member, position, formation and move</th>${no}${yes}</tr>
<tr><th scope="row">Compare two battles</th>${no}${yes}</tr>
<tr><th scope="row">History across all opponents</th>${no}${yes}</tr>
<tr><th scope="row">Test a change and your cards</th>${no}${yes}</tr>
<tr><th scope="row">CSV export</th>${no}${yes}</tr>
<tr class="group"><th scope="rowgroup" colspan="3">Support</th></tr>
<tr><th scope="row">Community on Discord<small>no one-to-one support</small></th>${yes}${yes}</tr>
</tbody>
</table>
</div>
</div>
</section>

<section class="section alt" id="pricing">
<div class="wrap">
<header class="section-head"><p class="kicker">Price</p><h2>One price, one year, no catch</h2><p>A single payment for 12 months. Nothing renews by itself: at the end, you decide whether you want another year.</p></header>
<div class="prices single">
<div class="plan featured">
<h3>Kairos VIP</h3>
<p class="amount">{price:standard}</p>
<p class="per">for 12 months</p>
<ul>
<li>{icon:check}<span>One payment, no automatic renewal</span></li>
<li>{icon:check}<span>Renew whenever you like, at the price published that day</span></li>
<li>{icon:check}<span>Renewing early adds 12 months to the time left</span></li>
</ul>
</div>
</div>
<div class="both">
<p>{icon:pc}<span>1 PC at a time, switched from the app itself</span></p>
<p>{icon:chat}<span>Support from the community on Discord</span></p>
<p>{icon:lock}<span>Paid through Paddle; Kairos never sees your card</span></p>
</div>
<div class="howbuy">
{sales}
<p class="note">Price in Brazilian reais (BRL); the final amount is shown in the checkout before you pay. <a href="{page:refunds}">Refunds</a> · <a href="{page:terms}">Terms</a></p>
</div>
</div>
</section>

<section class="section" id="licence">
<div class="wrap">
<header class="section-head"><p class="kicker">Licence</p><h2>How the licence works</h2><p>No account, no password: one licence key, kept on your PC.</p></header>
<div class="cards">
<div class="card"><h3>{icon:key}Licence key</h3><p>After payment, the key shows on the purchase page. Paste it in Kairos with <strong>Activate code</strong>, at the bottom of the sidebar. Keep the key and Paddle's receipt.</p></div>
<div class="card"><h3>{icon:pc}1 PC at a time</h3><p>New PC? Click <strong>Deactivate this PC</strong>, or just activate the key on the new one: the old one is deactivated automatically. 1 move every 30 days.</p></div>
<div class="card"><h3>{icon:offline}Offline</h3><p>Kairos checks the licence when it starts and once a day. Without a connection, VIP keeps working for up to 14 days; from day 7, Kairos asks you to connect.</p></div>
<div class="card wide"><h3>{icon:calendar}When VIP expires</h3><p>The Battle Center locks, but <strong>nothing is deleted</strong>. Capture keeps saving your battles, and your whole history opens again if you renew. The browser stays free. Kairos reminds you 30, 7 and 1 day before.</p></div>
<div class="card"><h3>{icon:refresh}Manual renewal</h3><p>We never charge you on our own. You renew if you want to, at the price published that day.</p></div>
<div class="card"><h3>{icon:undo}Lost your key?</h3><p>On <a href="{page:recover}">Recover your key</a>, enter the e-mail you paid with and the transaction code (txn_…) from Paddle's receipt to get a new key. The old one stops activating new PCs.</p></div>
<div class="card"><h3>{icon:shield}30-day guarantee</h3><p>Ask Paddle for a refund at <a href="https://paddle.net" rel="noopener">paddle.net</a> within 30 days. A full refund deactivates the licence; your battles are kept on your PC, locked until you have VIP again. <a href="{page:refunds}">Details</a></p></div>
<div class="card"><h3>{icon:chat}Community support</h3><p>Questions and problems go to Discord. This is a personal project: there is no one-to-one support or response time.</p></div>
</div>
</div>
</section>

<section class="section alt" id="videos">
<div class="wrap">
<header class="section-head"><p class="kicker">Videos</p><h2>See it in action</h2><p>Short videos, recorded with test data.</p></header>
<div class="videos">
{video:install|How to install|install}
{video:center|The Battle Center in 2 minutes|report}
{video:scout|Scout before the battle|scout}
</div>
</div>
</section>

<section class="section" id="faq">
<div class="wrap">
<header class="section-head"><p class="kicker">Questions</p><h2>Frequently asked questions</h2></header>
<div class="faq">
<details><summary>Is Kairos a bot? Can I get banned?</summary><p>It is not a bot. Kairos never clicks, types or plays for you: it only reads what is already on screen, the way you would. Still, every game has its own rules (including about several accounts) and the game decides. Check your game's rules; nobody can promise what a game will decide.</p></details>
<details><summary>Does my data leave my PC?</summary><p>Your battles, history, passwords, tabs and screen readings stay on your computer, and Kairos has no telemetry. It only goes online to open the sites you visit, look for updates, check the VIP licence (the key and a PC code; for the free trial or a guild code also digests of hardware serials and of your player name, and with a code the player name itself; never your battles) and send feedback when you click send. See <a href="{page:privacy}">privacy</a>.</p></details>
<details><summary>Does it work offline?</summary><p>Screen reading and OCR run on your PC, with no cloud or paid service. VIP checks the licence when Kairos starts and once a day, and works for up to 14 days without a connection; from day 7 it asks you to connect. Games, of course, need the internet.</p></details>
<details><summary>Do I have to pay to use the browser?</summary><p>No. The browser, profiles, idle mode, mosaic, taught fields, alerts and battle capture are free forever. VIP opens the Battle Center; battle capture stays free.</p></details>
<details><summary>Can I try VIP first?</summary><p>Yes: a 2-day free trial, once per PC and per Sigma player. Capture one ranked battle, then open Settings → Account in Kairos and start the trial. No card or e-mail needed. Using a guild code doesn't use up the trial: you can have both.</p></details>
<details><summary>Does VIP renew by itself?</summary><p>No. It is one payment for 12 months. At the end you choose whether to renew, at the price published that day.</p></details>
<details><summary>What happens when VIP expires?</summary><p>The Battle Center locks until you renew, but nothing is deleted. The browser and battle capture keep working, and your whole history opens again when you renew.</p></details>
<details><summary>Can I use it on two PCs?</summary><p>One PC at a time. To switch, deactivate it on the old PC or just activate the key on the new one (1 move every 30 days).</p></details>
<details><summary>I lost my key. What now?</summary><p>On <a href="{page:recover}">Recover your key</a> (or “Lost your key?” in Settings → Account), enter the e-mail you paid with and the transaction code (txn_…) from Paddle's receipt: you get a new key on the spot. The old one stops activating new PCs; the PC already activated keeps working.</p></details>
<details><summary>Can I get a refund?</summary><p>Yes: a 30-day guarantee from the purchase, requested from Paddle at <a href="https://paddle.net" rel="noopener">paddle.net</a>. A full refund deactivates the licence (a partial one keeps VIP) and leaves your battles alone. See <a href="{page:refunds}">refunds</a>.</p></details>
<details><summary>How do I pay?</summary><p>Through Paddle's checkout; Paddle is the reseller that sells and bills Kairos VIP. The available payment methods are shown in the checkout. Kairos never sees your card details.</p></details>
<details><summary>Google sign-in doesn't work in Kairos</summary><p>Google refuses sign-in in some browsers that aren't Chrome. Kairos never pretends to be Chrome or copies cookies from another browser, so it doesn't always work. When the game has an e-mail and password login, use that; Kairos explains this in its toolbar when it happens.</p></details>
<details><summary>How does support work?</summary><p>Only through the community on Discord: questions, bugs and ideas. This is a personal project, so there is no one-to-one support or guaranteed response time, VIP included.</p></details>
</div>
</div>
</section>

<section class="section alt" id="download">
<div class="wrap band">
<div class="get">
<h2>Get Kairos</h2>
<p>Free, for Windows 10 and 11. Once installed, it updates itself and only restarts when you say so.</p>
<div class="actions"><a class="btn btn-lg" href="{releases}" data-download>{icon:download}Download for Windows</a></div>
<p class="note"><span data-version>Windows 10 and 11</span> · Windows warns on the first install: <a href="{page:download}">see how to get past SmartScreen</a>.</p>
</div>
<div id="community">
<h2>Community</h2>
<p>Support, bugs, ideas and news live on Discord. You can also send feedback from inside Kairos.</p>
<div class="actions">{discord}</div>
<ul class="links"><li><a href="{page:changelog}">What's new</a></li><li><a href="{page:games}">Request a game</a></li><li><a href="{page:creators}">Creator kit</a></li></ul>
</div>
</div>
</section>`,
    },

    download: {
      file: 'download.html',
      nav: 'Download',
      title: 'Download Kairos for Windows',
      description: 'Free installer for Windows 10 and 11.',
      body: `<h1>Download Kairos</h1>
<p class="lead">Free, for Windows 10 and 11.</p>
<div class="actions"><a class="btn btn-lg" href="{releases}" data-download>{icon:download}Download for Windows</a><a class="btn btn-lg ghost" href="{releases}">All versions</a></div>
<p class="note" data-version>Windows 10 and 11</p>
<h2>The SmartScreen warning</h2>
<p>The installer isn't digitally signed yet (that needs a paid certificate), so Windows warns on the first install. Click <strong>More info</strong>, then <strong>Run anyway</strong>.</p>
<figure><img src="{assets}smartscreen-en.svg" alt="Illustration of the SmartScreen warning: More info, then Run anyway" width="720" height="340" loading="lazy"></figure>
<p>Only download from this page or the official releases repository. Once installed, Kairos updates itself and only restarts when you say so.</p>
<h2>First steps</h2>
<ol><li>Open your game and click <strong>+</strong> under GAMES (or Ctrl+D) to save it.</li><li>For another account, create a profile in Settings → Profiles &amp; games.</li><li>On the game's card, use “Teach a timer or number…” to get alerts.</li><li>Open the Battle Center from Battles in the sidebar.</li></ol>`,
    },

    buy: {
      noindex: true,
      file: 'buy.html',
      nav: 'Buy',
      title: 'Buy Kairos VIP',
      description: 'Kairos VIP payment through Paddle: 12 months, one payment, no automatic renewal.',
      body: `<h1>Buy Kairos VIP</h1>
<p class="lead">12 months of the Battle Center, one payment, no automatic renewal.</p>
<div data-mode="buy">{journey:1}</div>
{checkout}`,
    },

    recover: {
      noindex: true,
      file: 'recover.html',
      nav: 'Recover your key',
      title: 'Recover your Kairos VIP key',
      description: 'Get a new Kairos VIP key with your purchase e-mail.',
      body: `<h1>Recover your key</h1>
<p class="lead">Get a new key with the e-mail you paid with and the transaction code from Paddle's receipt. The old key stops working on new PCs; a PC where VIP is already active keeps it.</p>
{journey:2}
<div id="recover" class="checkout">
<div data-state="ask">
<form id="recover-form" class="form" novalidate><label for="recover-email">E-mail you paid with</label><input id="recover-email" name="email" type="email" autocomplete="email" required maxlength="254" aria-describedby="recover-status"><button class="btn" type="submit">{icon:undo}Send me a link</button><p class="msg" id="recover-status" role="status" aria-live="polite"></p></form>
<details id="receipt" open><summary>Recover with your Paddle receipt</summary>
<p>Use the e-mail you paid with and the transaction code (starts with txn_) from the receipt Paddle e-mailed you.</p>
<form id="receipt-form" class="form" novalidate><label for="receipt-email">E-mail you paid with</label><input id="receipt-email" name="email" type="email" autocomplete="email" required maxlength="254"><label for="receipt-txn">Transaction code</label><input id="receipt-txn" name="transactionId" type="text" required maxlength="80" placeholder="txn_…" spellcheck="false" autocomplete="off" aria-describedby="receipt-status"><button class="btn" type="submit">{icon:key}Get a new key</button><p class="msg" id="receipt-status" role="status" aria-live="polite"></p></form>
</details>
</div>
<div data-state="confirm" hidden><div class="callout">{icon:key}<p><strong>Almost there.</strong> Click to get your new key. The old key stops working on new PCs; a PC where VIP is already active keeps it.</p></div><div class="pay-row"><button class="btn btn-lg" id="recover-confirm" type="button">{icon:key}Get my new key</button><p class="msg" id="confirm-status" role="status" aria-live="polite"></p></div></div>
<div data-state="key" hidden><div class="callout ok">{icon:check}<p><strong>Done.</strong> This is your new key.</p></div>
{slip}
{open-kairos}</div>
<noscript><p class="callout">{icon:lock}This page needs JavaScript.</p></noscript>
</div>`,
    },

    invite: {
      noindex: true,
      file: 'invite.html',
      nav: 'VIP invite',
      title: 'Your Kairos VIP invite',
      description: 'You were given a few days of Kairos VIP.',
      body: `<h1>Kairos VIP invite</h1>
{journey:2|invite}
<div id="invite" class="checkout">
<div data-state="open" hidden><div class="callout">{icon:key}<p><strong>Someone gave you a few days of Kairos VIP.</strong> This link works once: the key is shown when you click, then only you have it.</p></div><div class="pay-row"><button class="btn btn-lg" id="invite-open" type="button">{icon:key}Show my key</button><p class="msg" id="invite-status" role="status" aria-live="polite"></p></div></div>
<div data-state="key" hidden><div class="callout ok">{icon:check}<p><strong>Your VIP key</strong>, valid <span id="invite-until"></span>.</p></div>
{slip}
{open-kairos}</div>
<div data-state="gone" hidden><div class="callout">{icon:lock}<p id="invite-gone"></p></div></div>
<noscript><p class="callout">{icon:lock}This page needs JavaScript.</p></noscript>
</div>`,
    },

    changelog: {
      file: 'changelog.html',
      nav: "What's new",
      title: "What's new in each version",
      description: 'What changed in each version of Kairos.',
      body: `<h1>What's new</h1>
<p class="lead">Each version's full notes appear in Kairos after it updates.</p>
<h2>0.4.7</h2><ul><li>Reports: “← Battles” goes back to the list with the filters you had.</li><li>The same creature on both teams (same species and level) is now told apart by team in every table, in Scout and in the totals.</li><li>New “Cancelled buffs” section: how long each buff lasted, who cancelled it and the damage with and without it.</li><li>Browser: a payment page that a game opens when you click now opens in your default browser. Kairos only opens the link; it never clicks or fills anything in.</li></ul>
<h2>0.4.6</h2><ul><li>Type boosts (such as Sunny Day) appear under “Passives”, not as buffs.</li><li>Misses without a target in the log no longer show “on ?”.</li></ul>
<h2>0.4.5</h2><ul><li>Scout's suggested front three says what it is based on (types, weaknesses and level).</li><li>A taught box reads nothing while its element isn't on screen.</li></ul>
<h2>0.4.4</h2><ul><li>The Registro now completes the right battle, and battles that had been split in two are joined again.</li><li>A summary-only report says what is missing, step by step.</li></ul>
<h2>0.4.3</h2><ul><li>Scout with your front three's weaknesses, best moves and a suggested front three.</li><li>Report with “Moves” and “Who hit whom”.</li><li>Passwords on game login pages.</li></ul>
<h2>0.4.2</h2><ul><li>Automatic updates, with stable and beta channels.</li></ul>
<h2>0.4.1</h2><ul><li>Full reports and the Scout card before a battle.</li></ul>
<h2>0.4.0</h2><ul><li>Battle Center: results saved without clicking, opponents, my team, test a change.</li></ul>`,
    },

    games: {
      file: 'games.html',
      nav: 'Games',
      title: 'Games in Kairos',
      description: 'What works in each game and how to ask for yours.',
      body: `<h1>Games</h1>
<div class="grid2"><div class="card"><h2>{icon:swords}Sigma Project</h2><p>Full support: idle, alerts, hunts and the Battle Center.</p></div>
<div class="card"><h2>{icon:tabs}Other browser games</h2><p>General tools: idle mode, profiles, timers, screen reading and rules.</p></div></div>
<h2>Your game isn't here? Ask for it</h2>
<form id="request"><label>Game name<input name="name" required maxlength="80"></label><label>Address<input name="url" type="url" required maxlength="300" placeholder="https://"></label><label>What would you like Kairos to do?<textarea name="wants" rows="4" required maxlength="1000"></textarea></label><button class="btn" type="submit">Send request</button><p class="note" id="form-status" role="status"></p></form>
<ul class="requests" id="requests"></ul>
<p class="note">Asking doesn't guarantee the game will be done; the most-voted ones come first.</p>`,
    },

    creators: {
      file: 'creators.html',
      nav: 'Creators',
      title: 'Creator kit',
      description: 'Logo, colours and copy for anyone showing Kairos.',
      body: `<h1>Creator kit</h1>
<h2>Logo</h2><p><img src="{assets}logo.svg" alt="Kairos logo" width="128" height="128"></p><div class="actions"><a class="btn ghost" href="{assets}logo.svg" download>Download the logo (SVG)</a><a class="btn ghost" href="{assets}icon.svg" download>Icon (SVG)</a></div>
<h2>Colours</h2><p><span class="swatch" style="background:#f5b544;color:#1d1505">#f5b544</span><span class="swatch" style="background:#1e1f22">#1e1f22</span></p>
<h2>Short description</h2><p>“Kairos is a browser for people who play in the browser: games that don't sleep, several accounts, alerts read from the screen and battle reports.”</p>
<h2>Simple rules</h2><ul><li>Feel free to record and show Kairos.</li><li>Don't present Kairos as a bot: it doesn't play for anyone.</li><li>Don't claim an official partnership with a game.</li><li>Hide other players' names in your screenshots and videos when you can.</li></ul>`,
    },

    contact: {
      file: 'contact.html',
      nav: 'Contact',
      title: 'Contact',
      description: 'How to reach Kairos.',
      body: `<h1>Contact</h1>
<p>Support happens in the community on Discord, with channels for questions, bugs, ideas and game requests. This is a personal project: there is no one-to-one support or guaranteed response time.</p>
<div class="actions">{discord}</div>
<p>In Kairos you can also send feedback (with a screenshot and diagnostics if you like) from the feedback button.</p>
<p>Payments, receipts and refunds are handled directly by Paddle, at <a href="https://paddle.net" rel="noopener">paddle.net</a> or from the link in your receipt. Requests about your data: see the <a href="{page:privacy}">Privacy Policy</a>.</p>`,
    },

    terms: {
      file: 'terms.html',
      nav: 'Terms of use',
      title: 'Terms of Use and VIP Licence',
      description: 'Terms of use for Kairos and the Kairos VIP licence.',
      body: `<h1>Terms of Use and VIP Licence</h1>
<p class="note">Last updated: 9 December 2026. The Portuguese version is the original text.</p>
<p><strong>1. Who we are.</strong> Kairos is a browser for idle games, developed and sold by Bruno Cesar Finatti, sole trader, in Ireland. Contact: {email}.</p>
<p><strong>2. Acceptance.</strong> By downloading, installing or using Kairos, you agree to these terms. If you don't agree, don't use the program.</p>
<p><strong>3. Free version and VIP.</strong> Kairos is free. VIP features need a paid licence. The VIP licence costs R$ 49.90 and lasts 12 months from the purchase. It does not renew automatically. To keep VIP after 12 months, simply buy a new licence.</p>
<p><strong>4. Who processes the payment.</strong> Purchases are made through Paddle.com, the authorised reseller and Merchant of Record for the sales. Paddle charges, issues the invoice and handles taxes. The purchase also follows <a href="https://www.paddle.com/legal/checkout-buyer-terms" rel="noopener">Paddle's Buyer Terms</a>.</p>
<p><strong>5. Free trial.</strong> Each person can take a 2-day VIP trial. The trial is limited to one per computer and one per Sigma player name. Redeeming a guild code does not use up the trial. To unlock the trial, the game account needs at least one ranked battle recorded in Kairos.</p>
<p><strong>6. Invite keys.</strong> We may send temporary VIP keys, of 3 to 7 days, to invited testers. They are personal, single-use and may not be sold.</p>
<p><strong>7. Using the licence.</strong></p>
<ul><li>Each licence works on 1 computer at a time.</li><li>You can move the licence to another computer once every 30 days.</li><li>The key is personal. Sharing, reselling or publishing the key is not allowed.</li></ul>
<p><strong>8. Online check.</strong> Kairos confirms the licence with our server every 24 hours. Without internet, VIP keeps working for up to 14 days. From day 7, the program asks you to connect. After 14 days without a check, VIP is blocked until the next connection.</p>
<p><strong>9. Licence cancellation.</strong> We may deactivate a licence in case of:</p>
<ul><li>a full refund or a chargeback of the purchase;</li><li>sharing or reselling the key;</li><li>fraud, including using false data to get free trials.</li></ul>
<p>A partial refund does not cancel the licence.</p>
<p><strong>10. Key recovery.</strong> If you lose your key, you can recover it with the e-mail used for the purchase, or with that e-mail together with the transaction code (it starts with “txn_”).</p>
<p><strong>11. No affiliation.</strong> Kairos is an independent project. It is not affiliated with, sponsored or approved by Sigma or by any other game it opens. Game names belong to their owners. You are responsible for following the rules of each game you use.</p>
<p><strong>12. Your game data.</strong> Battle records are saved on your computer. See the <a href="{page:privacy}">Privacy Policy</a>.</p>
<p><strong>13. No warranty.</strong> Kairos is provided “as is”. Games change without notice, and some features may stop working until we release an update. Your statutory consumer rights still apply.</p>
<p><strong>14. Limitation of liability.</strong> To the extent the law allows, our total liability is limited to the amount you paid in the last 12 months.</p>
<p><strong>15. Changes.</strong> We may update these terms. Important changes will be announced on the site or in the program before they take effect.</p>
<p><strong>16. Governing law.</strong> These terms follow the law of Ireland, without taking away the rights your country's law gives you as a consumer.</p>`,
    },

    privacy: {
      file: 'privacy.html',
      nav: 'Privacy',
      title: 'Privacy Policy',
      description: 'What Kairos keeps, where and why (GDPR and LGPD).',
      body: `<h1>Privacy Policy</h1>
<p class="note">Last updated: 9 December 2026. The Portuguese version is the original text.</p>
<p>The data controller is Bruno Cesar Finatti, sole trader, in Ireland. Contact: {email}.</p>
<h2>What stays only on your computer</h2>
<p>Battle records, teams and Kairos settings are saved on your PC. This data is not sent to us.</p>
<h2>What we collect and why</h2>
<div class="table-wrap" tabindex="0" role="region" aria-label="Data collected">
<table>
<thead><tr><th scope="col">Data</th><th scope="col">What it is for</th><th scope="col">Legal basis (GDPR)</th><th scope="col">How long</th></tr></thead>
<tbody>
<tr><td>Purchase e-mail</td><td>Delivering and recovering the VIP key, support</td><td>Performance of a contract</td><td>Until 12 months after the licence ends or is refunded</td></tr>
<tr><td>Transaction code and payment status (from Paddle)</td><td>Activating, refunding or cancelling the licence</td><td>Performance of a contract</td><td>While the licence exists, plus 6 years (taxes and disputes)</td></tr>
<tr><td>Computer identifier, stored as a hash (it can't be reversed), and the PC name you choose (optional), stored with the activation</td><td>Limiting the licence to 1 PC, the free trial to one per PC and each guild code to one use per PC (kept apart: using a code never uses up the trial)</td><td>Legitimate interest (fraud prevention)</td><td>While the activation exists; the free-trial and guild-code hashes, until 12 months after that trial or code VIP ends</td></tr>
<tr><td>Sigma player name, stored as a hash</td><td>Limiting the free trial to one per player and each guild code to one use per player (kept apart: using a code never uses up the trial)</td><td>Legitimate interest (fraud prevention)</td><td>Until 12 months after the trial or the code's VIP ends</td></tr>
<tr><td>The guild code used, your Sigma player name (as text) and the PC name, if you gave one</td><td>Showing the administrator who used each code and allowing one use to be revoked</td><td>Legitimate interest (fraud prevention and support)</td><td>Until 12 months after the code's VIP ends</td></tr>
<tr><td>IP address, stored only as a hash or briefly</td><td>Blocking automated abuse (request limits)</td><td>Legitimate interest (security)</td><td>In request limits: up to 48 hours. With a free trial or a guild code use: 30 days. In the admin panel's security log: 2 years.</td></tr>
<tr><td>E-mail of an invite key's recipient</td><td>Sending the invite link</td><td>Consent / legitimate interest</td><td>Until 30 days after the key ends</td></tr>
<tr><td>Feedback sent from the app: text, Kairos version and, if you choose, a window screenshot and diagnostics</td><td>Answering and fixing problems</td><td>Consent (you press Send after seeing everything)</td><td>12 months on our server; the copy in our private Discord channel is deleted when you ask</td></tr>
</tbody>
</table>
</div>
<p>We don't sell data. We don't use ads or advertising trackers.</p>
<h2>Payments</h2>
<p>Card details are handled only by Paddle, the official seller of the purchase. We never see the card number. Paddle has its own <a href="https://www.paddle.com/legal/privacy" rel="noopener">privacy policy</a>.</p>
<h2>Who else handles the data</h2>
<ul>
<li>Cloudflare: the site, the licence server and forwarding of the contact e-mail.</li>
<li>Discord: copies of feedback sent from the app, and the support community.</li>
<li>GitHub: downloads and updates of the app.</li>
<li>Google: the mailbox behind the contact address.</li>
<li>Paddle: payments, once sales open.</li>
</ul>
<h2>Your rights</h2>
<p>You can ask for access, correction, deletion or a copy of your data, and object to its use. Just write to {email}. We answer within 30 days. Deleting the data may deactivate the licence.</p>
<h2>Complaints</h2>
<p>In Ireland, the authority is the Data Protection Commission (<a href="https://www.dataprotection.ie" rel="noopener">dataprotection.ie</a>). In Brazil, the ANPD.</p>
<h2>Age</h2>
<p>Kairos is not made for people under 16 without permission from their parents or guardians.</p>`,
    },

    refunds: {
      file: 'refunds.html',
      nav: 'Refunds',
      title: 'Refund Policy',
      description: 'A 30-day guarantee for Kairos VIP, requested through Paddle.',
      body: `<h1>Refund Policy</h1>
<p class="note">Last updated: 9 December 2026. The Portuguese version is the original text.</p>
<p><strong>30-day guarantee.</strong> If VIP isn't right for you, ask for a refund within 30 days of the purchase and we return the full amount. No reason needed.</p>
<p><strong>How to ask.</strong> Ask Paddle directly, which processes all of Kairos's payments and refunds, at <a href="https://paddle.net" rel="noopener">paddle.net</a>.</p>
<p><strong>What happens next.</strong></p>
<ul><li>The refund goes back to the same payment method. How long it takes depends on Paddle and your bank.</li><li>A full refund deactivates the VIP key.</li><li>A partial refund, such as a compensation, keeps VIP active.</li></ul>
<p><strong>After 30 days.</strong> Requests are reviewed case by case. We always refund a duplicate charge or a defective product we can't fix.</p>
<p><strong>Your consumer rights still apply.</strong> This policy doesn't take away any right your country's law gives you.</p>
<p>This policy works together with <a href="https://www.paddle.com/legal/refund-policy" rel="noopener">Paddle's Refund Policy</a> and <a href="https://www.paddle.com/legal/checkout-buyer-terms" rel="noopener">Paddle's Buyer Terms</a>.</p>`,
    },
  },
}
