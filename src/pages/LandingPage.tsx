import { Link } from 'react-router-dom'
import { Button, ButtonVariant } from '@patternfly/react-core'
import { LockIcon, RedhatIcon } from '@patternfly/react-icons'
import './landing-page.css'

export const LandingPage = () => {
  return (
    <div className="co-splash">
      <main className="co-splash__card">
        <RedhatIcon className="co-splash__logo" aria-hidden />

        <h1 className="co-splash__title">
          Red Hat OpenShift Console
          <br />
          <span className="co-splash__title-sub">Applied AI explorations</span>
        </h1>

        <p className="co-splash__meta co-splash__meta--label">
          Prototype console{' '}
          <a
            href="https://redhat.atlassian.net/browse/HPUX-1453"
            target="_blank"
            rel="noopener noreferrer"
            className="co-splash__ticket"
          >
            (HPUX-1453)
          </a>
        </p>

        <p className="co-splash__meta">Created by Peter Kreuser · OpenShift UXD</p>
        <p className="co-splash__meta">Last updated: May 8, 2026</p>

        <p className="co-splash__disclaimer">
          These designs are exploratory concepts only and are not intended for implementation.
        </p>

        <Link to="/overview" className="co-splash__cta-link">
          <Button variant={ButtonVariant.primary} size="lg">
            Enter console
          </Button>
        </Link>
      </main>

      <div className="co-splash__badge">
        <LockIcon className="co-splash__badge-icon" aria-hidden />
        Conceptual design · Not for implementation
      </div>
    </div>
  )
}
