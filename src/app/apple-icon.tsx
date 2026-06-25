import { ImageResponse } from 'next/og'

export const size = {
  width: 180,
  height: 180,
}

export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#050510',
          backgroundImage:
            'radial-gradient(ellipse 70% 70% at 50% 35%, rgba(0,229,255,0.18) 0%, transparent 70%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 88,
              fontWeight: 900,
              letterSpacing: '0.06em',
              color: '#00e5ff',
              textShadow:
                '0 0 10px rgba(0,229,255,1), 0 0 28px rgba(0,229,255,0.7), 0 0 60px rgba(0,229,255,0.4), 0 0 120px rgba(0,229,255,0.15)',
            }}
          >
            EL
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 14,
              width: 64,
              height: 2,
              background:
                'linear-gradient(90deg, transparent 0%, rgba(0,229,255,0.8) 50%, transparent 100%)',
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
