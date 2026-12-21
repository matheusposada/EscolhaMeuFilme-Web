import type { ReactElement } from 'react'
import { FaUser } from 'react-icons/fa6'
import type { CastMember } from '../types/movie.ts'

interface CastMemberItemProps {
  member: CastMember
}

const AVATAR_CLASSES = 'size-10 rounded-full ring-1 ring-foreground/20 sm:size-14 lg:size-16'

function CastMemberItem({ member }: CastMemberItemProps): ReactElement {
  return (
    <li className="flex min-w-0 flex-col items-center text-center">
      {member.photoUrl ? (
        <img src={member.photoUrl} alt="" className={`${AVATAR_CLASSES} object-cover`} />
      ) : (
        <span aria-hidden="true" className={`${AVATAR_CLASSES} grid place-items-center bg-surface text-muted`}>
          <FaUser />
        </span>
      )}
      <span className="mt-1 line-clamp-2 text-[10px] leading-tight font-semibold sm:text-xs">{member.name}</span>
      {member.character && (
        <span className="hidden text-[11px] leading-tight text-muted sm:line-clamp-1">{member.character}</span>
      )}
    </li>
  )
}

export default CastMemberItem
