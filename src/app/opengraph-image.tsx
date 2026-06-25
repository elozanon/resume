import { ImageResponse } from 'next/og'
import { cvData } from '@/lib/cvData'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#050510',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: -200,
            left: -150,
            width: 700,
            height: 700,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,229,255,0.18) 0%, transparent 65%)',
          }}
        />
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            bottom: -200,
            right: -150,
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(247,37,133,0.14) 0%, transparent 60%)',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#00e5ff',
              boxShadow: '0 0 20px #00e5ff',
            }}
          />
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              textTransform: 'uppercase',
              color: '#64748b',
              fontFamily: 'monospace',
            }}
          >
            {`${cvData.identity.location} · AI & Strategy Executive`}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 96,
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: -2,
            color: '#ffffff',
            marginTop: 10,
          }}
        >
          EDGAR LOZANO
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            gap: 10,
            fontSize: 38,
            color: '#94a3b8',
            marginTop: 110,
            maxWidth: 950,
            lineHeight: 1.4,
          }}
        >
          <span style={{ color: '#00ff9f', fontWeight: 700 }}>$50M+ MXN</span>
          <span>
            P&amp;L impact from AI systems that replaced guesswork in demand, inventory, and commercial
            decisions.
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 16,
            marginTop: 50,
          }}
        >
          {['ARIA', 'ZYRA', 'EDGAR.AI'].map((tag) => (
            <div
              key={tag}
              style={{
                fontSize: 24,
                fontFamily: 'monospace',
                color: '#00e5ff',
                border: '1px solid rgba(0,229,255,0.5)',
                borderRadius: 8,
                padding: '8px 20px',
                background: 'rgba(0,229,255,0.08)',
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  )
}
