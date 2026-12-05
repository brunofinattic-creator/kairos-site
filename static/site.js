// Language choice, the latest download and the game requests. No cookies, no tracking.
;(() => {
  const site = JSON.parse(document.getElementById('site').textContent)
  const text = site.strings
  const page = location.pathname.split('/').pop() || 'index.html'
  const english = document.documentElement.lang === 'en'

  // Portuguese is the default; a visitor whose browser prefers another language gets English,
  // and a choice made with the switch wins.
  const store = {
    get: () => {
      try {
        return localStorage.getItem('lang')
      } catch {
        return null
      }
    },
    set: (v) => {
      try {
        localStorage.setItem('lang', v)
      } catch {
        // Storage blocked: the choice just isn't remembered.
      }
    },
  }
  document.querySelector('a[data-lang]')?.addEventListener('click', (e) => {
    store.set(e.currentTarget.dataset.lang)
  })
  const wanted = store.get() ?? (navigator.language.toLowerCase().startsWith('pt') ? 'pt-BR' : 'en')
  if (!english && wanted === 'en' && !document.referrer.includes('/en/')) {
    location.replace(`en/${page}${location.hash}`)
    return
  }

  const download = document.getElementById('download')
  if (download) {
    fetch(`https://api.github.com/repos/${site.releases}/releases/latest`)
      .then((r) => (r.ok ? r.json() : null))
      .then((release) => {
        const installer = release?.assets?.find((a) => a.name.endsWith('.exe'))
        if (!installer) return
        download.href = installer.browser_download_url
        download.textContent = text.latest.replace('{version}', release.tag_name.replace(/^v/, ''))
      })
      .catch(() => {})
  }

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
            button.className = 'btn ghost'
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
})()
