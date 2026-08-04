import {
  Button,
  Content,
  Flex,
  FlexItem,
} from '@patternfly/react-core'
import { useLightspeedPrototype } from '../state/lightspeedPrototypeContext'
import type {
  LightspeedAccessPointVariant,
  LightspeedAssistantAvatarVariant,
  LightspeedInstallState,
  LightspeedPanelLayout,
} from '../state/lightspeedPrototypeTypes'
import './prototype-controls.css'

const accessOptions: { id: LightspeedAccessPointVariant; label: string }[] = [
  { id: 'omnibar', label: 'Omni-bar and toggle button' },
  { id: 'icon-tray', label: 'Toggle button only' },
  { id: 'corner-fab', label: 'Existing (corner button)' },
]

const layoutOptions: { id: LightspeedPanelLayout; label: string }[] = [
  { id: 'side-panel', label: 'Side panel' },
  { id: 'docked', label: 'Docked' },
  { id: 'popover', label: 'Popover' },
]

const installOptions: { id: LightspeedInstallState; label: string }[] = [
  { id: 'ready', label: 'Ready' },
  { id: 'not-installed', label: 'Not installed' },
  { id: 'not-configured', label: 'Not configured' },
]

const avatarOptions: { id: LightspeedAssistantAvatarVariant; label: string }[] = [
  { id: 'robot', label: 'Robot' },
  { id: 'product-mark', label: 'Product mark' },
]

export const PrototypeControls = () => {
  const {
    accessPointVariant,
    installState,
    panelLayout,
    assistantAvatar,
    setAccessPointVariant,
    setInstallState,
    setPanelLayout,
    setAssistantAvatar,
  } = useLightspeedPrototype()

  const selectAccessPoint = (id: LightspeedAccessPointVariant) => {
    setAccessPointVariant(id)
    if (id === 'corner-fab') {
      setPanelLayout('popover')
      setAssistantAvatar('product-mark')
    }
  }

  return (
    <div className="co-prototype-controls" aria-label="LightSpeed Chat Rendering Prototype controls">
      <Content component="p" className="co-prototype-controls__title">
        LightSpeed Chat Rendering Prototype
      </Content>

      <section className="co-prototype-controls__section co-prototype-controls__section--options">
        <h2 className="co-prototype-controls__section-title">Design variations</h2>
        <Flex direction={{ default: 'column' }} gap={{ default: 'gapSm' }}>
          <FlexItem>
            <span className="co-prototype-controls__group-label">Access point</span>
            <Flex gap={{ default: 'gapSm' }} className="co-prototype-controls__btn-row">
              {accessOptions.map((opt) => (
                <FlexItem key={opt.id}>
                  <Button
                    variant={accessPointVariant === opt.id ? 'primary' : 'control'}
                    size="sm"
                    onClick={() => selectAccessPoint(opt.id)}
                  >
                    {opt.label}
                  </Button>
                </FlexItem>
              ))}
            </Flex>
          </FlexItem>

          <FlexItem>
            <span className="co-prototype-controls__group-label">Layout</span>
            <Flex gap={{ default: 'gapSm' }} className="co-prototype-controls__btn-row">
              {layoutOptions.map((opt) => (
                <FlexItem key={opt.id}>
                  <Button
                    variant={panelLayout === opt.id ? 'primary' : 'control'}
                    size="sm"
                    onClick={() => setPanelLayout(opt.id)}
                  >
                    {opt.label}
                  </Button>
                </FlexItem>
              ))}
            </Flex>
          </FlexItem>

          <FlexItem>
            <span className="co-prototype-controls__group-label">Assistant avatar</span>
            <Flex gap={{ default: 'gapSm' }} className="co-prototype-controls__btn-row">
              {avatarOptions.map((opt) => (
                <FlexItem key={opt.id}>
                  <Button
                    variant={assistantAvatar === opt.id ? 'primary' : 'control'}
                    size="sm"
                    onClick={() => setAssistantAvatar(opt.id)}
                  >
                    {opt.label}
                  </Button>
                </FlexItem>
              ))}
            </Flex>
          </FlexItem>
        </Flex>
      </section>

      <section className="co-prototype-controls__section co-prototype-controls__section--states">
        <h2 className="co-prototype-controls__section-title">Preview states</h2>
        <p className="co-prototype-controls__section-hint">
          See how the options above behave at different install stages.
        </p>
        <div>
          <span className="co-prototype-controls__group-label">Install state</span>
          <Flex gap={{ default: 'gapSm' }} className="co-prototype-controls__btn-row">
            {installOptions.map((opt) => (
              <FlexItem key={opt.id}>
                <Button
                  variant={installState === opt.id ? 'primary' : 'control'}
                  size="sm"
                  onClick={() => setInstallState(opt.id)}
                >
                  {opt.label}
                </Button>
              </FlexItem>
            ))}
          </Flex>
        </div>
      </section>
    </div>
  )
}
