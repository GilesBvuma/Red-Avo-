'use client';

/**
 * Temporary Coming Soon banner overlay.
 * Blocks the entire page until this component is removed.
 * To remove: delete the <ComingSoonBanner /> import and usage from each page.
 */
export default function ComingSoonBanner() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999999,
        background: '#FAFAF5',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h1
          style={{
            margin: 0,
            fontSize: '3rem',
            fontWeight: 800,
            color: '#8F0D13',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}
        >
          Coming Soon
        </h1>
        <p
          style={{
            marginTop: '12px',
            fontSize: '1.1rem',
            color: '#333',
            fontWeight: 500,
          }}
        >
          This page is temporarily unavailable. Please check back soon.
        </p>
      </div>
    </div>
  );
}
