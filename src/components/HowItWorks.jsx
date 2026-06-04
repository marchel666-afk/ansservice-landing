import React from 'react'

const steps = [
  {
    num: '01',
    title: 'Открой бот',
    desc: 'Перейди в @Ans3003_bot в Telegram. Нажми "Попробовать бесплатно" — получишь пробный день без оплаты.',
    action: { label: 'Открыть бот', href: 'https://t.me/Ans3003_bot' },
  },
  {
    num: '02',
    title: 'Установи приложение',
    desc: 'Скачай Hiddify (iOS/Android/Windows/Mac) или v2rayNG (Android). Бот пришлёт прямую ссылку для твоей платформы.',
    action: null,
  },
  {
    num: '03',
    title: 'Подключись',
    desc: 'Нажми кнопку в боте — подписка добавится в приложение автоматически. Всё готово. Один тап.',
    action: null,
  },
]

export default function HowItWorks() {
  return (
    <section style={{
      padding: '120px 40px',
      background: 'var(--black-2)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '80px' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--red)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>
            {'// 02 — Подключение'}
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(48px, 6vw, 80px)',
            fontWeight: 900,
            textTransform: 'uppercase',
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
          }}>
            ТРИ ШАГА<br />
            <span style={{ color: 'var(--red)' }}>ДО СВОБОДЫ</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          background: 'var(--border)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          overflow: 'hidden',
        }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              background: 'var(--card)',
              padding: '48px 40px',
              position: 'relative',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '96px',
                fontWeight: 900,
                color: 'rgba(224,0,27,0.08)',
                lineHeight: 1,
                marginBottom: '24px',
                letterSpacing: '-0.05em',
              }}>
                {s.num}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '28px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '-0.01em',
                marginBottom: '16px',
              }}>
                {s.title}
              </h3>
              <p style={{
                color: 'var(--text-dim)',
                fontSize: '15px',
                lineHeight: 1.7,
              }}>
                {s.desc}
              </p>
              {s.action && (
                <a
                  href={s.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginTop: '28px',
                    color: 'var(--red)',
                    fontSize: '13px',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    borderBottom: '1px solid var(--border-red)',
                    paddingBottom: '2px',
                    transition: 'opacity 0.2s',
                  }}
                >
                  {s.action.label} →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
