export default {
  lang: 'en',
  strings: {
    other: 'Português',
    footer: 'Kairos is an independent browser. It is not affiliated with any game.',
    draft: 'Draft, review before launch.',
    discordSoon: 'The Discord invite will be published here soon.',
    discordJoin: 'Join the Discord',
    formSoon: 'The form opens soon. Until then, ask on Discord.',
    formSent: 'Request received. Thank you!',
    formError: 'Could not send it right now. Try again later.',
    vote: 'Vote',
    voted: 'Voted',
    votes: 'votes',
    latest: 'Download Kairos {version} for Windows',
  },
  nav: ['battle-center', 'features', 'pricing', 'download', 'help'],
  footerNav: ['sigma', 'games', 'changelog', 'creators', 'privacy', 'terms', 'refunds', 'contact'],
  pages: {
    index: {
      nav: 'Home',
      title: 'Kairos: the browser for browser and idle games',
      description:
        'Vertical tabs, games that never sleep, alerts at the right time and reports of your battles. For Windows.',
      body: `<h1>Your game keeps running. You hear from it when it matters.</h1>
<p class="lead">Kairos is a Windows browser for people who play idle and browser games: vertical tabs, several accounts side by side, games that never sleep in the background, and alerts read straight from the game screen.</p>
<div class="actions"><a class="btn" href="download.html">Download for Windows</a><a class="btn ghost" href="battle-center.html">See the Battle Center</a></div>
<div class="shot">Screenshot 1: Kairos with two games in a mosaic</div>
<div class="grid">
<div class="card"><h3>Idle mode</h3><p>Tabs marked as games run at full speed in the background, minimized or in the tray. Everything else can sleep and save memory.</p></div>
<div class="card"><h3>Several accounts</h3><p>Each profile has its own session. Two accounts of one game, side by side.</p></div>
<div class="card"><h3>Advisor</h3><p>You point at a timer or number on screen; Kairos reads it and tells you. It only reads: it never clicks in the game.</p></div>
<div class="card"><h3>Game mode</h3><p>Playing something else in fullscreen? Alerts wait and arrive as one summary afterwards.</p></div>
</div>
<p class="note">Closed beta: everything is unlocked while we test.</p>`,
    },
    'battle-center': {
      nav: 'Battle Center',
      title: 'Battle Center: reports of your fights',
      description:
        'Every battle saved on your computer, with a report, opponents, your team and build tests.',
      body: `<h1>Understand why you won or lost</h1>
<p class="lead">The Battle Center saves each fight from the game’s own screen, without clicking anything, and turns the log into plain sentences and numbers.</p>
<div class="shot">Screenshot 2: a battle summary</div>
<div class="grid">
<div class="card"><h3>Report</h3><p>The standouts of both teams, damage per move, control, buffs, healing and a timeline.</p></div>
<div class="card"><h3>Scout before the fight</h3><p>On the arena screen, a card shows your history with that opponent, or how you did against each creature on their team.</p></div>
<div class="card"><h3>My team</h3><p>Your rating over time, who hits hardest, who survives, best and worst matchups.</p></div>
<div class="card"><h3>Test a build</h3><p>Changed a move? Play in test mode and compare with the fights before.</p></div>
</div>
<div class="shot">Screenshot 3: the scout card beside the game</div>
<p>Today the Battle Center works with <a href="sigma.html">Sigma Project</a>. The data stays on your computer.</p>`,
    },
    sigma: {
      nav: 'Sigma Project',
      title: 'Kairos for Sigma Project',
      description:
        'Idle without stalls, several accounts, boost alerts and battle reports for Sigma Project players.',
      body: `<h1>Made for Sigma Project players</h1>
<p class="lead">Leave the hunt running, keep two accounts and read the report of every fight.</p>
<ul><li>The hunt runs at full speed in the background.</li><li>Two accounts at once, each in its own profile.</li><li>Alerts when a boost or timer you marked ends.</li><li>Hunt history, with XP and profit per hour as the game shows them.</li><li>Battle reports, opponent scouting and team tests.</li></ul>
<div class="shot">Screenshot 4: the game card with timers</div>
<div class="actions"><a class="btn" href="download.html">Download</a></div>
<p class="note">Kairos is not affiliated with Sigma Project and never plays for you: it only reads what is on screen.</p>`,
    },
    features: {
      nav: 'Features',
      title: 'Kairos features',
      description: 'Everything Kairos does.',
      body: `<h1>Features</h1>
<h2>Browser</h2><ul><li>Vertical tabs, several windows, 1×2 and 2×2 mosaic.</li><li>Command palette (Ctrl+K), downloads, history, zoom per site.</li><li>Password manager encrypted by Windows, with Chrome import.</li><li>Side panels for WhatsApp, Discord or any site, with quick reply.</li></ul>
<h2>Games</h2><ul><li>Cards with a live thumbnail and the state of each client.</li><li>Profiles with separate sessions and an optional proxy per profile.</li><li>Alerts for crashes, hangs and login screens.</li><li>Timers that count even while Kairos is closed.</li><li>Rules: when something happens on screen, notify, play a sound or show the tab.</li><li>Task manager with memory and CPU per tab.</li></ul>
<h2>What Kairos doesn’t do</h2><p>It never clicks or types in a game. It is not a bot.</p>`,
    },
    pricing: {
      nav: 'Pricing',
      title: 'Pricing: Free and Pro',
      description: 'The browser is free forever. Pro goes deeper in the Battle Center.',
      body: `<h1>The browser is free. Forever.</h1>
<p class="lead">Kairos Pro goes deeper in the Battle Center. During the beta everything is unlocked.</p>
<div class="grid">
<div class="card"><h3>Free</h3><div class="price">R$ 0</div><ul><li>The browser and every manual feature</li><li>Battle capture</li><li>The last battle’s summary and your last 20 battles</li><li>Share image (with a watermark)</li></ul></div>
<div class="card featured"><h3>Pro monthly</h3><div class="price">R$ 9,90<small>/month</small></div><ul><li>Detailed report</li><li>Opponents and scout</li><li>Test a build and team trends</li><li>Unlimited history and CSV export</li><li>Later AI and cloud features</li></ul></div>
<div class="card"><h3>Pro yearly</h3><div class="price">R$ 74,90<small>/year</small></div><p>Everything in Pro, about 37% less than monthly.</p></div>
<div class="card"><h3>Founders</h3><div class="price">R$ 59,90<small>/year</small></div><p>For the first 200 yearly subscriptions, for as long as the subscription stays active.</p></div>
</div>
<p><strong>14-day trial, no card.</strong> It starts with your first captured battle. Refer a friend: 7 more days for both (up to 4 a month).</p>
<p class="note">Payments are not open yet. Nothing is charged today. Prices in other currencies are shown at checkout.</p>
<h2>Pix and payment</h2>
<details><summary>Will I be able to pay with Pix?</summary><p>We intend to offer Pix and Pix Automático, plus cards and PayPal, through our payment partner (Paddle). Whatever is available at launch shows at checkout.</p></details>
<details><summary>Does Pix Automático renew by itself?</summary><p>Yes: you authorise the charge once in your bank and can cancel there or in your account at any time.</p></details>
<details><summary>What if I stop subscribing?</summary><p>You go back to Free. Your battles stay on your computer.</p></details>`,
    },
    download: {
      nav: 'Download',
      title: 'Download Kairos for Windows',
      description: 'Installer for Windows 10 and 11.',
      body: `<h1>Download Kairos</h1>
<p class="lead">Windows 10 and 11.</p>
<div class="actions"><a class="btn" id="download" href="{releases}">See the latest version</a></div>
<h2>The SmartScreen warning</h2>
<p>The installer is not code-signed yet (that takes a paid certificate), so Windows warns on the first install. Choose <strong>More info</strong>, then <strong>Run anyway</strong>.</p>
<figure><img src="{assets}smartscreen-en.svg" alt="Illustration of the SmartScreen warning: More info, then Run anyway" width="720" height="340"></figure>
<p>Download only from this page or the official releases repository. Once installed, Kairos updates itself and restarts only when you ask.</p>`,
    },
    games: {
      nav: 'Games',
      title: 'Games on Kairos',
      description: 'What works in each game, and how to ask for yours.',
      body: `<h1>Games</h1>
<div class="grid"><div class="card featured"><h3>Sigma Project</h3><p>Full support: idle, alerts, hunts and the Battle Center.</p></div>
<div class="card"><h3>Other browser games</h3><p>Generic tools: idle mode, profiles, timers, screen reading and rules.</p></div></div>
<h2>Your game isn’t here? Request it</h2>
<form id="request"><label>Game name<input name="name" required maxlength="80"></label><label>Address<input name="url" type="url" required maxlength="300" placeholder="https://"></label><label>What do you want Kairos to do?<textarea name="wants" rows="4" required maxlength="1000"></textarea></label><button class="btn" type="submit">Send request</button><p class="note" id="form-status" role="status"></p></form>
<ul class="requests" id="requests"></ul>`,
    },
    changelog: {
      nav: 'Changelog',
      title: 'Changelog',
      description: 'What changed in each version of Kairos.',
      body: `<h1>Changelog</h1>
<h2>0.4.2</h2><ul><li>Automatic updates, with stable and beta channels.</li><li>Kairos account, Pro trial and feedback.</li></ul>
<h2>0.4.1</h2><ul><li>Full reports open by default.</li><li>Scout card before a fight.</li><li>Fixes: swapped sides in a summary; the Windows passkey window opening by itself.</li></ul>
<h2>0.4.0</h2><ul><li>Battle Center: results saved without a click, opponents, my team, test a build.</li></ul>
<h2>0.3</h2><ul><li>Battle reports from the game’s log.</li></ul>`,
    },
    help: {
      nav: 'Help',
      title: 'Kairos help',
      description: 'First steps and common questions.',
      body: `<h1>Help</h1>
<h2>First steps</h2><ol><li>Open your game and click the <strong>+</strong> under GAMES (or Ctrl+D) to save it.</li><li>For another account, create a profile in Settings → Profiles &amp; games.</li><li>On the game card, use “Teach a timer or number” to get alerts.</li><li>Open the Battle Center from Battles in the sidebar.</li></ol>
<h2>Questions</h2>
<details><summary>Can I get banned?</summary><p>Kairos sends no clicks or keys to games: it only reads the screen. Still, each game has its own rules; check yours.</p></details>
<details><summary>Do my battles go to a server?</summary><p>No. They stay on your computer. See <a href="privacy.html">privacy</a>.</p></details>
<details><summary>A battle shows only as a summary</summary><p>Open the log (Registro) in the game: the same battle becomes a full report.</p></details>
<details><summary>Google refuses the sign-in</summary><p>Google blocks some browsers. Kairos never pretends to be Chrome; use the game’s e-mail sign-in when it has one.</p></details>`,
    },
    creators: {
      nav: 'Creators',
      title: 'Creators kit',
      description: 'Logo, colors and text for people showing Kairos.',
      body: `<h1>Creators kit</h1>
<h2>Logo</h2><p><img src="{assets}logo.svg" alt="Kairos logo" width="128" height="128"></p><div class="actions"><a class="btn ghost" href="{assets}logo.svg" download>Download the logo (SVG)</a><a class="btn ghost" href="{assets}icon.svg" download>Icon (SVG)</a></div>
<h2>Colors</h2><p><span class="swatch" style="background:#f5b544;color:#1d1505">#f5b544</span><span class="swatch" style="background:#1e1f22">#1e1f22</span></p>
<h2>Short description</h2><p>“Kairos is a browser for browser games: games that never sleep, several accounts, alerts read from the screen and battle reports.”</p>
<h2>Simple rules</h2><ul><li>Record and show Kairos as much as you like.</li><li>Don’t present Kairos as a bot: it plays for no one.</li><li>Don’t claim an official partnership with a game.</li><li>Hide other players’ names in your captures when you can.</li></ul>`,
    },
    privacy: {
      nav: 'Privacy',
      title: 'Privacy policy',
      description: 'What Kairos keeps, where and why (LGPD and GDPR).',
      draft: true,
      body: `<h1>Privacy</h1>
<p class="lead">Your game data stays on your computer.</p>
<h2>What stays only on your computer</h2><p>Tabs, history, passwords, cookies, profiles, saved games, timers, screen readings, hunts and battles.</p>
<h2>What the server keeps, if you create an account</h2>
<table><tr><th>Data</th><th>Why</th></tr>
<tr><td>E-mail and, if you use Google, the Google account identifier</td><td>Signing in</td></tr>
<tr><td>A device code (a cryptographic digest; it doesn’t identify your hardware) and the name Windows gives the computer</td><td>The 2-device limit and one trial per device</td></tr>
<tr><td>Plan, trial and access dates, beta codes used, referral code and who referred whom</td><td>Unlocking Pro</td></tr>
<tr><td>Sign-in sessions (only a digest of the key) and e-mail links sent</td><td>Security</td></tr>
<tr><td>A cryptographic digest of the e-mail and device that used a trial (kept even if the account is deleted)</td><td>One trial per person and device</td></tr>
<tr><td>Feedback you send, with diagnostics only if you tick them (a screenshot is only passed on to the team)</td><td>Fixing problems</td></tr>
<tr><td>Game requests and votes (a vote keeps a digest of the network address)</td><td>Choosing what to build</td></tr></table>
<p>When payments open, Paddle will be the seller and will handle payment data; Kairos will keep the subscription’s identifier and state.</p>
<h2>Feedback</h2><p>Nothing is sent unless you click. Diagnostics are shown first and never include page content, names or passwords.</p>
<h2>Other services</h2><p>The server runs on Cloudflare; sign-in e-mails go through an e-mail provider; feedback is passed on to a private Discord channel; updates come from GitHub. This site is hosted on GitHub Pages, with no tracking cookies.</p>
<h2>Your rights (LGPD and GDPR)</h2><p>You can ask for access, correction, a copy or deletion of your account through the contact below. Legal basis: performance of the contract (account and subscription) and your consent (feedback). Data is kept while the account exists; feedback for up to 12 months.</p>
<p>Controller: [name or company to fill in]. Contact: see <a href="contact.html">Contact</a>.</p>`,
    },
    terms: {
      nav: 'Terms',
      title: 'Terms of use',
      description: 'Rules for using Kairos.',
      draft: true,
      body: `<h1>Terms of use</h1>
<h2>The program</h2><p>Kairos is provided as is, in beta. It may have faults; keep copies of what matters.</p>
<h2>Games</h2><p>Kairos does not click or type in games. Each game has its own rules, including about several accounts; following them is your responsibility.</p>
<h2>Account and Pro</h2><p>An account is personal and works on up to 2 devices. Pro gives access to what <a href="pricing.html">Pricing</a> describes while a trial or subscription is active. We may suspend accounts used to get around licensing.</p>
<h2>Not allowed</h2><p>Reselling access, getting around licensing, or using Kairos to attack services.</p>
<h2>Liability</h2><p>As far as the law allows, we are not liable for indirect losses, such as lost game progress. Your consumer rights stay.</p>
<h2>Changes and law</h2><p>Important changes will be announced here and in the program. Brazilian law applies, without limiting the consumer protection rules of your country.</p>`,
    },
    refunds: {
      nav: 'Refunds',
      title: 'Refund policy',
      description: 'Refunds within 14 days.',
      draft: true,
      body: `<h1>14-day refunds</h1>
<p>If you aren’t happy, ask for a full refund within 14 days of the purchase (or of a yearly renewal). No reason needed.</p>
<p>Ask through <a href="contact.html">contact</a> or the receipt Paddle sends. The money returns by the same payment method, in your bank’s or card’s time. After a refund the account goes back to Free; your battles stay on your computer.</p>`,
    },
    contact: {
      nav: 'Contact',
      title: 'Contact',
      description: 'How to reach us.',
      body: `<h1>Contact</h1>
<p>The quickest way is Discord, with channels for support, bugs, suggestions and game requests.</p>
<div class="actions">{discord}</div>
<p>For private matters (account, refunds, privacy): <strong>[contact e-mail to be set]</strong>.</p>`,
    },
  },
}
