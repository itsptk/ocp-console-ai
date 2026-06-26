import { useEffect, useRef } from 'react'
import { LIGHTSPEED_LEGAL_NOTICE, getExamplePrompts } from '../../constants/lightspeedEntryContent'
import type { PageResourceContext } from '../../state/lightspeedPageContextStore'

type Props = {
  anchorRef: React.RefObject<HTMLElement | null>
  isOpen: boolean
  onClose: () => void
  onSelectPrompt: (prompt: string) => void
  pageCtx: PageResourceContext | null
}

/** Legal transparency + example prompts — shown when the omnibar is focused. */
export const LightspeedEntryPopover = ({
  anchorRef,
  isOpen,
  onClose,
  onSelectPrompt,
  pageCtx,
}: Props) => {
  const popoverRef = useRef<HTMLDivElement>(null)
  const prompts = getExamplePrompts(pageCtx)

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node
      if (popoverRef.current?.contains(target)) return
      if (anchorRef.current?.contains(target)) return
      onClose()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose, anchorRef])

  if (!isOpen || !anchorRef.current) return null

  const rect = anchorRef.current.getBoundingClientRect()
  const top = rect.bottom + 8
  const left = Math.max(12, Math.min(rect.left, window.innerWidth - 380 - 12))

  return (
    <div
      ref={popoverRef}
      className="co-ls-entry-popover"
      role="dialog"
      aria-label="OpenShift Lightspeed"
      style={{ top: `${top}px`, left: `${left}px` }}
    >
      <div className="co-ls-entry-popover__legal">
        <p className="co-ls-entry-popover__legal-label">AI transparency notice</p>
        <p className="co-ls-entry-popover__legal-text">{LIGHTSPEED_LEGAL_NOTICE}</p>
      </div>

      <div className="co-ls-entry-popover__prompts">
        <p className="co-ls-entry-popover__prompts-label">
          {pageCtx ? `Try asking about ${pageCtx.title}` : 'Example prompts'}
        </p>
        <ul className="co-ls-entry-popover__prompt-list">
          {prompts.map((prompt) => (
            <li key={prompt}>
              <button
                type="button"
                className="co-ls-entry-popover__prompt-chip"
                onClick={() => {
                  onSelectPrompt(prompt)
                  onClose()
                }}
              >
                {prompt}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
