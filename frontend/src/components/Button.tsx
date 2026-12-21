import type { ReactElement } from 'react'
import type { IconType } from 'react-icons'
import {
  BUTTON_BASE_CLASSES,
  BUTTON_VARIANT_CLASSES,
  FOCUS_RING_CLASSES,
  type ButtonVariant,
} from '../constants/styles.ts'

interface ButtonProps {
  label: string
  Icon: IconType
  variant: ButtonVariant
  type: 'button' | 'submit'
  isBusy?: boolean
  isDisabled?: boolean
  onClick?: () => void
}

function Button({
  label,
  Icon,
  variant,
  type,
  isBusy = false,
  isDisabled = false,
  onClick,
}: ButtonProps): ReactElement {
  // Ocupado usa aria-disabled em vez de disabled: botão desabilitado perde o foco do teclado.
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-disabled={isBusy}
      className={`${BUTTON_BASE_CLASSES} ${BUTTON_VARIANT_CLASSES[variant]} ${FOCUS_RING_CLASSES}`}
    >
      <Icon aria-hidden="true" />
      {label}
    </button>
  )
}

export default Button
