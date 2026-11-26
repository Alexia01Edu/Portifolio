import type { HTMLAttributes, ReactNode } from 'react'

type FrameProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'section' | 'header' | 'footer'
  children: ReactNode
}

export function MangaFrame({ as: Element = 'div', className = '', children, ...props }: FrameProps) {
  return <Element className={`manga-frame ${className}`} {...props}>{children}</Element>
}

