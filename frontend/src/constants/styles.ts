export const FOCUS_RING_CLASSES = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export const CARD_FACE_CLASSES =
  'absolute inset-0 overflow-hidden rounded-2xl shadow-2xl shadow-black/60 ring-1 ring-foreground/10 backface-hidden'

export type ButtonVariant = 'primary' | 'outline'

export const BUTTON_BASE_CLASSES =
  'inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-4 py-3 text-sm font-semibold sm:px-7 sm:py-3.5 sm:text-base whitespace-nowrap transition-colors aria-disabled:cursor-wait disabled:cursor-not-allowed disabled:bg-disabled disabled:text-muted'

export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-ink not-aria-disabled:enabled:hover:bg-accent-hover aria-disabled:bg-disabled aria-disabled:text-muted',
  outline:
    'border-[1.5px] border-foreground/35 bg-background/50 text-foreground backdrop-blur-sm not-aria-disabled:enabled:hover:border-foreground/70 aria-disabled:text-muted',
}
