import { useEffect, useState } from 'react'
import { Button, ButtonVariant, Flex, FlexItem } from '@patternfly/react-core'
import { AiTroubleshootIcon } from './AiIcons'
import { LightspeedMark } from './lightspeed/LightspeedMark'

type Finding = {
  confidence: 'high' | 'medium'
  title: string
  detail: string
}

type Props = {
  podName: string
  namespace: string
  restarts: number
  onDiscuss: () => void
}

const FINDINGS: Finding[] = [
  {
    confidence: 'high',
    title: 'Missing secret reference',
    detail:
      'Container env var DB_PASSWORD references Secret "db-credentials" which does not exist in namespace sally-project. ' +
      'Kubernetes cannot start the container, causing an immediate exit (code 1) on every attempt.',
  },
  {
    confidence: 'medium',
    title: 'Startup memory pressure',
    detail:
      'Container reached 94% of its 128 MiB memory limit during initialization. If the secret issue is resolved ' +
      'and crashes continue, consider increasing the memory limit or reducing startup cache size.',
  },
]

const RECOMMENDED_STEPS = [
  'Verify the secret exists: oc get secret db-credentials -n sally-project',
  'If missing, create it or update the Deployment to remove the reference from the env vars',
  'After fixing, trigger a rollout: oc rollout restart deployment/auth-service -n sally-project',
]

type Phase = 'loading' | 'ready'

export const CrashLoopAiDiagnosis = ({ podName, namespace, restarts, onDiscuss }: Props) => {
  const [phase, setPhase] = useState<Phase>('loading')

  useEffect(() => {
    const t = setTimeout(() => setPhase('ready'), 1400)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="co-ai-diagnosis" aria-live="polite">
      <div className="co-ai-diagnosis__header">
        <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
          <FlexItem>
            <LightspeedMark size={18} />
          </FlexItem>
          <FlexItem>
            <span className="co-ai-diagnosis__label">AI diagnosis</span>
          </FlexItem>
          <FlexItem>
            <span className="co-ai-diagnosis__scope">
              {podName} · {namespace} · {restarts} restarts
            </span>
          </FlexItem>
        </Flex>
      </div>

      <div className="co-ai-diagnosis__body">
        {phase === 'loading' ? (
          <div className="co-ai-diagnosis__loading" aria-label="Analyzing pod logs and events…">
            <span className="co-ai-diagnosis__loading-dots" aria-hidden>
              <span />
              <span />
              <span />
            </span>
            <span className="co-ai-diagnosis__loading-text">Analyzing logs and events…</span>
          </div>
        ) : (
          <div className="co-ai-diagnosis__content">
            <div className="co-ai-diagnosis__findings">
              {FINDINGS.map((f, i) => (
                <div key={i} className={`co-ai-diagnosis__finding co-ai-diagnosis__finding--${f.confidence}`}>
                  <div className="co-ai-diagnosis__finding-header">
                    <span className={`co-ai-diagnosis__badge co-ai-diagnosis__badge--${f.confidence}`}>
                      {f.confidence === 'high' ? 'Most likely' : 'Also possible'}
                    </span>
                    <span className="co-ai-diagnosis__finding-title">{f.title}</span>
                  </div>
                  <p className="co-ai-diagnosis__finding-detail">{f.detail}</p>
                </div>
              ))}
            </div>

            <div className="co-ai-diagnosis__steps">
              <p className="co-ai-diagnosis__steps-label">Recommended next steps</p>
              <ol className="co-ai-diagnosis__steps-list">
                {RECOMMENDED_STEPS.map((s, i) => (
                  <li key={i}>
                    <code className="co-ai-diagnosis__step-code">{s}</code>
                  </li>
                ))}
              </ol>
            </div>

            <div className="co-ai-diagnosis__footer">
              <p className="co-ai-diagnosis__disclaimer">
                AI-generated analysis — review before acting. Results are based on logs and events available at time of
                diagnosis.
              </p>
              <Button
                variant={ButtonVariant.link}
                isInline
                icon={<AiTroubleshootIcon size="1em" />}
                onClick={onDiscuss}
                className="co-ai-diagnosis__discuss-btn"
              >
                Discuss with Lightspeed
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
