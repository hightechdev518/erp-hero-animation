import { forwardRef } from 'react'
import type { CSSProperties } from 'react'
import clsx from 'clsx'

interface LayerTopProps {
  className?: string
  style?: CSSProperties
}

const LayerTop = forwardRef<HTMLDivElement, LayerTopProps>(
  function QuotationPanel({ className, style }, ref) {
    return (
      <div
        ref={ref}
        className={clsx('relative', className)}
        style={{ willChange: 'transform', ...style }}
      >
        <div
          style={{
            width: '380px',
            background: 'rgba(180,220,255,0.18)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.45)',
            borderRadius: '16px',
            padding: '18px',
            boxShadow:
              '0 8px 48px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.5)',
            color: 'rgba(255,255,255,0.9)',
            fontFamily: 'inherit',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px',
            }}
          >
            <h2
              style={{
                fontSize: '17px',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.9)',
                margin: 0,
              }}
            >
              Quotation
            </h2>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.9)' }}>
              QUOTATION NO. Q-105
            </span>
          </div>
          {['Customer Name', 'Item Description', 'Quantity', 'Price', 'Phone'].map(
            (field, i) => (
              <div key={field} style={{ marginBottom: '8px' }}>
                <div
                  style={{
                    fontSize: '11px',
                    color: 'rgba(45,212,191,1.0)',
                    marginBottom: '4px',
                  }}
                >
                  {field}
                </div>
                <div
                  style={{
                    height: '28px',
                    borderRadius: '6px',
                    background:
                      i === 0
                        ? 'rgba(255,255,255,0.22)'
                        : 'rgba(255,255,255,0.15)',
                    border:
                      i === 0
                        ? '1px solid rgba(45,212,191,0.7)'
                        : '1px solid rgba(255,255,255,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: '10px',
                  }}
                >
                  {i === 0 && (
                    <span
                      style={{
                        width: '2px',
                        height: '14px',
                        background: 'rgba(45,212,191,0.9)',
                        animation: 'blink 1s infinite',
                      }}
                    />
                  )}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    )
  },
)

export default LayerTop
