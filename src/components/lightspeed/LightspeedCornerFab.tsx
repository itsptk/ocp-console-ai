import { useCurrentPageContext } from '../../state/useLightspeedPageContext'
import { useLightspeedUi } from '../../state/useLightspeedUi'
import { LightspeedMark } from './LightspeedMark'

/** Lower-right launcher — just the OLS product mark, matching today's console plugin. */
export const LightspeedCornerFab = () => {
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
      source: 'corner-fab',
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

  return (
    <button
      type="button"
      className={`co-ls-corner-fab${isOpen ? ' co-ls-corner-fab--open' : ''}`}
      aria-label={isOpen ? 'Close OpenShift Lightspeed' : 'Open OpenShift Lightspeed'}
      aria-expanded={isOpen}
      onClick={handleToggle}
    >
      <LightspeedMark size={48} />
    </button>
  )
}
