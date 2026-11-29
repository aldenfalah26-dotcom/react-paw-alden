import type { ReactNode } from 'react'

// Mendefinisikan tipe props untuk komponen tombol reusable
interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'danger'
  size?: 'md' | 'sm'
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  ariaLabel?: string
}

// Komponen tombol serbaguna yang dapat digunakan kembali di berbagai bagian aplikasi
function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  ariaLabel,
}: ButtonProps) {
  const variantClass = variant === 'primary' ? 'button' : `button button-${variant}`
  const sizeClass = size === 'sm' ? 'button-sm' : ''

  return (
    <button
      type={type}
      className={`${variantClass} ${sizeClass}`.trim()}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}

export default Button