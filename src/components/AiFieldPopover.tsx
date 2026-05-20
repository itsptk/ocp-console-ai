import { Button, ButtonVariant, Popover } from '@patternfly/react-core'
import { ExternalLinkAltIcon } from '@patternfly/react-icons'
import { AiTroubleshootIcon } from './AiIcons'

export type AiFieldPopoverDef = {
  /** The API field path shown at the bottom of the popover, e.g. "Pod › spec › restartPolicy" */
  apiPath: string
  /** Short description drawn from the API / Kubernetes docs */
  description: string
  /** Optional list of valid enum values */
  enumValues?: string[]
  /**
   * When provided, a "Learn with AI" button appears in the footer.
   * The callback should open the Lightspeed panel with appropriate context.
   */
  onLearn?: () => void
}

type Props = AiFieldPopoverDef & {
  /** The visible field label text */
  term: string
}

export const AiFieldPopover = ({ term, apiPath, description, enumValues, onLearn }: Props) => {
  return (
    <Popover
      headerContent={term}
      headerComponent="h6"
      bodyContent={
        <div className="co-field-popover__body">
          <p className="co-field-popover__description">{description}</p>
          {enumValues && enumValues.length > 0 && (
            <div className="co-field-popover__enums">
              <p className="co-field-popover__enums-label">Possible values</p>
              <ul className="co-field-popover__enums-list">
                {enumValues.map((v) => (
                  <li key={v}>
                    <code className="co-field-popover__enum-value">{v}</code>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      }
      footerContent={
        <div className="co-field-popover__footer">
          <span className="co-field-popover__api-path">{apiPath}</span>
          <div className="co-field-popover__footer-actions">
            <Button
              variant={ButtonVariant.link}
              isInline
              icon={<ExternalLinkAltIcon />}
              iconPosition="end"
              component="a"
              href="https://kubernetes.io/docs/reference/kubernetes-api/"
              target="_blank"
              rel="noopener noreferrer"
              className="co-field-popover__docs-link"
            >
              API docs
            </Button>
            {onLearn && (
              <Button
                variant={ButtonVariant.link}
                isInline
                icon={<AiTroubleshootIcon size="1em" />}
                onClick={onLearn}
                className="co-field-popover__learn-btn"
              >
                Learn with AI
              </Button>
            )}
          </div>
        </div>
      }
      maxWidth="22rem"
      position="right"
      enableFlip
    >
      <button type="button" className="co-field-popover__trigger">
        {term}
      </button>
    </Popover>
  )
}
