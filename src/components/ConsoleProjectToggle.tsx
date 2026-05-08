import { useState } from 'react'
import { MenuToggle } from '@patternfly/react-core'
import { DEMO_PROJECT_NAME } from '../constants/demoProject'

/** Project picker strip — same control as Pods / Secrets / details (demo, non-functional). */
export function ConsoleProjectToggle() {
  const [projectOpen, setProjectOpen] = useState(false)

  return (
    <div className="co-pod-detail-project">
      <MenuToggle
        className="co-pod-detail-project-toggle"
        variant="secondary"
        isExpanded={projectOpen}
        onClick={() => setProjectOpen((o) => !o)}
        aria-label="Select project"
      >
        Project: {DEMO_PROJECT_NAME}
      </MenuToggle>
    </div>
  )
}
