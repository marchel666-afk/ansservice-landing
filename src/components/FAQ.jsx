import React, { useState } from 'react'

const faqs = [
  {
    q: 'Что такое Reality Protocol и почему это лучше обычного VPN?',
    a: 'Reality — протокол нового поколения от команды Xray. В отличие от OpenVPN или WireGuard, он маскирует VPN-трафик под обычный HTTPS. Системы глубокой инспекции пакетов (DPI) видят только обычное соединение с легитимным сайтом. Именно поэтому ТСПУ Роскомнадзора не может его заблокировать.',
  },
  {
    q: 'Работает ли на мобильном интернете (4G/5G)?',
    a: 'Да. Для мобильных сетей особенно хорошо подходит протокол Hysteria2 — он работает по UDP и устойчив к нестабильным соединениям. В подписку включены все 4 протокола, клиент выбирает лучший автоматически.',
  },
  {
    q: 'Сколько устройств можно подключить?',
    a: 'До 3 устройств одновременно на одну подписку. Один ключ работает на телефоне, планшете и ноутбуке одновременно.',
  },
  {
    q: 'Как быстро выдаётся ключ после оплаты?',
    a: 'Автоматически — в течение 60 секунд. Телеграм-бот обрабатывает платёж и сразу присылает ссылку подписки. Никаких ручных проверок.',
  },
  {
    q: 'Вы храните логи?',
    a: 'Нет. Мы не ведём журналы активности пользователей. Мы не знаем какие сайты ты посещаешь. Единственное что хранится — дата истечения подписки для автопродления.',
  },
  {
    q: 'Что если VPN не работает в моей сети?',
    a: 'В подписку включён резервный ключ (WebSocket) — он работает в сетях, которые блокируют основные протоколы (некоторые корпоративные WiFi). Для получения резервного ключа нажми соответствующую кнопку в боте.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" style={{
      padding: '120px 40px',
      background: 'var(--black-2)',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '64px' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--red)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>
            {'// 04 — Вопросы'}
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(48px, 6vw, 80px)',
            fontWeight: 900,
            textTransform: 'uppercase',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
          }}>
            ЧАСТО<br />
            <span style={{ color: 'var(--red)' }}>СПРАШИВАЮТ</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--border)' }}>
          {faqs.map((f, i) => (
            <div
              key={i}
              style={{ background: 'var(--card)', overflow: 'hidden' }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%',
                  padding: '24px 28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '20px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  fontWeight: 600,
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                onMouseLeave={e => e.currentTarget.style.color = open === i ? 'var(--red)' : 'var(--text)'}
              >
                <span style={{ color: open === i ? 'var(--red)' : 'inherit' }}>{f.q}</span>
                <span style={{
                  flexShrink: 0,
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border)',
                  borderRadius: '50%',
                  fontSize: '14px',
                  color: 'var(--red)',
                  transform: open === i ? 'rotate(45deg)' : 'none',
                  transition: 'transform 0.3s',
                }}>
                  +
                </span>
              </button>
              <div style={{
                maxHeight: open === i ? '400px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.4s ease',
              }}>
                <p style={{
                  padding: '0 28px 28px',
                  color: 'var(--text-dim)',
                  fontSize: '14px',
                  lineHeight: 1.8,
                }}>
                  {f.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
