import { useRef } from 'react'
import type { CSSProperties } from 'react'
import clsx from 'clsx'
import useIsMobile from '../../hooks/useIsMobile'
import useScrollAnimation from './useScrollAnimation'
import LayerTop from './LayerTop'
import LayerMid from './LayerMid'
import LayerBot from './LayerBot'

export default function ERPHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const layerTopRef = useRef<HTMLDivElement>(null)
  const layerMidRef = useRef<HTMLDivElement>(null)
  const layerBotRef = useRef<HTMLDivElement>(null)

  const isMobile = useIsMobile()
  const { isExploded, showConnectors } = useScrollAnimation(
    containerRef,
    layerTopRef,
    layerMidRef,
    layerBotRef,
    isMobile,
  )

  const layerStackClass =
    '!absolute left-0 top-0 flex h-full w-full items-start justify-center [transform-style:preserve-3d] pt-2'

  const layerTopInitialStyle: CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    transform: 'translateZ(480px)',
    opacity: 0,
    transition: 'none',
  }
  const layerMidInitialStyle: CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    transform: 'translateZ(200px)',
    opacity: 0,
    transition: 'none',
  }
  const layerBotInitialStyle: CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    transform: 'translateZ(-100px)',
    opacity: 0,
    transition: 'none',
  }

  if (isMobile) {
    return (
      <div
        style={{
          background: '#0a1f35',
          minHeight: '100vh',
          overflow: 'hidden',
        }}
      >
        <div
          className="flex min-h-screen flex-col items-center gap-8 p-6"
          style={{
            background:
              'radial-gradient(ellipse at 40% 30%, #0f3a5a 0%, #071828 60%, #040f1a 100%)',
          }}
        >
          <LayerTop ref={layerTopRef} className="!w-full max-w-none" />
          <LayerMid ref={layerMidRef} className="!w-full max-w-none" />
          <LayerBot ref={layerBotRef} className="!w-full max-w-none" />
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        background: '#0a1f35',
        minHeight: '100vh',
        overflow: 'hidden',
      }}
    >
      <div
        ref={containerRef}
        className="relative h-screen w-full overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse at 40% 30%, #0f3a5a 0%, #071828 60%, #040f1a 100%)',
        }}
        data-exploded={isExploded}
        data-show-connectors={showConnectors}
      >
        <div className="absolute left-5 right-5 top-4 z-10 flex items-center justify-between">
          <p className="text-[13px] font-semibold text-white/80">
            ERP — Operations Hub
          </p>
          <div className="flex items-center gap-1.5 rounded-full border border-teal-400/25 bg-teal-400/10 px-2.5 py-1 text-[11px] text-teal-300/90">
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-400"
              aria-hidden
            />
            Live sync
          </div>
        </div>

        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            perspective: '1600px',
            perspectiveOrigin: '50% 40%',
          }}
        >
          {/* Connecting lines overlay */}
          <svg
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 5,
              overflow: 'visible',
            }}
            aria-hidden
          >
            <defs>
              <style>{`
                @keyframes linePulse {
                  0%, 100% { opacity: 0.3; }
                  50% { opacity: 0.7; }
                }
              `}</style>
              <marker
                id="arrowTeal"
                markerWidth="6"
                markerHeight="6"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L6,3 L0,6 Z" fill="rgba(45,212,191,0.85)" />
              </marker>
            </defs>
            <line
              x1="22%"
              y1="58%"
              x2="35%"
              y2="48%"
              stroke="rgba(45,212,191,0.7)"
              strokeWidth="1.5"
              markerEnd="url(#arrowTeal)"
              style={{
                animation: 'linePulse 2s ease-in-out infinite',
              }}
            />
            <line
              x1="78%"
              y1="38%"
              x2="65%"
              y2="42%"
              stroke="rgba(45,212,191,0.7)"
              strokeWidth="1.5"
              markerEnd="url(#arrowTeal)"
              style={{
                animation: 'linePulse 2s ease-in-out infinite',
                animationDelay: '0.5s',
              }}
            />
            <line
              x1="78%"
              y1="35%"
              x2="68%"
              y2="42%"
              stroke="rgba(45,212,191,0.7)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              style={{
                animation: 'linePulse 2s ease-in-out infinite',
              }}
            />
            <line
              x1="78%"
              y1="22%"
              x2="68%"
              y2="30%"
              stroke="rgba(45,212,191,0.7)"
              strokeWidth="1.5"
              markerEnd="url(#arrowTeal)"
              style={{
                animation: 'linePulse 2s ease-in-out infinite',
                animationDelay: '1s',
              }}
            />
            <line
              x1="50%"
              y1="25%"
              x2="50%"
              y2="45%"
              stroke="rgba(45,212,191,0.7)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              style={{
                animation: 'linePulse 3s ease-in-out infinite',
              }}
            />
            <line
              x1="50%"
              y1="48%"
              x2="50%"
              y2="65%"
              stroke="rgba(45,212,191,0.7)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              style={{
                animation: 'linePulse 3s ease-in-out infinite',
                animationDelay: '0.8s',
              }}
            />
          </svg>

          {/* Floating action buttons */}
          <div
            style={{
              position: 'absolute',
              left: '22%',
              top: '58%',
              background: 'rgba(15,30,55,0.9)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '20px',
              padding: '6px 14px',
              fontSize: '11px',
              color: 'white',
              backdropFilter: 'blur(10px)',
              zIndex: 20,
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              animation: 'floatPill 3.5s ease-in-out infinite',
            }}
          >
            🛒 Order Ready
          </div>
          <div
            style={{
              position: 'absolute',
              right: '16%',
              top: '38%',
              background: 'rgba(45,212,191,0.2)',
              border: '1px solid rgba(45,212,191,0.4)',
              borderRadius: '20px',
              padding: '6px 14px',
              fontSize: '11px',
              color: 'rgba(45,212,191,0.9)',
              backdropFilter: 'blur(10px)',
              zIndex: 20,
              animation: 'floatPill 3.5s ease-in-out infinite',
              animationDelay: '0.8s',
            }}
          >
            💳 Payment Rcvd
          </div>
          <div
            style={{
              position: 'absolute',
              right: '14%',
              top: '22%',
              background: 'rgba(45,212,191,0.25)',
              border: '1px solid rgba(45,212,191,0.5)',
              borderRadius: '12px',
              padding: '8px 12px',
              fontSize: '14px',
              zIndex: 20,
              animation: 'floatPill 3.5s ease-in-out infinite',
              animationDelay: '1.4s',
            }}
          >
            📊
          </div>

          <div
            id="iso-stage"
            className="relative z-[2] h-[380px] w-[800px]"
            style={{
              transformStyle: 'preserve-3d',
              transform: 'rotateX(42deg) rotateZ(-22deg)',
              marginLeft: '80px',
            }}
          >
            <LayerBot
              ref={layerBotRef}
              className={clsx(layerStackClass, 'z-[1]')}
              style={layerBotInitialStyle}
            />
            <LayerMid
              ref={layerMidRef}
              className={clsx(layerStackClass, 'z-[2]')}
              style={layerMidInitialStyle}
            />
            <LayerTop
              ref={layerTopRef}
              className={clsx(layerStackClass, 'z-[3]')}
              style={layerTopInitialStyle}
            />
          </div>

          {/* Floating customer card — outside iso-stage, matches scene angle */}
          <div
            style={{
              position: 'absolute',
              right: '26%',
              top: '28%',
              zIndex: 30,
              background: 'rgba(180,225,255,0.15)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '13px',
              padding: '13px 10px',
              width: '130px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              boxShadow:
                '0 8px 48px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.35)',
              animation: 'floatCard 3s ease-in-out infinite',
            }}
          >
            <div
              style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(45,212,191,0.7)',
                background: '#1a3a5c',
                position: 'relative',
                margin: '0 auto 8px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(45,212,191,0.3)',
              }}
            >
              {/* Hair back */}
              <div
                style={{
                  position: 'absolute',
                  top: '4px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '52px',
                  height: '36px',
                  borderRadius: '50% 50% 0 0',
                  background: '#2c1a0e',
                  zIndex: 1,
                }}
              />
              {/* Face */}
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '38px',
                  height: '42px',
                  borderRadius: '50% 50% 42% 42%',
                  background: 'linear-gradient(170deg, #f8d5b5, #f0b88a)',
                  zIndex: 2,
                }}
              />
              {/* Hair front fringe */}
              <div
                style={{
                  position: 'absolute',
                  top: '4px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '40px',
                  height: '14px',
                  borderRadius: '50% 50% 30% 30%',
                  background: '#2c1a0e',
                  zIndex: 3,
                }}
              />
              {/* Shoulders */}
              <div
                style={{
                  width: '80px',
                  height: '32px',
                  borderRadius: '50% 50% 0 0',
                  background: 'linear-gradient(135deg, #1a3d5c, #0f2840)',
                  zIndex: 4,
                  flexShrink: 0,
                }}
              />
            </div>
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontSize: '9px',
                  color: 'rgba(255,255,255,0.45)',
                  marginBottom: '3px',
                }}
              >
                Queue to:
              </div>
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'white',
                  marginBottom: '8px',
                }}
              >
                Ms. E. Vance
              </div>
              <div
                style={{
                  padding: '3px 12px',
                  background: 'rgba(45,212,191,0.2)',
                  border: '1px solid rgba(45,212,191,0.5)',
                  borderRadius: '20px',
                  fontSize: '9px',
                  color: 'rgba(45,212,191,1.0)',
                }}
              >
                ● Active
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
