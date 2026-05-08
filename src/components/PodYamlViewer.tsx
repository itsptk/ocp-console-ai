import { useCallback, useMemo, useState } from 'react'
import {
  Button,
  ButtonVariant,
  Flex,
  FlexItem,
} from '@patternfly/react-core'
import {
  ColumnsIcon,
  CopyIcon,
  ExpandArrowsAltIcon,
  CogIcon,
  OutlinedQuestionCircleIcon,
} from '@patternfly/react-icons'
import Prism from 'prismjs'
import 'prismjs/components/prism-yaml'

type Props = {
  yaml: string
}

export function PodYamlViewer({ yaml }: Props) {
  const [copied, setCopied] = useState(false)

  const highlighted = useMemo(() => {
    const lang = Prism.languages.yaml
    if (!lang) {
      return escapeHtml(yaml)
    }
    try {
      return Prism.highlight(yaml, lang, 'yaml')
    } catch {
      return escapeHtml(yaml)
    }
  }, [yaml])

  const lineNumbers = useMemo(() => yaml.split('\n').length, [yaml])

  const copyYaml = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(yaml)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }, [yaml])

  return (
    <div className="co-pod-yaml-view">
      <div className="co-pod-yaml-toolbar">
        <Flex
          justifyContent={{ default: 'justifyContentSpaceBetween' }}
          alignItems={{ default: 'alignItemsCenter' }}
          flexWrap={{ default: 'nowrap' }}
        >
          <FlexItem>
            <Flex gap={{ default: 'gapNone' }} alignItems={{ default: 'alignItemsCenter' }}>
              <Button variant={ButtonVariant.plain} aria-label="Copy YAML" icon={<CopyIcon />} onClick={copyYaml} />
              <Button variant={ButtonVariant.plain} aria-label="YAML settings" icon={<CogIcon />} />
              <Button variant={ButtonVariant.plain} aria-label="Expand editor" icon={<ExpandArrowsAltIcon />} />
            </Flex>
          </FlexItem>
          <FlexItem>
            <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
              {copied ? <span className="co-pod-yaml-copied">Copied</span> : null}
              <Button variant={ButtonVariant.plain} aria-label="Split view" icon={<ColumnsIcon />} />
              <Button
                variant={ButtonVariant.link}
                isInline
                icon={<OutlinedQuestionCircleIcon />}
                iconPosition="start"
                className="co-pod-yaml-shortcuts"
              >
                Shortcuts
              </Button>
            </Flex>
          </FlexItem>
        </Flex>
      </div>

      <div className="co-pod-yaml-body">
        <div className="co-pod-yaml-gutter" aria-hidden="true">
          {Array.from({ length: lineNumbers }, (_, i) => (
            <div key={i + 1} className="co-pod-yaml-gutter-line">
              {i + 1}
            </div>
          ))}
        </div>
        <div className="co-pod-yaml-scroll">
          <pre className="co-pod-yaml-code">
            <code
              className="language-yaml"
              // YAML is generated locally for the demo; safe to render Prism HTML.
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
          </pre>
        </div>
      </div>
    </div>
  )
}

function escapeHtml(s: string): string {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
