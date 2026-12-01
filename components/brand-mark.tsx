export function BrandMark({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const color = light ? "#f5f1e9" : "#292824";
  return (
    <div className="brand-lockup" style={{ display: "flex", alignItems: "center", gap: compact ? 8 : 11, color }}>
      <svg width={compact ? 37 : 45} height={compact ? 37 : 45} viewBox="0 0 64 64" fill="none" aria-label="Sarva monogram" role="img">
        <path d="M45.5 9.5C39.4 4.4 29.3 3.4 21.5 6.6C12.1 10.5 8.7 20.1 14.2 27.3C18.4 32.8 27.7 34.3 36.8 36.6C47.1 39.2 53.7 42.7 51.9 51.2C50.1 59.4 39.8 62.5 29.4 60.1C20.5 58 14.4 52.9 11.2 46.7" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
        <path d="M10.2 53.8L27.4 5.5L53.7 57.8M19.3 28.4L39.8 28.4M22.7 18.8L44.6 18.8" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.7 39.2H40.3" stroke={color} strokeWidth="1.5" opacity=".72"/>
      </svg>
      {!compact && <div style={{ lineHeight: 1 }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: 24, letterSpacing: ".15em", fontWeight: 600 }}>SARVA</div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 8, letterSpacing: ".29em", marginTop: 5, opacity: .72 }}>INFOTECH</div>
      </div>}
    </div>
  );
}
