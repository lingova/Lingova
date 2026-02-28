'use client'

import React from 'react'
import { clsx } from 'clsx'

// Button variants
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  isLoading?: boolean
  shadow?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  children: React.ReactNode
  as?: React.ElementType
}

/**
 * Reusable Button Component
 * Supports primary, secondary, outline, and ghost variants
 * With loading state and icon support
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  shadow = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled,
  as: Component = 'button',
  ...props
}: ButtonProps) {
  // Base styles
  const baseStyles = 'inline-flex items-center justify-center font-display font-medium rounded-pill transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 active-scale cursor-pointer'

  // Variant styles
  const variantStyles: Record<ButtonVariant, string> = {
    primary: 'bg-gradient-accent text-white hover:shadow-xl hover:shadow-accent/40 hover:-translate-y-0.5 border border-transparent',
    secondary: 'bg-surface-light text-primary-900 border border-primary-100 hover:border-primary-300 hover:bg-primary-50 shadow-soft hover:shadow-card',
    outline: 'bg-transparent border-2 border-accent text-accent hover:bg-accent/5 hover:text-accent-dark',
    ghost: 'text-primary-600 hover:text-accent hover:bg-accent/5',
  }

  // Size styles
  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-semibold',
    xl: 'px-8 py-4 text-lg md:text-xl font-bold',
  }

  const disabledStyles = 'opacity-50 cursor-not-allowed pointer-events-none'

  return (
    <Component
      className={clsx(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        fullWidth && 'w-full',
        shadow && 'shadow-lg shadow-accent/30',
        (disabled || isLoading) && disabledStyles,
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Loading...
        </>
      ) : (
        <>
          {leftIcon && <span className="mr-2 rtl:mr-0 rtl:ml-2">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="ml-2 rtl:ml-0 rtl:mr-2">{rightIcon}</span>}
        </>
      )}
    </Component>
  )
}
