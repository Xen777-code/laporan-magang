import { asset } from '../../utils/asset'

// Lambang resmi Kementerian Kesehatan RI (bagian emblem).
// Memakai file SVG resmi di public/assets/logo-kemenkes-mark.svg.
export default function LogoMark({ className = '', size = 32 }) {
  return (
    <img
      src={asset('assets/logo-kemenkes-mark.svg')}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain ${className}`}
    />
  )
}
