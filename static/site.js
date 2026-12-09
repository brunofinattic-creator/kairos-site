// Language choice, the latest download, video slots, the VIP purchase, key recovery, friend invites, and the
// game requests.
// No cookies, no tracking.
;(() => {
  const site = JSON.parse(document.getElementById('site').textContent)
  const text = site.strings
  const english = document.documentElement.lang === 'en'

  // Portuguese is the default; a visitor whose browser prefers another language gets English,
  // and a choice made with the switch wins.
  const store = {
    get: (k) => {
      try {
        return localStorage.getItem(k)
      } catch {
        return null
      }
    },
    set: (k, v) => {
      try {
        localStorage.setItem(k, v)
      } catch {
        // Storage blocked: the choice just isn't remembered.
      }
    },
  }
  const other = document.querySelector('a[data-lang]')
  other?.addEventListener('click', (e) => store.set('lang', e.currentTarget.dataset.lang))
  const wanted =
    store.get('lang') ??
    // Any Portuguese in the browser's languages keeps PT; crawlers are never redirected.
    ((navigator.languages ?? [navigator.language]).some((l) => l.toLowerCase().startsWith('pt')) ||
    /bot|crawl|spider|slurp/i.test(navigator.userAgent)
      ? 'pt-BR'
      : 'en')
  // A personal link (a friend's invite, #t=…) was made in the language its sender chose: keep it.
  const personal = location.hash.startsWith('#t=')
  if (other && !english && !personal && wanted === 'en' && !document.referrer.includes('/en/')) {
    // Keep the query: a checkout link carries its transaction there.
    location.replace(other.getAttribute('href') + location.search + location.hash)
    return
  }

  // Download buttons point at the newest installer once GitHub answers. During the closed beta
  // (site.config.json "prereleases": true) that includes pre-releases; at public launch, the
  // newest stable release ("latest", which skips pre-releases).
  const downloads = document.querySelectorAll('[data-download]')
  if (downloads.length > 0) {
    const list = `https://api.github.com/repos/${site.releases}/releases`
    fetch(site.prereleases ? `${list}?per_page=10` : `${list}/latest`)
      .then((r) => (r.ok ? r.json() : null))
      .then((answer) => {
        const release = Array.isArray(answer)
          ? answer.find((r) => !r.draft && r.assets?.some((a) => a.name.endsWith('.exe')))
          : answer
        const installer = release?.assets?.find((a) => a.name.endsWith('.exe'))
        const url = String(installer?.browser_download_url ?? '')
        if (!url.startsWith('https://github.com/')) return
        for (const a of downloads) a.href = url
        const version = release.tag_name.replace(/^v/, '')
        for (const v of document.querySelectorAll('[data-version]')) {
          v.textContent = text.latest.replace('{version}', version)
        }
      })
      .catch(() => {})
  }

  // A YouTube video loads only when asked (no third-party request before the click).
  for (const button of document.querySelectorAll('[data-youtube]')) {
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe')
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.youtube)}?autoplay=1&rel=0`
      frame.title = button.dataset.title
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
      frame.allowFullscreen = true
      button.replaceWith(frame)
    })
  }

  // Shared by the buy, recover and invite pages.
  const toggle = (box, state) => {
    let shown = null
    for (const s of box.querySelectorAll('[data-state]')) {
      s.hidden = s.dataset.state !== state
      if (!s.hidden) shown = s
    }
    // The control just used may be hidden now: keyboard and screen-reader focus moves to the new state.
    if (shown && document.activeElement !== document.body && box.contains(document.activeElement)) {
      if (!shown.contains(document.activeElement)) {
        shown.tabIndex = -1
        shown.focus({ preventScroll: true })
      }
    }
  }
  /** A message next to the control that caused it: 'ok' green, 'err' red, else neutral. */
  const say = (el, message, tone = '') => {
    if (!el) return
    el.className = tone ? `msg ${tone}` : 'msg'
    el.textContent = message
  }
  /** The three steps at the top: `n` is the current one, the ones before it are done. */
  const step = (n) => {
    for (const li of document.querySelectorAll('.journey li')) {
      const at = Number(li.dataset.step)
      li.classList.toggle('done', at < n)
      if (at === n) li.setAttribute('aria-current', 'step')
      else li.removeAttribute('aria-current')
    }
  }
  /** Answers { status, body }; a network failure rejects. */
  function api(path, body) {
    return fetch(`${site.api}${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }).then(async (r) => ({ status: r.status, body: await r.json().catch(() => ({})) }))
  }
  /** What a failed call means for the person: offline, too many tries, or the server is down. */
  const trouble = (answer) =>
    !answer
      ? navigator.onLine === false
        ? text.offline
        : text.serverDown
      : answer.status === 429
        ? text.busy
        : answer.status >= 400 && answer.status < 500
          ? text.refused
          : text.serverDown

  // The key on screen: copy, download as .txt, and a warning before leaving until one was done.
  let keptKey = false
  let waitingKey = false
  window.addEventListener('beforeunload', (e) => {
    const unkept = document.getElementById('vip-key')?.textContent && !keptKey
    if (waitingKey || unkept) e.preventDefault()
  })
  function showKey(key, extra = {}) {
    const out = document.getElementById('vip-key')
    out.value = key
    out.textContent = key
    keptKey = false
    // Copying (or saving) is the step now; pasting in Kairos comes once it is done.
    step(2)
    for (const m of document.querySelectorAll('[data-mail]')) {
      m.hidden = m.dataset.mail !== (extra.mail ? 'on' : 'off')
    }
    const copy = document.getElementById('copy-key')
    const status = document.getElementById('copy-status')
    let reset = null
    copy.onclick = () =>
      navigator.clipboard
        .writeText(key)
        .then(() => {
          keptKey = true
          step(3)
          copy.textContent = text.copied
          clearTimeout(reset)
          reset = setTimeout(() => (copy.textContent = text.copy), 2500)
          say(status, text.copyDone, 'ok')
        })
        .catch(() => {
          getSelection()?.selectAllChildren(out)
          say(status, text.copyFailed, 'err')
        })
    document.getElementById('save-key').onclick = () => {
      const recoverUrl = new URL(site.recover, location.href).href
      const lines = [
        text.txtTitle,
        '',
        key,
        '',
        ...(extra.until ? [text.until.replace('{date}', dateText(extra.until)), ''] : []),
        text.txtHow,
        text.txtLost.replace('{url}', recoverUrl),
        text.txtPrivate,
        '',
      ]
      const file = new Blob([lines.join('\r\n')], { type: 'text/plain;charset=utf-8' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(file)
      link.download = 'kairos-vip-key.txt'
      document.body.append(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(link.href), 10_000)
      keptKey = true
      step(3)
      say(status, text.saved, 'ok')
    }
    // The person's next move: the key, ready to copy.
    out.closest('.slip')?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    copy.focus({ preventScroll: true })
  }
  const b64url = (bytes) =>
    btoa(String.fromCharCode(...bytes))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '')
  const sha256 = async (t) =>
    b64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))))
  const dateText = (ms) =>
    new Date(ms).toLocaleDateString(english ? 'en-GB' : 'pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  /** Reads a one-time token from #t=… and takes it out of the address bar and history at once. */
  const fragmentToken = () => {
    const token = /^#t=([A-Za-z0-9_-]{43})$/.exec(location.hash)?.[1] ?? null
    hadLink = location.hash.startsWith('#t=')
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
    return token
  }
  /** A #t= link was there but cut or changed (a mail app added a character): say so. */
  let hadLink = false

  checkout()
  recover()
  invite()
  requests()

  // The buy page (licensing §3.2): the page starts the purchase with the hash of a secret it keeps
  // (claim), opens Paddle's overlay for that transaction, then shows the key to whoever holds the
  // secret. Nothing here is trusted by the server beyond that secret: the price, the payment and
  // the key all come from the server and Paddle. ?renew=<licence id> renews instead.
  // The secret lives in sessionStorage only (this tab, gone when it closes), never localStorage.
  function checkout() {
    const box = document.getElementById('checkout')
    if (!box || !site.paddle || !site.api) return
    const show = (state) => toggle(box, state)
    const STORE = 'kairos-vip-purchase'
    const DAY = 86_400_000
    const params = new URLSearchParams(location.search)
    const renewParam = params.get('renew')
    const renew = renewParam && /^[A-Za-z0-9_-]{8,64}$/.test(renewParam) ? renewParam : null
    for (const m of document.querySelectorAll('[data-mode]')) {
      m.hidden = m.dataset.mode !== (renew ? 'renew' : 'buy')
    }
    // A link from Paddle (?_ptxn) is not used: the page opens Paddle itself.
    if (params.has('_ptxn')) {
      params.delete('_ptxn')
      history.replaceState(null, '', location.pathname + (params.size ? `?${params}` : ''))
    }
    try {
      // Left by an older version of this page: the secret must not stay on disk.
      localStorage.removeItem(STORE)
    } catch {
      // Storage blocked: nothing was kept either.
    }
    const read = () => {
      try {
        const p = JSON.parse(sessionStorage.getItem(STORE) ?? 'null')
        return p && Date.now() - p.at < DAY && (p.renew ?? null) === renew ? p : null
      } catch {
        return null
      }
    }
    const write = (p) => {
      try {
        if (p) sessionStorage.setItem(STORE, JSON.stringify(p))
        else sessionStorage.removeItem(STORE)
      } catch {
        // Storage blocked: the key is shown only while this page stays open.
      }
    }
    let purchase = read()
    const pay = document.getElementById('pay')
    const status = document.getElementById('pay-status')
    const wait = document.getElementById('wait-status')

    let loaded = null
    const load = () =>
      (loaded ??= new Promise((resolve, reject) => {
        const script = document.createElement('script')
        script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js'
        script.onload = () => {
          try {
            const Paddle = window.Paddle
            if (site.paddle.environment === 'sandbox') Paddle.Environment.set('sandbox')
            Paddle.Initialize({
              token: site.paddle.token,
              checkout: {
                settings: {
                  displayMode: 'overlay',
                  theme: 'dark',
                  locale: english ? 'en' : 'pt-BR',
                  allowDiscountRemoval: false,
                },
              },
              eventCallback: (event) => {
                if (event?.name === 'checkout.completed') claim(true)
              },
            })
            resolve(Paddle)
          } catch {
            loaded = null
            reject(new Error(text.checkoutPaddle))
          }
        }
        script.onerror = () => {
          loaded = null
          reject(new Error(text.checkoutPaddle))
        }
        document.head.append(script)
      }))

    // Asks for the result: every 2 s for 2 minutes after paying, then every 10 s, up to 30 min.
    let polling = null
    function claim(paid) {
      if (!purchase) return
      if (paid) {
        show('waiting')
        step(2)
        waitingKey = true
      }
      const started = Date.now()
      clearTimeout(polling)
      const again = (ms) => (polling = setTimeout(once, ms))
      const once = () =>
        api('/v1/vip/claim', { transactionId: purchase.txn, claim: purchase.claim })
          .then(({ status: code, body }) => {
            if (body.status === 'paid' || body.status === 'failed' || code === 404) waitingKey = false
            if (body.status === 'paid') {
              if (body.key) {
                show('key')
                showKey(body.key, { mail: body.mail === true })
              } else if (body.renewed) {
                document.getElementById('renewed-until').textContent = body.until
                  ? text.until.replace('{date}', dateText(body.until))
                  : ''
                show('renewed')
                write(null)
              } else {
                show('gone')
                write(null)
              }
              return
            }
            if (body.status === 'failed') {
              write(null)
              purchase = null
              return show('failed')
            }
            if (code === 404) {
              write(null)
              purchase = null
              return show('start')
            }
            if (!paid) {
              // Back on the page with an order still open: maybe paid, maybe not. Keep asking quietly
              // for a while, and say so next to the Pay button.
              show('start')
              if (Date.now() - (purchase.at ?? 0) < 30 * 60_000) {
                say(status, text.checkoutMaybePaid)
                again(10_000)
              }
              return
            }
            const elapsed = Date.now() - started
            if (code >= 500 || code === 429) say(wait, trouble({ status: code }), 'err')
            else if (elapsed > 2 * 60_000) say(wait, text.checkoutSlow)
            if (elapsed > 30 * 60_000) return say(wait, text.checkoutSlow)
            again(elapsed < 2 * 60_000 && code < 400 ? 2000 : 10_000)
          })
          .catch(() => {
            if (!paid) return
            say(wait, navigator.onLine === false ? text.offline : text.checkoutRetrying, 'err')
            again(10_000)
          })
      once()
    }

    async function start() {
      // An order already made in this tab: the same transaction, never a second one.
      if (!purchase) {
        const secret = b64url(crypto.getRandomValues(new Uint8Array(32)))
        const answer = await api('/v1/vip/purchase', {
          claimHash: await sha256(secret),
          locale: english ? 'en' : 'pt-BR',
          ...(renew ? { renew } : {}),
        }).catch(() => null)
        if (answer?.status !== 200 || typeof answer.body.transactionId !== 'string') {
          const error = answer?.body?.error
          throw new Error(
            error === 'notFound'
              ? text.checkoutRenewUnknown
              : error === 'revoked'
                ? text.checkoutRevoked
                : error === 'unavailable'
                  ? text.checkoutUnavailable
                  : trouble(answer),
          )
        }
        purchase = { txn: answer.body.transactionId, claim: secret, at: Date.now(), renew }
        write(purchase)
      }
      const Paddle = await load()
      Paddle.Checkout.open({ transactionId: purchase.txn })
    }

    const begin = () => {
      pay.disabled = true
      say(status, text.checkoutOpening)
      start()
        .then(() => say(status, ''))
        .catch((e) => say(status, e.message, 'err'))
        .finally(() => (pay.disabled = false))
    }
    pay.addEventListener('click', begin)
    document.getElementById('pay-again').addEventListener('click', () => {
      show('start')
      begin()
    })
    show('start')
    // Back on the page in the same tab (a reload): a paid order shows its key again.
    if (purchase) claim(false)
  }

  // The invite page: a friend key's one-time link from the owner (#t=…). The key is asked for only
  // on a click (link previews never use it up) and shown once; the server forgets it then.
  function invite() {
    const box = document.getElementById('invite')
    if (!box || !site.api) return
    const show = (state) => toggle(box, state)
    const token = fragmentToken()
    const gone = (message) => {
      document.getElementById('invite-gone').textContent = message
      show('gone')
    }
    if (!token) return gone(text.inviteGone)
    const open = document.getElementById('invite-open')
    const status = document.getElementById('invite-status')
    open.addEventListener('click', () => {
      open.disabled = true
      say(status, '')
      api('/v1/vip/invite', { token })
        .then((answer) => {
          const { body } = answer
          if (typeof body.key !== 'string') {
            if (answer.status === 429 || answer.status >= 500) {
              return say(status, trouble(answer), 'err')
            }
            return gone(text.inviteGone)
          }
          document.getElementById('invite-until').textContent = text.until.replace(
            '{date}',
            dateText(body.vipUntil),
          )
          show('key')
          showKey(body.key, { until: body.vipUntil })
        })
        .catch(() => say(status, trouble(null), 'err'))
        .finally(() => (open.disabled = false))
    })
    show('open')
  }

  // The recover page: ask for a link by e-mail; the link (#t=…) makes a new key once. Without a
  // mail provider the server says so (the same answer for every e-mail) and the receipt form opens.
  function recover() {
    const box = document.getElementById('recover')
    if (!box || !site.api) return
    const show = (state) => toggle(box, state)
    const token = fragmentToken()
    const form = document.getElementById('recover-form')
    const status = document.getElementById('recover-status')
    const receiptBox = document.getElementById('receipt')
    const receipt = document.getElementById('receipt-form')
    const receiptStatus = document.getElementById('receipt-status')
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const email = form.elements.email.value.trim()
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say(status, text.recoverBadEmail, 'err')
      form.querySelector('button').disabled = true
      say(status, text.recoverSending)
      api('/v1/vip/recover', { email, locale: english ? 'en' : 'pt-BR' })
        .then((answer) => {
          const { status: code, body } = answer
          if (code !== 202) {
            return say(status, code === 400 ? text.recoverBadEmail : trouble(answer), 'err')
          }
          if (body.mail === false) {
            // No e-mail goes out (a local test prints the link in the server window instead).
            say(status, body.test ? text.recoverTest : text.recoverMailOff)
            receiptBox.open = true
            receipt.elements.email.value ||= email
            receipt.elements.transactionId.focus()
            return
          }
          say(status, text.recoverSent, 'ok')
        })
        .catch(() => say(status, trouble(null), 'err'))
        .finally(() => (form.querySelector('button').disabled = false))
    })
    const confirm = document.getElementById('recover-confirm')
    const confirmStatus = document.getElementById('confirm-status')
    confirm.addEventListener('click', () => {
      confirm.disabled = true
      say(confirmStatus, '')
      api('/v1/vip/recover/confirm', { token })
        .then((answer) => {
          if (typeof answer.body.key === 'string') {
            show('key')
            return showKey(answer.body.key)
          }
          if (answer.status === 429 || answer.status >= 500) {
            return say(confirmStatus, trouble(answer), 'err')
          }
          show('ask')
          step(2)
          say(status, text.recoverLinkGone, 'err')
          form.elements.email.focus()
        })
        .catch(() => say(confirmStatus, trouble(null), 'err'))
        .finally(() => (confirm.disabled = false))
    })
    show(token ? 'confirm' : 'ask')
    if (!token && hadLink) say(status, text.recoverLinkGone, 'err')

    receipt.addEventListener('submit', (e) => {
      e.preventDefault()
      const body = {
        email: receipt.elements.email.value.trim(),
        transactionId: receipt.elements.transactionId.value.trim(),
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
        return say(receiptStatus, text.recoverBadEmail, 'err')
      }
      if (!/^txn_[a-z0-9]{1,64}$/.test(body.transactionId)) {
        return say(receiptStatus, text.recoverBadTxn, 'err')
      }
      receipt.querySelector('button').disabled = true
      say(receiptStatus, '')
      api('/v1/vip/recover/receipt', body)
        .then((answer) => {
          const { status: code, body: reply } = answer
          if (typeof reply.key === 'string') {
            show('key')
            return showKey(reply.key)
          }
          say(
            receiptStatus,
            reply.error === 'unavailable' && reply.mail === true
              ? text.recoverByEmail
              : code === 400
                ? text.recoverBadTxn
                : code === 404
                  ? text.recoverNotFound
                  : trouble(answer),
            'err',
          )
        })
        .catch(() => say(receiptStatus, trouble(null), 'err'))
        .finally(() => (receipt.querySelector('button').disabled = false))
    })
  }

  function requests() {
    const form = document.getElementById('request')
    if (!form) return
    const status = document.getElementById('form-status')
    if (!site.api) {
      for (const field of form.elements) field.disabled = true
      status.textContent = text.formSoon
      return
    }
    const list = document.getElementById('requests')
    const show = () =>
      fetch(`${site.api}/v1/requests`)
        .then((r) => r.json())
        .then(({ requests }) => {
          list.replaceChildren(
            ...requests.map((request) => {
              const item = document.createElement('li')
              const name = document.createElement('span')
              name.textContent = `${request.name} · ${request.votes} ${request.votes === 1 ? text.vote1 : text.votes}`
              const button = document.createElement('button')
              button.className = 'btn ghost btn-sm'
              button.textContent = text.vote
              button.addEventListener('click', () => {
                button.disabled = true
                fetch(`${site.api}/v1/requests/${encodeURIComponent(request.id)}/vote`, {
                  method: 'POST',
                })
                  .then((r) => {
                    if (r.ok) show()
                    else button.textContent = text.voted
                  })
                  .catch(() => (button.disabled = false))
              })
              item.append(name, button)
              return item
            }),
          )
        })
        .catch(() => {})
    show()
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const data = Object.fromEntries(new FormData(form))
      fetch(`${site.api}/v1/requests`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      })
        .then((r) => {
          status.textContent = r.ok ? text.formSent : text.formError
          if (r.ok) {
            form.reset()
            show()
          }
        })
        .catch(() => (status.textContent = text.formError))
    })
  }
})()
