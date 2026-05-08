import { useRef, useState } from 'react'
import { useCurrentPageContext } from '../../state/useLightspeedPageContext'
import { useLightspeedUi } from '../../state/useLightspeedUi'
import { LightspeedMark } from './LightspeedMark'

/** Masthead omnibox + context pill + Open button. */
export const LightspeedMastheadBar = () => {
  const { open, openWithContext } = useLightspeedUi()
  const pageCtx = useCurrentPageContext()

  const [value, setValue] = useState('')
  // Track which source the pill was dismissed for; comparing to current source
  // means navigating to a new resource automatically re-shows the pill.
  const [dismissedSource, setDismissedSource] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const pillActive = pageCtx !== null && dismissedSource !== pageCtx.source

  const submit = () => {
    const text = value.trim()
    if (!text) return
    setValue('')

    if (pillActive && pageCtx) {
      // Context pill is attached — open as side panel with resource context
      openWithContext({
        source: pageCtx.source,
        title: pageCtx.title,
        summary: pageCtx.summary,
        autoSubmit: true,
        suggestedPrompt: text,
        displayMode: 'side',
      })
    } else {
      // No context — open fullscreen for a generic query
      openWithContext({
        source: 'masthead-bar',
        title: 'Ask OpenShift Lightspeed',
        autoSubmit: true,
        suggestedPrompt: text,
        displayMode: 'fullscreen',
      })
    }
    inputRef.current?.blur()
  }

  return (
    <div className="co-ls-masthead-bar-wrap">
      <div className="co-ls-masthead-bar" role="search">
        <span className="co-ls-masthead-bar__icon" aria-hidden>
          <LightspeedMark size={18} />
        </span>
        <input
          ref={inputRef}
          className="co-ls-masthead-bar__input"
          type="text"
          placeholder="Ask Lightspeed anything..."
          aria-label="Ask Lightspeed anything"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              submit()
            }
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
      <button
        type="button"
        className="co-ls-masthead-open"
        onClick={open}
      >
        Open
      </button>
    </div>
  )
}
