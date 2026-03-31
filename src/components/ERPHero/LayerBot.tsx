import { forwardRef } from 'react'
import type { CSSProperties } from 'react'
import clsx from 'clsx'

interface LayerBotProps {
  className?: string
  style?: CSSProperties
}

const LayerBot = forwardRef<HTMLDivElement, LayerBotProps>(
  function TabletDashboard({ className, style }, ref) {
    return (
      <div
        ref={ref}
        className={clsx('relative', className)}
        style={{ willChange: 'transform', ...style }}
      >
        <div
          style={{
            width: '560px',
            background: '#1e3f6a',
            borderRadius: '24px',
            padding: '8px',
            boxShadow:
              '0 20px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.12)',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '4px',
              padding: '6px 10px 4px',
              alignItems: 'center',
            }}
          >
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
              <div
                key={c}
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: c,
                }}
              />
            ))}
          </div>
          <div
            style={{
              background: '#0f2d4a',
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              gap: '12px',
              minHeight: '220px',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                alignItems: 'center',
                paddingTop: '8px',
              }}
            >
              {['⊞', '📅', '🕐', '⬇'].map((icon, i) => (
                <div
                  key={i}
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    background:
                      i === 0 ? 'rgba(45,212,191,0.28)' : 'rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    color: 'rgba(255,255,255,0.85)',
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.85)',
                  marginBottom: '12px',
                }}
              >
                Main Dashboard
              </div>
              <div
                style={{
                  fontSize: '10px',
                  color: 'rgba(255,255,255,0.85)',
                  marginBottom: '10px',
                }}
              >
                KPI cards
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px',
                  marginBottom: '10px',
                }}
              >
                {[
                  { label: 'TOTAL REVENUE', value: '$7.79k' },
                  { label: 'TOTAL REVENUE', value: '$25.3k' },
                ].map((kpi, i) => (
                  <div
                    key={i}
                    style={{
                      background: 'rgba(255,255,255,0.07)',
                      borderRadius: '10px',
                      padding: '10px',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '8px',
                        color: 'rgba(255,255,255,0.85)',
                        marginBottom: '4px',
                      }}
                    >
                      {kpi.label}
                    </div>
                    <div
                      style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: 'rgba(255,255,255,0.85)',
                      }}
                    >
                      {kpi.value}
                    </div>
                    <svg width="60" height="24" style={{ marginTop: '4px' }}>
                      <title>Sparkline</title>
                      <rect
                        x="2"
                        y="14"
                        width="4"
                        height="6"
                        fill="rgba(45,212,191,0.5)"
                        rx="1"
                      />
                      <rect
                        x="10"
                        y="10"
                        width="4"
                        height="10"
                        fill="rgba(45,212,191,0.55)"
                        rx="1"
                      />
                      <rect
                        x="18"
                        y="12"
                        width="4"
                        height="8"
                        fill="rgba(45,212,191,0.5)"
                        rx="1"
                      />
                      <rect
                        x="26"
                        y="6"
                        width="4"
                        height="14"
                        fill="rgba(45,212,191,0.65)"
                        rx="1"
                      />
                      <polyline
                        points="0,15 10,10 20,12 30,5 40,8 50,3 60,6"
                        fill="none"
                        stroke="rgba(45,212,191,0.7)"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>
                ))}
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: '6px',
                  marginBottom: '10px',
                }}
              >
                {[
                  { label: 'Orders', value: '128' },
                  { label: 'Shipped', value: '94%' },
                  { label: 'Returns', value: '3' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      background: 'rgba(255,255,255,0.07)',
                      borderRadius: '8px',
                      padding: '8px',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '8px',
                        color: 'rgba(255,255,255,0.85)',
                        marginBottom: '2px',
                      }}
                    >
                      {stat.label}
                    </div>
                    <div
                      style={{
                        fontSize: '12px',
                        fontWeight: 600,
                        color: 'rgba(255,255,255,0.85)',
                      }}
                    >
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  fontSize: '9px',
                  color: 'rgba(255,255,255,0.85)',
                  marginBottom: '6px',
                }}
              >
                Timeline
              </div>
              {[
                'Main Dashboard update',
                'Recommendation sent',
                'Travel time',
                'Invoice INV/2019/001 paid',
                'Stock alert: SKU-442',
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <div
                    style={{
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                      background: 'rgba(45,212,191,0.6)',
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.85)' }}>
                    {item}
                  </span>
                </div>
              ))}
              <div
                style={{
                  marginTop: '10px',
                  paddingTop: '8px',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '8px', color: 'rgba(255,255,255,0.85)' }}>
                  Quick actions
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {['Export', 'Filter', 'Sync'].map((a) => (
                    <span
                      key={a}
                      style={{
                        fontSize: '8px',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        background: 'rgba(45,212,191,0.12)',
                        color: 'rgba(45,212,191,0.85)',
                        border: '1px solid rgba(45,212,191,0.25)',
                      }}
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  },
)

export default LayerBot
