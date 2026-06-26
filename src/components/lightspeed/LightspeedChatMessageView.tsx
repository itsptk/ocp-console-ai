import { Button, ButtonVariant } from '@patternfly/react-core'
import {
  AngleLeftIcon,
  AngleRightIcon,
  CodeIcon,
  ExternalLinkAltIcon,
  UserIcon,
} from '@patternfly/react-icons'
import type { LightspeedChatMessage } from './lightspeedChatTypes'
import { LightspeedAssistantAvatar } from './LightspeedAssistantAvatar'

type Props = {
  message: LightspeedChatMessage
}

function UserMessage({ text }: { text: string }) {
  return (
    <article className="co-ls-msg co-ls-msg--user">
      <div className="co-ls-msg__meta">
        <span className="co-ls-msg__avatar co-ls-msg__avatar--user" aria-hidden>
          <UserIcon />
        </span>
        <span className="co-ls-msg__sender">You</span>
      </div>
      <p className="co-ls-msg__text">{text}</p>
    </article>
  )
}

function AssistantPlainMessage({ text }: { text: string }) {
  return (
    <article className="co-ls-msg co-ls-msg--assistant">
      <div className="co-ls-msg__meta">
        <LightspeedAssistantAvatar size={24} className="co-ls-msg__avatar co-ls-msg__avatar--assistant" />
        <span className="co-ls-msg__sender">OpenShift Lightspeed</span>
        <span className="co-ls-msg__ai-badge">AI</span>
      </div>
      <p className="co-ls-msg__text co-ls-msg__text--pre">{text}</p>
    </article>
  )
}

function AssistantClusterAnswer({
  podName,
  namespace,
  memory,
  commandTag,
  sourceCount,
  sourceLabel,
}: {
  podName: string
  namespace: string
  memory: string
  commandTag: string
  sourceCount: number
  sourceLabel: string
}) {
  return (
    <article className="co-ls-msg co-ls-msg--assistant">
      <div className="co-ls-msg__meta">
        <LightspeedAssistantAvatar size={24} className="co-ls-msg__avatar co-ls-msg__avatar--assistant" />
        <span className="co-ls-msg__sender">OpenShift Lightspeed</span>
        <span className="co-ls-msg__ai-badge">AI</span>
      </div>
      <p className="co-ls-msg__text">
        The pod using the most memory is <code className="co-ls-msg__code">{podName}</code> in the{' '}
        <code className="co-ls-msg__code">{namespace}</code> namespace, consuming{' '}
        <strong>{memory}</strong> of memory.
      </p>
      <Button variant={ButtonVariant.control} className="co-ls-msg__command-tag" icon={<CodeIcon aria-hidden />}>
        {commandTag}
      </Button>
      <div className="co-ls-msg__sources">
        <div className="co-ls-msg__sources-label">{sourceCount} sources</div>
        <div className="co-ls-msg__sources-card">
          <a href="#sources-demo" className="co-ls-msg__source-link">
            {sourceLabel}
            <ExternalLinkAltIcon aria-hidden />
          </a>
          <div className="co-ls-msg__sources-pagination" aria-label="Source pagination">
            <button type="button" className="co-ls-msg__sources-nav" aria-label="Previous source" disabled>
              <AngleLeftIcon aria-hidden />
            </button>
            <span className="co-ls-msg__sources-page">1/{sourceCount}</span>
            <button type="button" className="co-ls-msg__sources-nav" aria-label="Next source">
              <AngleRightIcon aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export const LightspeedChatMessageView = ({ message }: Props) => {
  if (message.role === 'user') {
    return <UserMessage text={message.text} />
  }

  const reply = message.assistantReply
  if (reply?.kind === 'cluster-answer') {
    return <AssistantClusterAnswer {...reply} />
  }

  return <AssistantPlainMessage text={reply?.kind === 'plain' ? reply.text : message.text} />
}
