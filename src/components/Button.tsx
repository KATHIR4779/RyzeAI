import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react'
import './Button.css'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  as?: 'button' | 'a'
  href?: string
}

interface AnchorButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  as: 'a'
  href: string
}

type ButtonComponentProps = ButtonProps | AnchorButtonProps;

const Button = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  as = 'button',
  href,
  ...props
}: ButtonComponentProps) => {
  const baseClasses = `btn btn-${variant} btn-${size} ${className}`.trim()

  if (as === 'a') {
    return (
      <a href={href} className={baseClasses} {...props as AnchorHTMLAttributes<HTMLAnchorElement>}>
        {children}
      </a>
    )
  }

  return (
    <button className={baseClasses} {...props as ButtonHTMLAttributes<HTMLButtonElement>}>
      {children}
    </button>
  )
}

export default Button

