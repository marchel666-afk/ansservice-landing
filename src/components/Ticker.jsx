import React from 'react'

const items = [
  'REALITY PROTOCOL', 'HYSTERIA2', 'XHTTP', 'НИДЕРЛАНДЫ', 'БЕЗ ЛОГОВ',
  'TELEGRAM BOT', 'АВТОВЫДАЧА', 'HIDDIFY', 'V2RAYNG', 'SPLIT TUNNELING',
  'REALITY PROTOCOL', 'HYSTERIA2', 'XHTTP', 'НИДЕРЛАНДЫ', 'БЕЗ ЛОГОВ',
  'TELEGRAM BOT', 'АВТОВЫДАЧА', 'HIDDIFY', 'V2RAYNG', 'SPLIT TUNNELING',
]

export default function Ticker() {
  return (
    <div style={{
      overflow: 'hidden',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'var(--black-2)',
      padding: '14px 0',
      position: 'relative',
    }}>
      <div style={{
        display: 'flex',
        gap: '0',
        animation: 'ticker 30s linear infinite',
        width: 'max-content',
      }}>
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: 'var(--text-muted)',
              whiteSpace: 'nowrap',
              padding: '0 32px',
            }}>
              {item}
            </span>
            <span style={{
              color: 'var(--red)',
              fontSize: '11px',
              flexShrink: 0,
            }}>◆</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
