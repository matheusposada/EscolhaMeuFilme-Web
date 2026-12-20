import type { ReactElement } from 'react'

interface TagProps {
  label: string
}

function Tag({ label }: TagProps): ReactElement {
  return <span className="inline-block rounded-full border-[1.5px] border-accent px-2.5 py-1 text-sm">{label}</span>
}

export default Tag
