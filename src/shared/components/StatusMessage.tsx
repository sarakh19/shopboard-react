import type { ReactNode } from 'react'

interface StatusMessageProps {
  tone: 'info' | 'error'
  title: string
  // Optional extra content, such as a Retry button (composition via children).
  children?: ReactNode
}

function StatusMessage({ tone, title, children }: StatusMessageProps) {
  return (
    <div
      className={`status status--${tone}`}
      role={tone === 'error' ? 'alert' : 'status'}
    >
      <p className="status__title">{title}</p>
      {children}
    </div>
  )
}

export default StatusMessage
