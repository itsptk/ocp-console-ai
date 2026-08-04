import { useState } from 'react'
import { Button, ButtonVariant } from '@patternfly/react-core'
import {
  CaretDownIcon,
  CloneIcon,
  CommentIcon,
  CompressAltIcon,
  ExpandAltIcon,
  ExternalLinkAltIcon,
  InfoCircleIcon,
  OutlinedPaperPlaneIcon,
  PlusIcon,
  TimesIcon,
  TrashIcon,
} from '@patternfly/react-icons'
import {
  LIGHTSPEED_IMPORTANT_NOTICE,
  LIGHTSPEED_NOT_CONFIGURED_MESSAGE,
  LIGHTSPEED_WELCOME_TEXT,
} from '../../constants/lightspeedEntryContent'
import type { LightspeedInstallState, LightspeedPanelLayout } from '../../state/lightspeedPrototypeTypes'
import type { LightspeedDisplayMode } from '../../state/lightspeedTypes'
import { LightspeedAssistantAvatar } from './LightspeedAssistantAvatar'
import { LightspeedChatMessageView } from './LightspeedChatMessageView'
import type { LightspeedChatMessage } from './lightspeedChatTypes'

type Props = {
  displayMode: LightspeedDisplayMode
  installState: LightspeedInstallState
  sidePanelLayout: LightspeedPanelLayout
  /** Existing OLS: popover sits above the corner FAB */
  cornerAnchored?: boolean
  onToggleDisplayMode: () => void
  onClose: () => void
  onClearChat: () => void
  messages: LightspeedChatMessage[]
  isTyping: boolean
  draft: string
  onDraftChange: (value: string) => void
  onSend: () => void
}

