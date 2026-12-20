import type { ReactElement } from 'react'
import { FaCircleExclamation } from 'react-icons/fa6'

interface ErrorMessageProps {
  message: string
}

function ErrorMessage({ message }: ErrorMessageProps): ReactElement {
  return (
    <p
      role="alert"
      className="mb-6 flex items-center justify-center gap-2 rounded-[10px] border border-danger/30 bg-danger/10 p-4 text-center text-sm text-danger"
    >
      <FaCircleExclamation aria-hidden="true" className="shrink-0" />
      {message}
    </p>
  )
}

export default ErrorMessage
