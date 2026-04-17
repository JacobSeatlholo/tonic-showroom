'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { Product } from '@/lib/products'

const ShowroomScene = dynamic(() => import('@/components/ShowroomScene'), {
  ssr: false,
  loading: () => null,
})

export default function Home() {
  const [loadPct, setLoadPct] = useState(0)
  const [ready, setReady] = useState(false)
  const [entered, setEntered] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const [panelOpen, setPanelOpen] = useState(false)
  const [hinting, setHinting] = useState(false)
  const loadingRef = useRef<HTMLDivElement>(null)

  // Simulate loading progress (Three.js loads async)
  useEffect(() => {
    let pct = 0
    const interval = setInterval(() => {
      pct += Math.random() * 18
      if (pct >= 100) {
        pct = 100
        setLoadPct(100)
        setTimeout(() => setReady(true), 400)
        clearInterval(interval)
      } else {
        setLoadPct(Math.floor(pct))
      }
    }, 180)
    return () => clearInterval(interval)
  }, [])

  const handleEnter = useCallback(() => {
    if (loadingRef.current) {
      loadingRef.current.classList.add('hidden')
      setTimeout(() => setEntered(true), 800)
    }
  }, [])

  const handleSelect = useCallback((p: Product) => {
    setSelected(p)
    setPanelOpen(true)
  }, [])

  const handleDeselect = useCallback(() => {
    setPanelOpen(false)
    setTimeout(() => setSelected(null), 600)
  }, [])

  return (
    <>
      {/* Loading Screen */}
      <div ref={loadingRef} className="loading-screen">
        <div className="loading-logo">Tonic Design</div>
        <div className="loading-sub">87 Kloof Street · Cape Town</div>
        <div className="loading-bar-wrap">
          <div className="loading-bar" style={{ width: `${loadPct}%` }} />
        </div>
        <div className="loading-pct">{loadPct}%</div>
        <button
          className={`enter-btn ${ready ? 'visible' : ''}`}
          onClick={handleEnter}
        >
          Enter Showroom
        </button>
      </div>

      {/* Canvas */}
      {entered && (
        <ShowroomScene onSelect={handleSelect} onDeselect={handleDeselect} />
      )}

      {/* UI Overlay */}
      {entered && (
        <div className="ui-overlay">
          {/* Top HUD */}
          <div className="hud-top">
            <a
              href="https://www.kloofstreet.online"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', pointerEvents: 'all' }}
            >
              <div className="brand-mark">
                Kloof Street <span>·</span> Online
              </div>
            </a>
            <div className="hud-hint">
              Click &amp; drag to look around<br />
              Click floor to move<br />
              Click furniture to explore
            </div>
          </div>

          {/* Crosshair */}
          <div className={`crosshair ${panelOpen ? '' : ''}`} />

          {/* Room label */}
          <div className="room-label">Tonic Design — Virtual Showroom</div>

          {/* Product Panel */}
          <div className={`product-panel ${panelOpen ? 'open' : ''}`}>
            <button className="panel-close" onClick={handleDeselect}>✕</button>
            {selected && (
              <>
                <div className="panel-category">{selected.category}</div>
                <div className="panel-name">{selected.name}</div>
                <div className="panel-divider" />
                <div className="panel-desc">{selected.description}</div>
                <div className="panel-price">{selected.price}</div>
                <div className="panel-price-note">{selected.priceNote}</div>
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-cta"
                >
                  View at Tonic Design
                </a>
                <a
                  href="https://tonicdesign.co.za/pages/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-secondary"
                >
                  Enquire in Showroom
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
