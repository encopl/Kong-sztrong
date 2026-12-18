// KONG SZTRONG identity lockup. Exercise media and training UI remain independent of branding.

/** Kong icon mark, sized by height. */
export function BrandMark({ height = 28, className, style }) {
  return (
    <svg className={className} viewBox="0 0 512 512" width={height} height={height}
      aria-hidden="true" focusable="false" style={{ flex: 'none', ...style }}>
      <rect width="512" height="512" rx="112" fill="#0c0e12"/>
      <path d="M142 122 174 72 224 112 256 58 288 112 338 72 370 122 356 164H156Z" fill="#f5c451"/>
      <path d="M120 226 91 188 85 270 126 316M392 226 421 188 427 270 386 316" fill="#292d34" stroke="#f4f4f5" strokeWidth="15" strokeLinejoin="round"/>
      <path d="M137 177Q256 126 375 177L402 269Q397 365 329 410Q256 454 183 410Q115 365 110 269Z" fill="#343942" stroke="#f4f4f5" strokeWidth="16"/>
      <path d="M145 218Q181 180 224 203L256 230 288 203Q331 180 367 218L355 273Q331 294 298 285L256 267 214 285Q181 294 157 273Z" fill="#0c0e12"/>
      <rect x="139" y="221" width="104" height="63" rx="20" fill="#0c0e12" stroke="#e11d48" strokeWidth="13"/>
      <rect x="269" y="221" width="104" height="63" rx="20" fill="#0c0e12" stroke="#e11d48" strokeWidth="13"/>
      <path d="M243 244Q256 235 269 244M137 239 112 230M375 239 400 230" fill="none" stroke="#e11d48" strokeWidth="12" strokeLinecap="round"/>
      <path d="M166 315Q256 285 346 315L365 355Q331 401 256 402Q181 401 147 355Z" fill="#b9bec7"/>
      <path d="M218 328Q256 308 294 328L281 350H231Z" fill="#0c0e12"/>
      <path d="M206 371Q256 390 306 371" fill="none" stroke="#0c0e12" strokeWidth="13" strokeLinecap="round"/>
      <path d="M104 236Q85 95 256 93Q427 95 408 236" fill="none" stroke="#e11d48" strokeWidth="20" strokeLinecap="round"/>
      <rect x="87" y="225" width="35" height="78" rx="16" fill="#e11d48"/><rect x="390" y="225" width="35" height="78" rx="16" fill="#e11d48"/>
    </svg>
  )
}

export default function BrandLogo({ size = 30, as: Tag = 'span', className = '', style }) {
  return (
    <Tag className={('brand-lockup ' + className).trim()} dir="ltr" style={{ fontSize: size, ...style }}>
      <BrandMark height={size * 1.15} className="brand-lockup-mark" />
      <span className="brand-lockup-kong">KONG</span><span className="brand-lockup-sztrong">SZTRONG</span>
    </Tag>
  )
}
