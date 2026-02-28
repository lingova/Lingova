'use client'

import React from 'react'
import { clsx } from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  variant?: 'default' | 'glass' | 'glass-strong' | 'glass-dark'
}

/**
 * Reusable Card Component
 * Clean, minimal design with soft shadows and rounded corners
 * Supports glassmorphism variants
 */
export default function Card({
  children,
  className,
  hoverable = false,
  padding = 'md',
  variant = 'default',
}: CardProps) {
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  const variantStyles = {
    default: 'bg-surface-light rounded-card shadow-card border border-primary-50',
    glass: 'card-glass',
    'glass-strong': 'card-glass-strong',
    'glass-dark': 'card-glass-dark',
  }

  return (
    <div
      className={clsx(
        variantStyles[variant],
        paddingStyles[padding],
        hoverable && 'transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 active:scale-[0.98] cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}

// Card Header component
export function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={clsx('mb-4', className)}>
      {children}
    </div>
  )
}

// Card Title component
export function CardTitle({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <h3 className={clsx('text-xl font-semibold text-gray-800', className)}>
      {children}
    </h3>
  )
}

// Card Description component
export function CardDescription({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p className={clsx('text-gray-600 mt-2', className)}>
      {children}
    </p>
  )
}

// Card Content component
export function CardContent({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={clsx(className)}>
      {children}
    </div>
  )
}

// Card Footer component
export function CardFooter({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={clsx('mt-6 pt-4 border-t border-gray-100', className)}>
      {children}
    </div>
  )
}
