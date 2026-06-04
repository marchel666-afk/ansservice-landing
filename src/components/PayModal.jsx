import React, { useState } from 'react'

const PLANS = [
  { id: '7',   name: 'СТАРТ',   price: 99,  period: '7 дней' },
  { id: '30',  name: 'МЕСЯЦ',  price: 199, period: '30 дней' },
  { id: '90',  name: 'КВАРТАЛ', price: 499, period: '3 месяца' },
  { id: '180', name: 'ПОЛГОДА', price: 799, period: '6 месяцев' },
]

const API = 'https://ansservicevpn.duckdns.org:4443'

export default function PayModal({ defaultPlan = '30', onClose }) {
  const [plan, setPlan] = useState(defaultPlan)
  const [tgId, setTgId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handlePay = async () => {
    if (!tgId.trim()) { setError('Введи свой Telegram ID'); return }
    setLoading(true); setError('')
    try {
      const res = await fetch(`${API}/api/create-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ telegram_id: tgId.trim(), plan }),
      })
      const data = await res.json()
      if (data.ok && data.url) {
        window.location.href = data.url
      } else {
        setError(data.error || 'Ошибка. Попробуй позже.')
      }
    } catch {
      setError('Ошибка соединения. Попробуй позже.')
    }
    setLoading(false)
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ position: 'relative' }}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--red)', letterSpacing: '0.2em', marginBottom: '12px', textTransform: 'uppercase' }}>
          // Оформление подписки
        </div>

        <h2 className="modal-title">Выбери<br /><span style={{ color: 'var(--red)' }}>тариф</span></h2>
        <p className="modal-sub">После оплаты подписка активируется автоматически — ключ придёт в Telegram-бот.</p>

        <div className="modal-plan-grid">
          {PLANS.map(p => (
            <div
              key={p.id}
              className={`modal-plan ${plan === p.id ? 'active' : ''}`}
              onClick={() => setPlan(p.id)}
            >
              <div className="modal-plan-name">{p.name}</div>
              <div className="modal-plan-price">{p.price}<span style={{ fontSize: '14px', fontWeight: 400, color: 'var(--text-dim)' }}>₽</span></div>
              <div className="modal-plan-period">{p.period}</div>
            </div>
          ))}
        </div>

        <label className="modal-label">Твой Telegram ID</label>
        <input
          className="modal-input"
          type="text"
          placeholder="Например: 124274871"
          value={tgId}
          onChange={e => setTgId(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handlePay()}
        />
        <p className="modal-hint">
          Не знаешь свой ID? Открой{' '}
          <a href="https://t.me/Ans3003_bot" target="_blank" rel="noopener noreferrer">@Ans3003_bot</a>
          {' '}и нажми <strong>/start</strong> — бот покажет твой ID в сообщении.
        </p>

        <button className="btn-red-full" onClick={handlePay} disabled={loading}>
          {loading ? 'Создаём платёж...' : `Оплатить ${PLANS.find(p => p.id === plan)?.price} ₽`}
        </button>

        {error && <p className="modal-error">{error}</p>}

        <div style={{ marginTop: '20px', padding: '14px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>Оплата через ЮKassa — карта, СБП, ЮMoney. Данные карты не сохраняются.</span>
        </div>
      </div>
    </div>
  )
}
