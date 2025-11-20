type ToastProps = {
  message: string
  show: boolean
}

export function Toast({ message, show }: ToastProps) {
  if (!show) return null

  return (
    <div className="toast shadow" role="status" aria-live="polite">
      {message}
    </div>
  )
}