export const LightspeedPanel = ({
  displayMode,
  installState,
  sidePanelLayout,
  cornerAnchored = false,
  onToggleDisplayMode,
  onClose,
  onClearChat,
  messages,
  isTyping,
  draft,
  onDraftChange,
  onSend,
}: Props) => {
  const isFullscreen = displayMode === 'fullscreen'
  const isSidePanel = displayMode === 'side'
  const isNotConfigured = installState === 'not-configured'
  const hasConversation = messages.length > 0 || isTyping
  const [resizeTooltipVisible, setResizeTooltipVisible] = useState(false)
  const showResizeHandle = isSidePanel && sidePanelLayout === 'side-panel'

  const panelClass = [
    'co-ls-panel',
    `co-ls-panel--${displayMode}`,
    displayMode === 'side' ? `co-ls-panel--${sidePanelLayout}` : '',
    cornerAnchored ? 'co-ls-panel--corner-fab' : '',
    hasConversation ? 'co-ls-panel--conversation' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const copyConversation = async () => {
    const lines = messages.map((m) => `${m.role === 'user' ? 'You' : 'OpenShift Lightspeed'}: ${m.text}`)
    try {
      await navigator.clipboard.writeText(lines.join('\n\n'))
    } catch {
      /* prototype */
    }
  }

  return (
    <div
      className={panelClass}
      role="dialog"
      aria-label="Red Hat OpenShift Lightspeed"
      aria-modal={isFullscreen}
    >
      {showResizeHandle ? (
        <div
          className="co-ls-panel__resize-handle"
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize panel"
          onPointerDown={(e) => {
            e.preventDefault()
            setResizeTooltipVisible(true)
          }}
          onPointerUp={() => setResizeTooltipVisible(false)}
          onPointerCancel={() => setResizeTooltipVisible(false)}
          onPointerLeave={() => setResizeTooltipVisible(false)}
        >
          <span className="co-ls-panel__resize-grip" aria-hidden />
          {resizeTooltipVisible ? (
            <span className="co-ls-panel__resize-tooltip" role="tooltip">
              Resizing not implemented in prototype
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="co-ls-panel__header">
        <div className="co-ls-panel__header-title">
          <LightspeedAssistantAvatar size={28} className="co-ls-panel__header-mark" />
          <span className="co-ls-panel__header-text">Red Hat OpenShift Lightspeed</span>
        </div>
        <div className="co-ls-panel__header-actions">
          {!isNotConfigured && hasConversation ? (
            <>
              <Button variant={ButtonVariant.plain} aria-label="Clear chat" onClick={onClearChat}>
                <TrashIcon />
              </Button>
              <Button variant={ButtonVariant.plain} aria-label="Copy conversation" onClick={copyConversation}>
                <CloneIcon />
              </Button>
            </>
          ) : null}
          {!isNotConfigured ? (
            <Button
              variant={ButtonVariant.plain}
              aria-label={isFullscreen ? 'Switch to side panel' : 'Switch to full screen'}
              onClick={onToggleDisplayMode}
            >
              {isFullscreen ? <CompressAltIcon /> : <ExpandAltIcon />}
            </Button>
          ) : null}
          <Button variant={ButtonVariant.plain} aria-label="Close" onClick={onClose}>
            <TimesIcon />
          </Button>
        </div>
      </div>

      <div className="co-ls-panel__scroll">
        {isNotConfigured ? (
          <div className="co-ls-panel__important" role="note">
            <div className="co-ls-panel__important-title">
              <InfoCircleIcon aria-hidden />
              <span>OpenShift Lightspeed is not configured</span>
            </div>
            <p className="co-ls-panel__important-text">{LIGHTSPEED_NOT_CONFIGURED_MESSAGE}</p>
          </div>
        ) : (
          <>
            <div className="co-ls-panel__welcome">
              <LightspeedAssistantAvatar size={48} className="co-ls-panel__welcome-mark" />
              <p className="co-ls-panel__welcome-text">{LIGHTSPEED_WELCOME_TEXT}</p>
            </div>
            <div className="co-ls-panel__important" role="note">
              <div className="co-ls-panel__important-title">
                <InfoCircleIcon aria-hidden />
                <span>Important</span>
              </div>
              <p className="co-ls-panel__important-text">{LIGHTSPEED_IMPORTANT_NOTICE}</p>
            </div>

            {hasConversation ? (
              <div className="co-ls-thread">
                {messages.map((message) => (
                  <LightspeedChatMessageView key={message.id} message={message} />
                ))}
                {isTyping ? (
                  <article className="co-ls-msg co-ls-msg--assistant">
                    <div className="co-ls-msg__meta">
                      <LightspeedAssistantAvatar size={24} className="co-ls-msg__avatar co-ls-msg__avatar--assistant" />
                      <span className="co-ls-msg__sender">OpenShift Lightspeed</span>
                      <span className="co-ls-msg__ai-badge">AI</span>
                    </div>
                    <p className="co-ls-msg__typing" aria-live="polite">
                      Lightspeed is typing…
                    </p>
                  </article>
                ) : null}
              </div>
            ) : null}
          </>
        )}
      </div>

      {!isNotConfigured ? (
        <div className="co-ls-panel__footer">
          <div className="co-ls-composer">
            <textarea
              className="co-ls-composer__input"
              aria-label="Ask a question"
              placeholder="Ask a question..."
              rows={3}
              value={draft}
              onChange={(e) => onDraftChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault()
                  onSend()
                }
              }}
            />
            <div className="co-ls-composer__toolbar">
              <button type="button" className="co-ls-composer__icon-btn" aria-label="Add attachment">
                <PlusIcon aria-hidden />
              </button>
              <button type="button" className="co-ls-composer__mode" aria-haspopup="listbox">
                <CommentIcon aria-hidden />
                <span>Ask</span>
                <CaretDownIcon aria-hidden />
              </button>
              <div className="co-ls-composer__spacer" />
              <button
                type="button"
                className="co-ls-composer__send"
                aria-label="Send message"
                disabled={!draft.trim() || isTyping}
                onClick={onSend}
              >
                <OutlinedPaperPlaneIcon aria-hidden />
              </button>
            </div>
          </div>
          <p className="co-ls-disclaimer">Always review AI generated content prior to use.</p>
          <p className="co-ls-disclaimer co-ls-disclaimer--secondary">
            For questions or feedback about OpenShift Lightspeed,{' '}
            <a
              href="mailto:openshift-lightspeed-feedback@redhat.com"
              className="co-ls-disclaimer__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              email the Red Hat team
              <ExternalLinkAltIcon aria-hidden />
            </a>
            .
          </p>
        </div>
      ) : null}
    </div>
  )
}

export type { LightspeedChatMessage } from './lightspeedChatTypes'
