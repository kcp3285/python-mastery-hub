import { useEffect, useRef } from 'react'

const clientId = import.meta.env.VITE_ADSENSE_CLIENT_ID?.trim()
const adsEnabled = import.meta.env.VITE_ADSENSE_ENABLED === 'true'
const validClient = /^ca-pub-\d+$/.test(clientId || '')

function loadAdSense() {
  const existing = document.querySelector('script[data-python-mastery-adsense]')
  if (existing) return Promise.resolve(existing)
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.async = true
    script.crossOrigin = 'anonymous'
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`
    script.dataset.pythonMasteryAdsense = 'true'
    script.onload = () => resolve(script)
    script.onerror = reject
    document.head.appendChild(script)
  })
}

export default function AdBanner({ slot, placement = 'banner' }) {
  const requested = useRef(false)
  const validSlot = /^\d+$/.test(slot || '')
  const configured = adsEnabled && validClient && validSlot

  useEffect(() => {
    if (!configured || requested.current) return
    requested.current = true
    loadAdSense()
      .then(() => { (window.adsbygoogle = window.adsbygoogle || []).push({}) })
      .catch(() => { requested.current = false })
  }, [configured])

  if (!configured) {
    if (!import.meta.env.DEV) return null
    return <aside aria-label="Advertisement preview" className="ad-shell ad-preview">
      <span className="ad-label">Advertisement</span>
      <div><strong>Responsive banner placement</strong><small>{placement} · shown only after AdSense is configured</small></div>
    </aside>
  }

  return <aside aria-label="Advertisement" className="ad-shell">
    <span className="ad-label">Advertisement</span>
    <ins
      className="adsbygoogle block w-full"
      style={{ display: 'block' }}
      data-ad-client={clientId}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  </aside>
}
