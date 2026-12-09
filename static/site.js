// Language choice, the latest download, video slots, the Paddle checkout and the game requests.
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

  checkout()
  requests()

  // The checkout page: Paddle's default payment link sends buyers here with ?_ptxn=txn_…
  // (a transaction the Kairos server created). The summary is shown first; Paddle opens on click.
  function checkout() {
    const box = document.getElementById('checkout')
    if (!box || !site.paddle) return
    const show = (state) => {
      for (const s of box.querySelectorAll('[data-state]')) s.hidden = s.dataset.state !== state
    }
    const params = new URLSearchParams(location.search)
    const fromUrl = params.get('_ptxn')
    const valid = (t) => typeof t === 'string' && /^txn_[a-z0-9]{10,40}$/i.test(t)
    let txn = valid(fromUrl) ? fromUrl : null
    try {
      if (txn) sessionStorage.setItem('ptxn', txn)
      else if (!fromUrl) txn = valid(sessionStorage.getItem('ptxn')) ? sessionStorage.getItem('ptxn') : null
    } catch {
      // No storage: a reload just needs the link again.
    }
    // Without the parameter in the address, Paddle.js does not open by itself before the click.
    if (fromUrl) history.replaceState(null, '', location.pathname + location.hash)
    if (!txn) return show('start')
    show('ready')
    const pay = document.getElementById('pay')
    const status = document.getElementById('pay-status')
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
              if (event?.name === 'checkout.completed') {
                try {
                  sessionStorage.removeItem('ptxn')
                } catch {
                  // Nothing to forget.
                }
                show('done')
              }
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
    pay.addEventListener('click', () => {
      pay.disabled = true
      status.textContent = text.checkoutOpening
      load()
        .then((Paddle) => {
          Paddle.Checkout.open({ transactionId: txn })
          status.textContent = ''
        })
        .catch(() => (status.textContent = text.checkoutError))
        .finally(() => (pay.disabled = false))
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
