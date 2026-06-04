import React from 'react'

export default function Hero({ onBuy }) {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '120px 40px 80px', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '15%', right: '5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(224,0,27,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, var(--red), transparent)', animation: 'scan 10s linear infinite', opacity: 0.2, pointerEvents: 'none' }} />

      <div style={{ position: 'relative', maxWidth: '900px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--red)', letterSpacing: '0.2em', marginBottom: '20px', animation: 'fadeIn 0.8s ease both', textTransform: 'uppercase' }}>
          {'// Защита соединения активна'}
        </div>
        <h1 className="h1" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(64px, 11vw, 148px)', fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.02em', textTransform: 'uppercase', animation: 'fadeUp 0.8s ease 0.1s both' }}>
          <span style={{ display: 'block' }}>ОБХОДИ</span>
          <span style={{ display: 'block', WebkitTextStroke: '2px var(--red)', WebkitTextFillColor: 'transparent', color: 'var(--red)' }}>БЛОКИРОВКИ</span>
          <span style={{ display: 'block' }}>БЕЗ СЛЕДА</span>
        </h1>
        <p style={{ marginTop: '32px', fontSize: 'clamp(15px, 2vw, 18px)', color: 'var(--text-dim)', maxWidth: '520px', lineHeight: 1.7, animation: 'fadeUp 0.8s ease 0.25s both' }}>
          VPN на базе протоколов нового поколения — Reality, XHTTP, Hysteria2. Работает там, где другие сдались. Без логов. Без ограничений.
        </p>
        <div className="btns" style={{ display: 'flex', gap: '14px', marginTop: '40px', flexWrap: 'wrap', animation: 'fadeUp 0.8s ease 0.4s both' }}>
          <button onClick={() => onBuy('30')} style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'var(--red)', color: '#fff', padding: '15px 28px', borderRadius: '4px',
            fontSize: '14px', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase',
            boxShadow: '0 0 40px rgba(224,0,27,0.28)', border: 'none', cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 40px rgba(224,0,27,0.45)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 0 40px rgba(224,0,27,0.28)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Купить подписку
          </button>
          <a href="https://t.me/Ans3003_bot" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'transparent', color: 'var(--text)', padding: '15px 28px', borderRadius: '4px',
            fontSize: '14px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase',
            border: '1px solid var(--border)', transition: 'border-color 0.2s, color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.color = 'var(--red)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.932z"/></svg>
            Попробовать бесплатно
          </a>
        </div>
        <div className="stats" style={{ display: 'flex', gap: '40px', marginTop: '60px', animation: 'fadeUp 0.8s ease 0.55s both', flexWrap: 'wrap' }}>
          {[['4','протокола'],['1 день','пробный период'],['0','логов'],['24/7','работает']].map(([v,l]) => (
            <div key={l}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 800, color: 'var(--red)' }}>{v}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '3px' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
