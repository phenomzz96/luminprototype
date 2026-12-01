/** Hình minh họa đèn LUMIN (dáng quả trứng, đế tím) – hiển thị khi chưa có ảnh sản phẩm thật. */
export function LampIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 480" className={className} role="img" aria-label="Hình minh họa đèn LUMIN (ảnh giữ chỗ)">
      <defs>
        <radialGradient id="lamp-halo" cx="50%" cy="44%" r="50%">
          <stop offset="0" stopColor="#fff3df" />
          <stop offset="0.3" stopColor="#ffe2b8" stopOpacity="0.85" />
          <stop offset="0.62" stopColor="#d9c9ff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#c9b6ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lamp-shade" cx="50%" cy="48%" r="62%">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.55" stopColor="#fff1dc" />
          <stop offset="1" stopColor="#f3e6ff" />
        </radialGradient>
        <radialGradient id="lamp-star-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd08a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lamp-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d7c8ff" />
          <stop offset="1" stopColor="#b7a0f2" />
        </linearGradient>
        <linearGradient id="lamp-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cdbbff" />
          <stop offset="1" stopColor="#b39cf0" />
        </linearGradient>
      </defs>

      <ellipse cx="200" cy="214" rx="196" ry="196" fill="url(#lamp-halo)" />

      {/* Chụp đèn dáng quả trứng */}
      <path
        d="M200 70c-70 0-116 64-116 150 0 46 16 80 40 102h152c24-22 40-56 40-102 0-86-46-150-116-150z"
        fill="url(#lamp-shade)"
      />
      <ellipse cx="200" cy="80" rx="36" ry="12" fill="url(#lamp-cap)" />
      <ellipse cx="200" cy="78" rx="22" ry="6" fill="#efe7ff" />

      {/* Ngôi sao phát sáng */}
      <circle cx="200" cy="200" r="70" fill="url(#lamp-star-glow)" />
      <path
        d="M200 140c3.5 33 27 56.5 60 60-33 3.5-56.5 27-60 60-3.5-33-27-56.5-60-60 33-3.5 56.5-27 60-60z"
        fill="#ffcf7d"
      />

      {/* Đế đèn tím + nút bấm */}
      <path d="M118 318h164c8 0 14 6 14 14v24c0 22-42 34-96 34s-96-12-96-34v-24c0-8 6-14 14-14z" fill="url(#lamp-base)" />
      <ellipse cx="200" cy="318" rx="82" ry="10" fill="#fff4e2" opacity="0.9" />
      <g fill="none" stroke="#7a62c9" strokeWidth="2.5" opacity="0.75">
        <circle cx="166" cy="352" r="9" />
        <circle cx="200" cy="354" r="10" />
        <circle cx="234" cy="352" r="9" />
      </g>
      <path d="M118 378c22 10 52 14 82 14s60-4 82-14" fill="none" stroke="#ffd9a6" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <ellipse cx="200" cy="432" rx="132" ry="12" fill="#2a2348" opacity="0.07" />
    </svg>
  );
}
