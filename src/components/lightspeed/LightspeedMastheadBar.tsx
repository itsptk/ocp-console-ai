import { useRef, useState } from 'react'
import { Button, ButtonVariant } from '@patternfly/react-core'
import { getMastheadAriaLabel, getMastheadPlaceholder } from '../../constants/lightspeedEntryContent'
import { useLightspeedPrototype } from '../../state/lightspeedPrototypeContext'
import { useCurrentPageContext } from '../../state/useLightspeedPageContext'
import { useLightspeedUi } from '../../state/useLightspeedUi'
import { LightspeedEntryPopover } from './LightspeedEntryPopover'
import { LightspeedAssistantAvatar } from './LightspeedAssistantAvatar'

/** Masthead omnibox + context pill + Open button. */
export const LightspeedMastheadBar = () => {
  const { installState, chatEnabled, assistantAvatar } = useLightspeedPrototype()
  const { open, openWithContext } = useLightspeedUi()
  const pageCtx = useCurrentPageContext()

  const [value, setValue] = useState('')
  const [dismissedSource, setDismissedSource] = useState<string | null>(null)
  const [popoverOpen, setPopoverOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const pillActive = pageCtx !== null && dismissedSource !== pageCtx.source
  const placeholder = getMastheadPlaceholder(pageCtx, pillActive)
  const ariaLabel = getMastheadAriaLabel(pageCtx, pillActive)
  const isNotConfigured = installState === 'not-configured'
  const barIconSize = assistantAvatar === 'product-mark' ? 18 : 16

  const launchWithText = (text: string) => {
    if (!text.trim() || isNotConfigured) return

    if (pillActive && pageCtx) {
      openWithContext({
        source: pageCtx.source,
        title: pageCtx.title,
        summary: pageCtx.summary,
        autoSubmit: true,
        suggestedPrompt: text,
        displayMode: 'side',
      })
    } else {
      openWithContext({
        source: 'masthead-bar',
        title: 'Ask OpenShift Lightspeed',
        autoSubmit: true,
        suggestedPrompt: text,
        displayMode: 'fullscreen',
      })
    }
    setValue('')
    setPopoverOpen(false)
    inputRef.current?.blur()
  }

  const submit = () => {
    if (!chatEnabled) return
    launchWithText(value.trim())
  }

  const handleFocus = () => {
    if (chatEnabled) setPopoverOpen(true)
  }

  const handleSelectPrompt = (prompt: string) => {
    setValue(prompt)
    launchWithText(prompt)
  }

  if (isNotConfigured) {
    return (
      <div className="co-ls-masthead-bar-wrap">
        <div className="co-ls-masthead-bar co-ls-masthead-bar--disabled" aria-disabled="true">
          <span className="co-ls-masthead-bar__icon" aria-hidden>
            <LightspeedAssistantAvatar size={barIconSize} />
          </span>
          <span className="co-ls-masthead-bar__disabled-text">OpenShift Lightspeed is not configured</span>
        </div>
        <Button variant={ButtonVariant.secondary} className="co-ls-masthead-open" onClick={open}>
          Configure
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="co-ls-masthead-bar-wrap" ref={wrapRef}>
        <div className="co-ls-masthead-bar" ref={barRef}>
          <span className="co-ls-masthead-bar__icon" aria-hidden>
            <LightspeedAssistantAvatar size={barIconSize} />
          </span>
          <input
            ref={inputRef}
            className="co-ls-masthead-bar__input"
            type="text"
            placeholder={placeholder}
            aria-label={ariaLabel}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={handleFocus}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                submit()
              }
              if (e.key === 'Escape') setPopoverOpen(false)
            }}
          />
          {pillActive && pageCtx ? (
            <span className="co-ls-masthead-pill">
              <span className="co-ls-masthead-pill__label">+ {pageCtx.title}</span>
              <button
                type="button"
                className="co-ls-masthead-pill__dismiss"
                aria-label={`Remove context: ${pageCtx.title}`}
                onClick={() => setDismissedSource(pageCtx.source)}
              >
                ×
              </button>
            </span>
          ) : null}
          <button
            type="button"
            className="co-ls-masthead-bar__send"
            aria-label="Send to Lightspeed"
            disabled={!value.trim()}
            onClick={submit}
          >
            ↵
          </button>
        </div>
        <button type="button" className="co-ls-masthead-open" onClick={open}>
          Open
        </button>
      </div>
      <LightspeedEntryPopover
        anchorRef={barRef}
        dismissBoundaryRef={wrapRef}
        isOpen={popoverOpen && chatEnabled}
        onClose={() => setPopoverOpen(false)}
        onSelectPrompt={handleSelectPrompt}
        pageCtx={pillActive ? pageCtx : null}
      />
    </>
  )
}
