import {
  Alert,
  Button,
  ButtonVariant,
  Flex,
  FlexItem,
  TextArea,
  Title,
} from '@patternfly/react-core'
import {
  CaretDownIcon,
  CompressAltIcon,
  ExpandAltIcon,
  OutlinedPaperPlaneIcon,
  PlusIcon,
  TimesIcon,
} from '@patternfly/react-icons'
import type { LightspeedDisplayMode, LightspeedLaunchContext } from '../../state/lightspeedTypes'
import { LightspeedMark } from './LightspeedMark'

export type LightspeedChatMessage = {
  id: string
  role: 'user' | 'assistant'
  text: string
}

type Props = {
  displayMode: LightspeedDisplayMode
  onToggleDisplayMode: () => void
  onClose: () => void
  activeContext: LightspeedLaunchContext | null
  onDismissContext: () => void
  messages: LightspeedChatMessage[]
  isTyping: boolean
  draft: string
  onDraftChange: (value: string) => void
  onSend: () => void
}

export const LightspeedPanel = ({
  displayMode,
  onToggleDisplayMode,
  onClose,
  activeContext,
  onDismissContext,
  messages,
  isTyping,
  draft,
  onDraftChange,
  onSend,
}: Props) => {
  const isFullscreen = displayMode === 'fullscreen'

  return (
    <div
      className={`co-ls-panel co-ls-panel--${displayMode}`}
      role="dialog"
      aria-label="Red Hat OpenShift Lightspeed"
      aria-modal={isFullscreen}
    >
      <div className="co-ls-panel__header">
        <div className="co-ls-panel__header-title">
          <LightspeedMark size={28} />
          <span className="co-ls-panel__header-text">Red Hat OpenShift Lightspeed</span>
        </div>
        <Flex gap={{ default: 'gapNone' }} alignItems={{ default: 'alignItemsCenter' }}>
          <FlexItem>
            <Button
              variant={ButtonVariant.plain}
              aria-label={isFullscreen ? 'Switch to side panel' : 'Switch to full screen'}
              onClick={onToggleDisplayMode}
            >
              {isFullscreen ? <CompressAltIcon /> : <ExpandAltIcon />}
            </Button>
          </FlexItem>
          <FlexItem>
            <Button variant={ButtonVariant.plain} aria-label="Close" onClick={onClose}>
              <TimesIcon />
            </Button>
          </FlexItem>
        </Flex>
      </div>

      <div className="co-ls-panel__scroll">
        <div className="co-ls-panel__intro">
          <LightspeedMark size={40} className="co-ls-panel__intro-mark" />
          <p className="co-ls-panel__intro-text">
            Explore deeper insights, engage in meaningful discussions, and unlock new possibilities with Red Hat OpenShift
            Lightspeed. Answers are provided by generative AI technology; use appropriate caution when following recommendations.
          </p>
        </div>

        <Alert variant="info" isInline title="Important">
          This is a static demo. No data is sent to a model. Do not enter secrets. In a real cluster, follow your
          organization&apos;s policies for AI-assisted operations.
        </Alert>

        {messages.length > 0 || isTyping ? (
          <div className="co-ls-messages">
            <Title headingLevel="h3" size="md">
              Chat (demo)
            </Title>
            {messages.map((m) => (
              <div key={m.id} className={`co-ls-msg co-ls-msg--${m.role}`}>
                {m.text}
              </div>
            ))}
            {isTyping ? <div className="co-ls-typing">Lightspeed is typing…</div> : null}
          </div>
        ) : null}

        {activeContext ? (
          <div className="co-ls-context-strip">
            <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsFlexStart' }}>
              <FlexItem flex={{ default: 'flex_1' }}>
                <div className="co-ls-context-strip__title">{activeContext.title}</div>
                {activeContext.summary ? <div className="co-ls-context-strip__summary">{activeContext.summary}</div> : null}
              </FlexItem>
              <FlexItem>
                <Button variant={ButtonVariant.plain} aria-label="Dismiss context" onClick={onDismissContext}>
                  <TimesIcon />
                </Button>
              </FlexItem>
            </Flex>
          </div>
        ) : null}
      </div>

      <div className="co-ls-panel__footer">
        <div className="co-ls-composer-row">
          <Button variant={ButtonVariant.control} aria-label="Add" icon={<PlusIcon />} />
          <Button variant={ButtonVariant.control} icon={<CaretDownIcon />} iconPosition="end">
            Ask
          </Button>
          <div className="co-ls-composer-grow">
            <TextArea
              aria-label="Ask a question"
              placeholder="Ask a question…"
              rows={2}
              resizeOrientation="vertical"
              value={draft}
              onChange={(_e, v) => onDraftChange(v)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault()
                  onSend()
                }
              }}
            />
          </div>
          <Button
            variant={ButtonVariant.control}
            aria-label="Send"
            isDisabled={!draft.trim() || isTyping}
            icon={<OutlinedPaperPlaneIcon />}
            onClick={onSend}
          />
        </div>
        <p className="co-ls-disclaimer">
          Always review AI generated content prior to use. For questions or feedback about OpenShift Lightspeed, contact your Red
          Hat team.
        </p>
      </div>
    </div>
  )
}
