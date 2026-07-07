import { useEffect, useRef } from 'react'
import {
  LIGHTSPEED_LEGAL_NOTICE,
  getClusterSuggestedPrompts,
  getContextualSuggestedPrompts,
} from '../../constants/lightspeedEntryContent'
import type { PageResourceContext } from '../../state/lightspeedPageContextStore'

type Props = {
  anchorRef: React.RefObject<HTMLElement | null>
  dismissBoundaryRef?: React.RefObject<HTMLElement | null>
  isOpen: boolean
  onClose: () => void
  onSelectPrompt: (prompt: string) => void
  pageCtx: PageResourceContext | null
}

function PromptList({
  prompts,
  onSelectPrompt,
  onClose,
}: {
  prompts: string[]
  onSelectPrompt: (prompt: string) => void
  onClose: () => void
}) {
  return (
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
  )
}

/** JTBD-informed mega menu — shown when the omnibar is focused. */
export const LightspeedEntryPopover = ({
  anchorRef,
  dismissBoundaryRef,
  isOpen,
  onClose,
  onSelectPrompt,
  pageCtx,
}: Props) => {
  const popoverRef = useRef<HTMLDivElement>(null)
  const hasResourceContext = pageCtx !== null
  const prompts = hasResourceContext && pageCtx
    ? getContextualSuggestedPrompts(pageCtx)
    : getClusterSuggestedPrompts()

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node
      if (popoverRef.current?.contains(target)) return
      if (anchorRef.current?.contains(target)) return
      if (dismissBoundaryRef?.current?.contains(target)) return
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
  }, [isOpen, onClose, anchorRef, dismissBoundaryRef])

  if (!isOpen || !anchorRef.current) return null

  const rect = anchorRef.current.getBoundingClientRect()
  const menuWidth = rect.width
  const top = rect.bottom + 8
  const left = rect.left

  return (
    <div
      ref={popoverRef}
      className={[
        'co-ls-entry-popover',
        hasResourceContext ? 'co-ls-entry-popover--contextual' : 'co-ls-entry-popover--cluster',
      ].join(' ')}
      role="dialog"
      aria-label="OpenShift Lightspeed suggestions"
      style={{ top: `${top}px`, left: `${left}px`, width: `${menuWidth}px` }}
    >
      {hasResourceContext && pageCtx ? (
        <p className="co-ls-entry-popover__context-banner" role="status">
          Including context: {pageCtx.title}
        </p>
      ) : null}

      <div className="co-ls-entry-popover__prompts">
        <h2 className="co-ls-entry-popover__heading">Suggested Prompts</h2>
        <PromptList prompts={prompts} onSelectPrompt={onSelectPrompt} onClose={onClose} />
      </div>

      <footer className="co-ls-entry-popover__legal">
        <p className="co-ls-entry-popover__legal-text">{LIGHTSPEED_LEGAL_NOTICE}</p>
      </footer>
    </div>
  )
}
