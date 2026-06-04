import React, { useState, useEffect } from 'react'

export default function Navbar({ onBuy }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 40px', height: '60px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(8,8,8,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition: 'all 0.3s',
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 800, letterSpacing: '0.05em' }}>
          <span style={{ color: 'var(--red)' }}>ANS</span>SERVICE
        </div>

        {/* Desktop links */}
        <div className="hide-mobile" style={{ display: 'flex', gap: '28px', fontSize: '13px', color: 'var(--text-dim)', alignItems: 'center' }}>
          {[['features','Возможности'],['pricing','Тарифы'],['faq','FAQ']].map(([id,label]) => (
            <span key={id} onClick={() => go(id)} style={{ cursor: 'pointer', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = 'var(--text)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-dim)'}>
              {label}
            </span>
          ))}
          <a href="https://t.me/ansvpnru" target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-dim)', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-dim)'}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/></svg>
            Канал
          </a>
          <button onClick={onBuy} style={{
            background: 'var(--red)', color: '#fff', padding: '9px 20px', borderRadius: '4px',
            fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
            transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.target.style.background = 'var(--red-dark)'}
          onMouseLeave={e => e.target.style.background = 'var(--red)'}>
            Купить
          </button>
        </div>

        {/* Mobile burger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', flexDirection: 'column', gap: '5px', padding: '8px' }}
          className="mobile-menu-btn">
          {[0,1,2].map(i => (
            <span key={i} style={{ width: '22px', height: '2px', background: 'var(--text)', borderRadius: '2px', display: 'block' }} />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(8,8,8,0.98)', zIndex: 99,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px',
        }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: 'absolute', top: '20px', right: '20px', color: 'var(--text-muted)', fontSize: '24px' }}>✕</button>
          {[['features','Возможности'],['pricing','Тарифы'],['faq','FAQ']].map(([id,label]) => (
            <span key={id} onClick={() => go(id)} style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 800, textTransform: 'uppercase', cursor: 'pointer' }}>{label}</span>
          ))}
          <a href="https://t.me/ansvpnru" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 800, textTransform: 'uppercase' }}>
            Канал
          </a>
          <button onClick={() => { setMenuOpen(false); onBuy() }} style={{
            background: 'var(--red)', color: '#fff', padding: '16px 48px', borderRadius: '4px',
            fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, textTransform: 'uppercase',
          }}>
            Купить
          </button>
        </div>
      )}

      <style>{`.mobile-menu-btn { display: none !important; } @media(max-width:768px){ .mobile-menu-btn { display: flex !important; } }`}</style>
    </>
  )
}
