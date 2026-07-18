import { useState, useRef } from 'react'

// A styled "device" (browser or phone) chrome wrapping a sandboxed iframe.
// Props:
//   src    - path to the embedded app (e.g. '/demos/calculator/')
//   title  - accessible title for the iframe
//   frame  - 'browser' | 'phone'
function DeviceFrame({ src, title, frame = 'browser' }) {
  const [loading, setLoading] = useState(true)
  const [key, setKey] = useState(0)
  const iframeRef = useRef(null)

  const reload = () => {
    setLoading(true)
    setKey((k) => k + 1) // remount the iframe to force a clean reload
  }

  return (
    <div className={`device device-${frame}`}>
      <div className="device-bar">
        {frame === 'browser' ? (
          <>
            <span className="device-dots" aria-hidden="true">
              <i /> <i /> <i />
            </span>
            <span className="device-url mono">{src}</span>
          </>
        ) : (
          <span className="device-notch" aria-hidden="true" />
        )}
        <span className="device-actions">
          <button className="device-btn" onClick={reload} title="Reload demo" aria-label="Reload demo">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
          </button>
          <a className="device-btn" href={src} target="_blank" rel="noreferrer" title="Open in new tab" aria-label="Open in new tab">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </span>
      </div>

      <div className="device-screen">
        {loading && (
          <div className="device-loading" role="status" aria-live="polite">
            <span className="device-spinner" />
            <span className="mono">loading demo…</span>
          </div>
        )}
        <iframe
          key={key}
          ref={iframeRef}
          src={src}
          title={title}
          className="device-iframe"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          onLoad={() => setLoading(false)}
        />
      </div>
    </div>
  )
}

export default DeviceFrame
