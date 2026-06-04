import React from 'react'

const plans = [
  { id: '7',   name: 'СТАРТ',   days: 7,   price: 99,  period: '/ 7 дней',    features: ['4 протокола','3 устройства','Автовыдача ключа','Split tunneling'] },
  { id: '30',  name: 'ОПТИМУМ', days: 30,  price: 199, period: '/ месяц',     features: ['4 протокола','3 устройства','Автовыдача ключа','Split tunneling','Резервный ключ'], popular: true },
  { id: '90',  name: 'КВАРТАЛ', days: 90,  price: 499, period: '/ 3 месяца',  features: ['4 протокола','3 устройства','Автовыдача ключа','Split tunneling','Резервный ключ'], perMonth: '~166 ₽/мес' },
  { id: '180', name: 'ПОЛГОДА', days: 180, price: 799, period: '/ 6 месяцев', features: ['4 протокола','3 устройства','Автовыдача ключа','Split tunneling','Резервный ключ'], perMonth: '~133 ₽/мес' },
]

export default function Pricing({ onBuy }) {
  return (
    <section id="pricing" className="section" style={{ maxWidth: '1200px', margin: '0 auto', border: 'none' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--red)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px' }}>// 03 — Тарифы</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 6vw, 72px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.92, letterSpacing: '-0.02em', marginBottom: '12px' }}>
        ЧЕСТНЫЕ<br /><span style={{ color: 'var(--red)' }}>ЦЕНЫ</span>
      </h2>
      <p style={{ color: 'var(--text-dim)', fontSize: '14px', marginBottom: '40px' }}>Оплата картой, СБП, ЮMoney или Telegram Stars.</p>

      <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
        {plans.map(p => (
          <div key={p.id} style={{
            background: 'var(--card)', border: `1px solid ${p.popular ? 'var(--red)' : 'var(--border)'}`,
            borderRadius: '8px', padding: '28px 22px', position: 'relative', overflow: 'hidden',
            boxShadow: p.popular ? '0 0 50px rgba(224,0,27,0.12)' : 'none',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
            {p.popular && (
              <div style={{ position: 'absolute', top: '12px', right: '-26px', background: 'var(--red)', color: '#fff', fontSize: '8px', fontWeight: 700, letterSpacing: '0.15em', padding: '4px 36px', transform: 'rotate(45deg)', textTransform: 'uppercase' }}>ХИТ</div>
            )}
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.15em', color: p.popular ? 'var(--red)' : 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '16px' }}>{p.name}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.03em' }}>
              {p.price}<span style={{ fontSize: '18px', fontWeight: 400, color: 'var(--text-dim)' }}>₽</span>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)', margin: '4px 0' }}>{p.period}</div>
            {p.perMonth && <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--red)', marginBottom: '4px' }}>{p.perMonth}</div>}
            <div style={{ height: '1px', background: 'var(--border)', margin: '18px 0' }} />
            <ul style={{ listStyle: 'none', marginBottom: '20px' }}>
              {p.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-dim)', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--red)', fontSize: '8px', flexShrink: 0 }}>◆</span>{f}
                </li>
              ))}
            </ul>
            <button onClick={() => onBuy(p.id)} style={{
              display: 'block', width: '100%', padding: '12px', borderRadius: '4px',
              fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
              background: p.popular ? 'var(--red)' : 'transparent',
              color: p.popular ? '#fff' : 'var(--text)',
              border: p.popular ? 'none' : '1px solid var(--border)',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { if (!p.popular) { e.currentTarget.style.background = 'var(--red)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'var(--red)' } }}
            onMouseLeave={e => { if (!p.popular) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'var(--border)' } }}>
              Купить
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px', padding: '18px 22px', background: 'rgba(224,0,27,0.04)', border: '1px solid var(--border-red)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--red)', flexShrink: 0 }}><path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
        <div style={{ fontSize: '13px' }}>
          <strong>Первый день бесплатно</strong>
          <span style={{ color: 'var(--text-dim)' }}> — нажми «Попробовать бесплатно» в{' '}
            <a href="https://t.me/Ans3003_bot" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--red)' }}>@Ans3003_bot</a> и оцени скорость без оплаты.</span>
        </div>
      </div>
    </section>
  )
}
