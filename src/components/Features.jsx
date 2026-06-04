import React from 'react'

const IconShield = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
)
const IconZap = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
)
const IconGlobe = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)
const IconDevices = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
  </svg>
)
const IconLock = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)
const IconBot = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/>
    <path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/>
  </svg>
)

const features = [
  { icon: <IconShield />, title: 'Reality Protocol', desc: 'Невидим для DPI. Маскируется под HTTPS-трафик легитимных сайтов. ТСПУ Роскомнадзора не видит разницы.', tag: 'Основной протокол', size: 'large' },
  { icon: <IconZap />, title: 'Hysteria2', desc: 'UDP-протокол для максимальной скорости. Устойчив к нестабильным соединениям.', tag: 'Быстрый' },
  { icon: <IconGlobe />, title: 'Split Tunneling', desc: 'Российские сайты — напрямую. Заблокированные — через туннель. Автоматически.', tag: 'Умный роутинг' },
  { icon: <IconDevices />, title: 'Все платформы', desc: 'iOS, Android, Windows, macOS — один ключ на всех устройствах.', tag: 'Кроссплатформенный' },
  { icon: <IconLock />, title: 'Нулевые логи', desc: 'Мы не ведём журналы активности. Ваши данные — только ваши.', tag: 'Приватность' },
  { icon: <IconBot />, title: 'Telegram-бот', desc: 'Ключ выдаётся автоматически за 60 секунд после оплаты.', tag: 'Автоматизация' },
]

export default function Features() {
  return (
    <section id="features" className="section" style={{ maxWidth: '1200px', margin: '0 auto', border: 'none' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--red)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px' }}>// 01 — Технологии</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 6vw, 72px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.92, letterSpacing: '-0.02em', marginBottom: '48px' }}>
        ВОЕННОЕ<br /><span style={{ color: 'var(--red)' }}>ШИФРОВАНИЕ</span><br />ДЛЯ ВСЕХ
      </h2>
      <div className="bento" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        {features.map((f, i) => (
          <div key={i} style={{
            background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px',
            padding: '28px', position: 'relative', overflow: 'hidden',
            gridColumn: f.size === 'large' ? 'span 2' : 'span 1',
            transition: 'border-color 0.25s, transform 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-red)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '2px', height: '36px', background: 'var(--red)' }} />
            <div style={{ position: 'absolute', top: 0, right: 0, width: '36px', height: '2px', background: 'var(--red)' }} />
            <div style={{ display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', background: 'rgba(224,0,27,0.07)', border: '1px solid var(--border-red)', padding: '3px 8px', borderRadius: '2px', marginBottom: '18px' }}>{f.tag}</div>
            <div style={{ color: 'var(--red)', marginBottom: '14px' }}>{f.icon}</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: f.size === 'large' ? '28px' : '22px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '-0.01em', marginBottom: '10px' }}>{f.title}</h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', lineHeight: 1.7 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
