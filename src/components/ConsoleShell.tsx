import { Outlet } from 'react-router-dom'
import { LightspeedPrototypeProvider } from '../state/lightspeedPrototypeContext'
import { LightspeedUiProvider } from '../state/lightspeedUiContext'
import { ConsoleLayout } from './ConsoleLayout'

/** Console chrome + sidebar; child routes render in the main area. */
export const ConsoleShell = () => (
  <LightspeedPrototypeProvider>
    <LightspeedUiProvider>
      <ConsoleLayout>
        <Outlet />
      </ConsoleLayout>
    </LightspeedUiProvider>
  </LightspeedPrototypeProvider>
)
