import type { ReactElement } from 'react'
import type { IconType } from 'react-icons'

interface TagProps {
  label: string
  Icon: IconType
}

function Tag({ label, Icon }: TagProps): ReactElement {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg bg-accent-ink/70 px-3 py-1.5 text-sm font-semibold text-accent">
      <Icon aria-hidden="true" />
      {label}
    </span>
  )
}

export default Tag
