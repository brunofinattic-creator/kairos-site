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
    store.get('lang') ?? (navigator.language.toLowerCase().startsWith('pt') ? 'pt-BR' : 'en')
  if (other && !english && wanted === 'en' && !document.referrer.includes('/en/')) {
    // Keep the query: a checkout link carries its transaction there.
    location.replace(other.getAttribute('href') + location.search + location.hash)
    return
  }

  // Download buttons point at the newest installer once GitHub answers.
  const downloads = document.querySelectorAll('[data-download]')
  if (downloads.length > 0) {
    fetch(`https://api.github.com/repos/${site.releases}/releases/latest`)
      .then((r) => (r.ok ? r.json() : null))
      .then((release) => {
        const installer = release?.assets?.find((a) => a.name.endsWith('.exe'))
        if (!installer) return
        for (const a of downloads) a.href = installer.browser_download_url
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

  // Shared by the buy and recover pages.
  const toggle = (box, state) => {
    for (const s of box.querySelectorAll('[data-state]')) s.hidden = s.dataset.state !== state
  }
  function api(path, body) {
    return fetch(`${site.api}${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }).then(async (r) => ({ status: r.status, body: await r.json().catch(() => ({})) }))
  }
  function showKey(key) {
    document.getElementById('vip-key').value = key
    document.getElementById('vip-key').textContent = key
    const copy = document.getElementById('copy-key')
    const status = document.getElementById('copy-status')
    copy.onclick = () =>
      navigator.clipboard
        .writeText(key)
        .then(() => (status.textContent = text.copied))
        .catch(() => (status.textContent = text.copyFailed))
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

  checkout()
  recover()
  invite()
  requests()

  // The buy page (licensing §3.2): the page starts the purchase with the hash of a secret it keeps
  // (claim), opens Paddle's overlay for that transaction, then shows the key to whoever holds the
  // secret. Nothing here is trusted by the server beyond that secret: the price, the payment and
  // the key all come from the server and Paddle. ?renew=<licence id> renews instead.
  function checkout() {
    const box = document.getElementById('checkout')
    if (!box || !site.paddle || !site.api) return
    const show = (state) => toggle(box, state)
    const STORE = 'kairos-vip-purchase'
    const WEEK = 7 * 86_400_000
    const params = new URLSearchParams(location.search)
    const renewParam = params.get('renew')
    const renew = renewParam && /^[A-Za-z0-9_-]{8,64}$/.test(renewParam) ? renewParam : null
    for (const m of box.querySelectorAll('[data-mode]')) {
      m.hidden = m.dataset.mode !== (renew ? 'renew' : 'buy')
    }
    // A link from Paddle (?_ptxn) is not used: the page opens Paddle itself.
    if (params.has('_ptxn')) {
      params.delete('_ptxn')
      history.replaceState(null, '', location.pathname + (params.size ? `?${params}` : ''))
    }
    const read = () => {
      try {
        const p = JSON.parse(localStorage.getItem(STORE) ?? 'null')
        return p && Date.now() - p.at < WEEK && (p.renew ?? null) === renew ? p : null
      } catch {
        return null
      }
    }
    const write = (p) => {
      try {
        if (p) localStorage.setItem(STORE, JSON.stringify(p))
        else localStorage.removeItem(STORE)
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
        }
        script.onerror = () => {
          loaded = null
          reject(new Error('paddle.js'))
        }
        document.head.append(script)
      }))

    // Asks for the result: every 2 s for 2 minutes after paying, then every 10 s, up to 30 min.
    let polling = null
    function claim(paid) {
      if (!purchase) return
      if (paid) show('waiting')
      const started = Date.now()
      clearTimeout(polling)
      const once = () =>
        api('/v1/vip/claim', { transactionId: purchase.txn, claim: purchase.claim })
          .then(({ status: code, body }) => {
            if (body.status === 'paid') {
              if (body.key) {
                showKey(body.key)
                show('key')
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
            if (!paid) return show('start')
            const elapsed = Date.now() - started
            if (elapsed > 30 * 60_000) return (wait.textContent = text.checkoutSlow)
            if (elapsed > 2 * 60_000) wait.textContent = text.checkoutSlow
            polling = setTimeout(once, elapsed < 2 * 60_000 ? 2000 : 10_000)
          })
          .catch(() => {
            if (paid) polling = setTimeout(once, 10_000)
          })
      once()
    }

    async function start() {
      // An order already made in this browser: the same transaction, never a second one.
      if (!purchase) {
        const secret = b64url(crypto.getRandomValues(new Uint8Array(32)))
        const { status: code, body } = await api('/v1/vip/purchase', {
          claimHash: await sha256(secret),
          locale: english ? 'en' : 'pt-BR',
          ...(renew ? { renew } : {}),
        })
        if (code !== 200 || typeof body.transactionId !== 'string') {
          throw new Error(
            body.error === 'notFound'
              ? text.checkoutRenewUnknown
              : body.error === 'revoked'
                ? text.checkoutRevoked
                : body.error === 'rateLimited'
                  ? text.checkoutBusy
                  : body.error === 'unavailable'
                    ? text.checkoutUnavailable
                    : text.checkoutError,
          )
        }
        purchase = { txn: body.transactionId, claim: secret, at: Date.now(), renew }
        write(purchase)
      }
      const Paddle = await load()
      Paddle.Checkout.open({ transactionId: purchase.txn })
    }

    const begin = () => {
      pay.disabled = true
      status.textContent = text.checkoutOpening
      start()
        .then(() => (status.textContent = ''))
        .catch((e) => (status.textContent = e.message === 'paddle.js' ? text.checkoutError : e.message))
        .finally(() => (pay.disabled = false))
    }
    pay.addEventListener('click', begin)
    document.getElementById('pay-again').addEventListener('click', () => {
      show('start')
      begin()
    })
    show('start')
    // Coming back to the page: a paid order shows its key again (for 7 days).
    if (purchase) claim(false)
  }

  // The invite page: a friend key's one-time link from the owner (#t=…). The key is asked for only
  // on a click (link previews never use it up) and shown once; the server forgets it then.
  function invite() {
    const box = document.getElementById('invite')
    if (!box || !site.api) return
    const show = (state) => toggle(box, state)
    const token = /^#t=([A-Za-z0-9_-]{43})$/.exec(location.hash)?.[1] ?? null
    // The token stays out of the address bar and the history once read.
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
    const gone = (message) => {
      document.getElementById('invite-gone').textContent = message
      show('gone')
    }
    if (!token) return gone(text.inviteGone)
    const open = document.getElementById('invite-open')
    const status = document.getElementById('invite-status')
    open.addEventListener('click', () => {
      open.disabled = true
      api('/v1/vip/invite', { token })
        .then(({ body }) => {
          if (typeof body.key !== 'string') {
            if (body.error === 'rateLimited') return (status.textContent = text.checkoutBusy)
            return gone(text.inviteGone)
          }
          showKey(body.key)
          document.getElementById('invite-until').textContent = text.until.replace(
            '{date}',
            dateText(body.vipUntil),
          )
          show('key')
        })
        .catch(() => (status.textContent = text.inviteError))
        .finally(() => (open.disabled = false))
    })
    show('open')
  }

  // The recover page: ask for a link by e-mail; the link (#t=…) makes a new key once.
  function recover() {
    const box = document.getElementById('recover')
    if (!box || !site.api) return
    const show = (state) => toggle(box, state)
    const token = /^#t=([A-Za-z0-9_-]{43})$/.exec(location.hash)?.[1] ?? null
    // The token stays out of the address bar and the history once read.
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
    const form = document.getElementById('recover-form')
    const status = document.getElementById('recover-status')
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const email = form.elements.email.value.trim()
      form.querySelector('button').disabled = true
      api('/v1/vip/recover', { email, locale: english ? 'en' : 'pt-BR' })
        .then(({ status: code }) => {
          status.textContent =
            code === 202
              ? text.recoverSent
              : code === 429
                ? text.checkoutBusy
                : code === 400
                  ? text.recoverBadEmail
                  : text.recoverError
        })
        .catch(() => (status.textContent = text.recoverError))
        .finally(() => (form.querySelector('button').disabled = false))
    })
    const confirm = document.getElementById('recover-confirm')
    const confirmStatus = document.getElementById('confirm-status')
    confirm.addEventListener('click', () => {
      confirm.disabled = true
      api('/v1/vip/recover/confirm', { token })
        .then(({ body }) => {
          if (typeof body.key === 'string') {
            showKey(body.key)
            return show('key')
          }
          show('ask')
          status.textContent =
            body.error === 'rateLimited' ? text.checkoutBusy : text.recoverLinkGone
        })
        .catch(() => (confirmStatus.textContent = text.recoverError))
        .finally(() => (confirm.disabled = false))
    })
    show(token ? 'confirm' : 'ask')

    const receipt = document.getElementById('receipt-form')
    const receiptStatus = document.getElementById('receipt-status')
    receipt.addEventListener('submit', (e) => {
      e.preventDefault()
      const body = {
        email: receipt.elements.email.value.trim(),
        transactionId: receipt.elements.transactionId.value.trim(),
      }
      receipt.querySelector('button').disabled = true
      api('/v1/vip/recover/receipt', body)
        .then(({ status: code, body: answer }) => {
          if (typeof answer.key === 'string') {
            showKey(answer.key)
            receiptStatus.textContent = ''
            return show('key')
          }
          receiptStatus.textContent =
            answer.error === 'unavailable'
              ? text.recoverByEmail
              : code === 429
                ? text.checkoutBusy
                : code === 400
                  ? text.recoverBadEmail
                  : code === 404
                    ? text.recoverNotFound
                    : text.recoverError
        })
        .catch(() => (receiptStatus.textContent = text.recoverError))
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
              name.textContent = `${request.name} · ${request.votes} ${text.votes}`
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
