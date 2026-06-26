import { Link } from 'react-router-dom'
import { Alert, Button, ButtonVariant, CodeBlock, CodeBlockCode, Content, Title } from '@patternfly/react-core'
import { CrashLoopAiDiagnosis } from '../components/CrashLoopAiDiagnosis'
import { useLightspeedUi } from '../state/useLightspeedUi'

/** Focused slice of pod details for 5.0 advisory-first tour step */
export const PodAdvisoryTourPage = () => {
  const { openWithContext } = useLightspeedUi()
  const podName = 'auth-service'
  const namespace = 'sally-project'
  const restarts = 18

  return (
    <div className="co-console-subpage">
      <div className="co-pods-page__title-row" style={{ padding: 'var(--pf-t--global--spacer--lg)' }}>
        <Title headingLevel="h1" size="2xl">
          {podName}
        </Title>
        <Content component="small" className="co-console-subpage-meta">
          Namespace {namespace} · CrashLoopBackOff · Inline contextual entry (5.0)
        </Content>
      </div>

      <div className="co-console-subpage__main">
        <Alert variant="danger" title="Pod is in CrashLoopBackOff" className="pf-v6-u-mb-md">
          Container has restarted {restarts} times.
        </Alert>

        <CrashLoopAiDiagnosis
          podName={podName}
          namespace={namespace}
          restarts={restarts}
          onDiscuss={() =>
            openWithContext({
              source: 'pod-crashloop-inline-diagnosis',
              title: `Troubleshoot: ${podName}`,
              summary: `Missing secret db-credentials in ${namespace}.`,
              suggestedPrompt: `Walk me through fixing the missing secret for ${podName}.`,
            })
          }
        />

        <Content component="h3" className="pf-v6-u-mt-xl pf-v6-u-mb-sm">
          Recommended commands (primary path)
        </Content>
        <CodeBlock>
          <CodeBlockCode>{`oc get secret db-credentials -n ${namespace}
oc create secret generic db-credentials --from-literal=password=... -n ${namespace}
oc rollout restart deployment/auth-service -n ${namespace}`}</CodeBlockCode>
        </CodeBlock>

        <Content component="p" className="pf-v6-u-mt-md pf-v6-u-color-200">
          Summit research: customers want commands and expected outputs — Apply is secondary in 5.0.
        </Content>

        <div className="pf-v6-u-mt-md" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Button variant={ButtonVariant.primary}>Copy commands</Button>
          <Button variant={ButtonVariant.secondary} isDisabled>
            Apply fix (gated)
          </Button>
          <Link to="/workloads/pods/auth-service">Open full pod page</Link>
        </div>
      </div>
    </div>
  )
}
