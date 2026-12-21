import { useId, type ReactElement } from 'react'
import { UI_TEXT } from '../constants/messages.ts'
import { FOCUS_RING_CLASSES } from '../constants/styles.ts'
import { useIsOverflowing } from '../hooks/useIsOverflowing.ts'
import { useToggle } from '../hooks/useToggle.ts'

interface ExpandableTextProps {
  text: string
}

function ExpandableText({ text }: ExpandableTextProps): ReactElement {
  const [isExpanded, toggleExpanded] = useToggle(false)
  const [textRef, isOverflowing] = useIsOverflowing<HTMLParagraphElement>()
  const textId = useId()
  const hasToggle = isExpanded || isOverflowing

  return (
    <div>
      <p id={textId} ref={textRef} className={`leading-relaxed text-foreground/85 ${isExpanded ? '' : 'line-clamp-4'}`}>
        {text}
      </p>
      {hasToggle && (
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={textId}
          onClick={toggleExpanded}
          className={`mt-1 cursor-pointer rounded-sm text-sm font-semibold text-accent underline-offset-4 hover:underline ${FOCUS_RING_CLASSES}`}
        >
          {isExpanded ? UI_TEXT.readLess : UI_TEXT.readMore}
        </button>
      )}
    </div>
  )
}

export default ExpandableText
