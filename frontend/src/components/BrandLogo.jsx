// KONG SZTRONG identity lockup. Exercise media and training UI remain independent of branding.

/** Kong icon mark, sized by height. */
export function BrandMark({ height = 28, className, style }) {
  return (
    <img className={className} src="./kong-180.png" alt="" width={height} height={height}
      style={{ flex: 'none', borderRadius: '24%', ...style }} />
  )
}

export default function BrandLogo({ size = 30, as: Tag = 'span', className = '', style }) {
  return (
    <Tag className={('brand-lockup ' + className).trim()} dir="ltr" style={{ fontSize: size, ...style }}>
      <BrandMark height={size * 2.5} className="brand-lockup-mark" />
      <span><span className="brand-lockup-kong">KONG</span><span className="brand-lockup-sztrong">SZTRONG</span></span>
    </Tag>
  )
}
