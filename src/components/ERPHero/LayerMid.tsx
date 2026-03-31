import { forwardRef } from 'react'
import type { CSSProperties } from 'react'
import clsx from 'clsx'

interface LayerMidProps {
  className?: string
  style?: CSSProperties
}

const LayerMid = forwardRef<HTMLDivElement, LayerMidProps>(
  function InvoicePanel({ className, style }, ref) {
    return (
      <div
        ref={ref}
        className={clsx('relative', className)}
        style={{ willChange: 'transform', ...style }}
      >
        <div style={{ position: 'relative', width: '400px' }}>
          {/* Sidebar icons — attached to left edge */}
          <div
            style={{
              position: 'absolute',
              left: '-52px',
              top: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              alignItems: 'center',
            }}
            aria-hidden
          >
            {['⌂', '📅', '🕐', '⬇', '📈', '👤'].map((icon, i) => (
              <div
                key={i}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background:
                    i === 2 ? 'rgba(45,212,191,0.3)' : 'rgba(255,255,255,0.12)',
                  border:
                    i === 2
                      ? '1px solid rgba(45,212,191,0.55)'
                      : '1px solid rgba(255,255,255,0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.85)',
                }}
              >
                {icon}
              </div>
            ))}
            {/* Teal connector line from sidebar to panel */}
            <div
              style={{
                position: 'absolute',
                right: '-8px',
                top: '40px',
                width: '1px',
                height: '120px',
                background:
                  'linear-gradient(to bottom, transparent, rgba(45,212,191,0.75), transparent)',
              }}
            />
          </div>

          {/* Invoice panel only — 400px */}
          <div
            style={{
              width: '400px',
              background: 'rgba(160,210,255,0.14)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.38)',
              borderRadius: '16px',
              padding: '20px',
              boxShadow:
                '0 8px 48px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.45)',
              color: 'rgba(255,255,255,0.85)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '16px',
              }}
            >
              <h3
                style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  margin: 0,
                  color: 'rgba(255,255,255,0.9)',
                }}
              >
                Invoice & Orderbook
              </h3>
              <input
                placeholder="Search"
                readOnly
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  border: '1px solid rgba(255,255,255,0.28)',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '11px',
                  width: '100px',
                }}
              />
            </div>
            <table
              style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}
            >
              <thead>
                <tr style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {['Invoice ID', 'Date', 'Qty', 'Price', 'Amount'].map((h) => (
                    <th
                      key={h}
                      style={{ textAlign: 'left', padding: '6px 6px', fontWeight: 400 }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['INV/2019/001', '9/15/2019', '1', '$38.90', '$22.90'],
                  ['INV/9/3/2022', '20/10/2019', '1', '$00.00', '$119.0'],
                  ['INV/13/2023', '22/09/2021', '1', '$08.60', '$08.60'],
                  ['INV/3/2024', '29/08/2021', '1', '$08.00', '—'],
                ].map((row, i) => (
                  <tr
                    key={row[0]}
                    style={{
                      background: i === 1 ? 'rgba(45,212,191,0.12)' : 'transparent',
                      borderRadius: '4px',
                    }}
                  >
                    {row.map((cell, j) => (
                      <td
                        key={`${i}-${j}`}
                        style={{
                          padding: '7px 6px',
                          color:
                            j === 0
                              ? 'rgba(45,212,191,1.0)'
                              : 'rgba(255,255,255,0.85)',
                          borderBottom: '1px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div
              style={{
                marginTop: '14px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <div
                style={{
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.65)',
                  marginBottom: '8px',
                }}
              >
                Order Progress
              </div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                <button
                  type="button"
                  style={{
                    padding: '4px 12px',
                    borderRadius: '6px',
                    background: 'rgba(45,212,191,0.22)',
                    border: '1px solid rgba(45,212,191,0.45)',
                    color: 'rgba(45,212,191,1)',
                    fontSize: '10px',
                    cursor: 'pointer',
                  }}
                >
                  Search
                </button>
                <button
                  type="button"
                  style={{
                    padding: '4px 12px',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.22)',
                    color: 'rgba(255,255,255,0.85)',
                    fontSize: '10px',
                    cursor: 'pointer',
                  }}
                >
                  Batch
                </button>
              </div>
              <div
                style={{
                  height: '4px',
                  borderRadius: '2px',
                  background: 'rgba(255,255,255,0.12)',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: '65%',
                    borderRadius: '2px',
                    background: 'linear-gradient(90deg, #2dd4bf, #0891b2)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  },
)

export default LayerMid
