import { Button, ButtonVariant } from '@patternfly/react-core'
import { useLightspeedPrototype } from '../../state/lightspeedPrototypeContext'
import { useCurrentPageContext } from '../../state/useLightspeedPageContext'
import { useLightspeedUi } from '../../state/useLightspeedUi'
import { LightspeedAssistantAvatar } from './LightspeedAssistantAvatar'

/** Masthead tray icon — toggles the companion Lightspeed panel open and closed. */
export const LightspeedMastheadIcon = () => {
  const { installState, assistantAvatar } = useLightspeedPrototype()
  const { isOpen, openWithContext, close } = useLightspeedUi()
  const pageCtx = useCurrentPageContext()

  const openPanel = () => {
    if (pageCtx) {
      openWithContext({
        source: pageCtx.source,
        title: pageCtx.title,
        summary: pageCtx.summary,
        displayMode: 'side',
      })
      return
    }

    openWithContext({
      source: 'masthead-icon',
      title: 'Ask OpenShift Lightspeed',
      displayMode: 'side',
    })
  }

  const handleToggle = () => {
    if (isOpen) {
      close()
      return
    }
    openPanel()
  }

  const ariaLabel =
    installState === 'not-configured'
      ? isOpen
        ? 'Close OpenShift Lightspeed — not configured'
        : 'Open OpenShift Lightspeed — not configured'
      : isOpen
        ? 'Close OpenShift Lightspeed'
        : 'Open OpenShift Lightspeed'

  return (
    <div
      className={`co-ls-masthead-icon-anchor${
        installState === 'not-configured' ? ' co-ls-masthead-icon-anchor--warn' : ''
      }`}
    >
      <Button
        variant={ButtonVariant.plain}
        icon={<LightspeedAssistantAvatar size={assistantAvatar === 'product-mark' ? 26 : 22} />}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        isClicked={isOpen}
        className="co-ls-masthead-icon"
        onClick={handleToggle}
      />
      {installState === 'not-configured' ? (
        <span className="co-ls-masthead-icon__badge" aria-hidden />
      ) : null}
    </div>
  )
}
