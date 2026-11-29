/** Hình minh họa đèn trừu tượng – hiển thị khi chưa có ảnh sản phẩm thật. */
export function LampIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 480" className={className} role="img" aria-label="Hình minh họa đèn LUMIN (ảnh giữ chỗ)">
      <defs>
        <radialGradient id="lamp-glow" cx="50%" cy="46%" r="50%">
          <stop offset="0" stopColor="#fff4d6" />
          <stop offset="0.35" stopColor="#ffe09a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f6c867" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lamp-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#f7deaa" />
        </linearGradient>
        <linearGradient id="lamp-base" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a352f" />
          <stop offset="0.5" stopColor="#5a5148" />
          <stop offset="1" stopColor="#2b2722" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="220" rx="190" ry="190" fill="url(#lamp-glow)" />
      <path
        d="M200 86c-70 0-118 58-118 134 0 34 12 58 30 76h176c18-18 30-42 30-76 0-76-48-134-118-134z"
        fill="url(#lamp-shade)"
      />
      <path d="M118 290c18 14 46 22 82 22s64-8 82-22" fill="none" stroke="#e9c27a" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="200" cy="214" rx="46" ry="46" fill="#fff8e6" opacity="0.85" />
      <rect x="182" y="306" width="36" height="86" rx="10" fill="url(#lamp-base)" />
      <ellipse cx="200" cy="404" rx="92" ry="20" fill="url(#lamp-base)" />
      <ellipse cx="200" cy="440" rx="130" ry="12" fill="#23201c" opacity="0.08" />
    </svg>
  );
}
