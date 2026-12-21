import { useEffect, useRef, type RefObject } from 'react'

// showModal() dá de graça o foco preso no diálogo, o Esc e o fundo inerte; por isso o <dialog> nativo é aberto por código.
export function useModalDialog(isOpen: boolean): RefObject<HTMLDialogElement | null> {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog?.open) {
      dialog?.showModal()
    }
    if (!isOpen && dialog?.open) {
      dialog.close()
    }
  }, [isOpen])

  return dialogRef
}
