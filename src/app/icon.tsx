import { ImageResponse } from 'next/og'

export const size = {
  width: 32,
  height: 32,
}

export const contentType = 'image/png'

export default function Icon() {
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
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 18,
            fontWeight: 900,
            letterSpacing: '0.05em',
            color: '#00e5ff',
            textShadow:
              '0 0 4px rgba(0,229,255,1), 0 0 10px rgba(0,229,255,0.7), 0 0 20px rgba(0,229,255,0.4)',
          }}
        >
          EL
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
