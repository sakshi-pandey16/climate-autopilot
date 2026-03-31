import React from 'react'

interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  disabled?: boolean
  icon?: string
  fullWidth?: boolean
}

const styles: Record<string, React.CSSProperties> = {
  base: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: '9px 18px', borderRadius: 8, border: 'none',
    fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600,
    cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap',
  },
  primary: {
    background: 'linear-gradient(135deg, #00ffcc22, #00c3ff22)',
    border: '1px solid #00ffcc55',
    color: '#00ffcc',
  },
  secondary: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
    color: '#f0f0f0',
  },
  danger: {
    background: 'rgba(255,68,102,0.1)',
    border: '1px solid rgba(255,68,102,0.4)',
    color: '#ff4466',
  },
  ghost: {
    background: 'transparent',
    border: '1px solid transparent',
    color: '#8a8a9a',
  },
}

export default function Button({ label, onClick, variant = 'primary', disabled, icon, fullWidth }: ButtonProps) {
  const variantStyle = styles[variant]
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles.base,
        ...variantStyle,
        width: fullWidth ? '100%' : undefined,
        opacity: disabled ? 0.4 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
      onMouseEnter={e => {
        if (!disabled) (e.currentTarget as HTMLButtonElement).style.filter = 'brightness(1.2)'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.filter = 'none'
      }}
    >
      {icon && <span>{icon}</span>}
      {label}
    </button>
  )
}
