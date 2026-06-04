import React from 'react'

export default function Footer({ onBuy }) {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--black)', padding: '64px 40px 40px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto 48px', background: 'var(--card)', border: '1px solid var(--border-red)', borderRadius: '10px', padding: '56px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px', flexWrap: 'wrap', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '320px', height: '320px', background: 'radial-gradient(circle, rgba(224,0,27,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.92, letterSpacing: '-0.02em', marginBottom: '12px' }}>
            ПЕРВЫЙ ДЕНЬ<br /><span style={{ color: 'var(--red)' }}>БЕСПЛАТНО</span>
          </h2>
          <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Без карты. Без обязательств. Просто попробуй.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexShrink: 0 }}>
          <button onClick={() => onBuy('30')} style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'var(--red)', color: '#fff', padding: '16px 36px', borderRadius: '4px',
            fontSize: '14px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase',
            border: 'none', cursor: 'pointer', boxShadow: '0 0 40px rgba(224,0,27,0.25)', transition: 'transform 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
            Купить подписку
          </button>
          <a href="https://t.me/Ans3003_bot" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            color: 'var(--text-dim)', fontSize: '13px', border: '1px solid var(--border)', padding: '13px 36px', borderRadius: '4px', transition: 'color 0.2s, border-color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-dim)'; e.currentTarget.style.borderColor = 'var(--border)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/></svg>
            Попробовать бесплатно
          </a>
        </div>
      </div>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 800, letterSpacing: '0.05em' }}>
          <span style={{ color: 'var(--red)' }}>ANS</span>SERVICE
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>© 2026 ANSSERVICE FREEDOM</div>
        <div style={{ display: 'flex', gap: '20px' }}>
          {[['https://t.me/ansvpnru','Канал'],['https://t.me/Ans3003_bot','Бот']].map(([href, label]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = 'var(--red)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
