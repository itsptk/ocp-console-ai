import { Link } from 'react-router-dom'
import './landing-page.css'

const JIRA_URL = 'https://redhat.atlassian.net/browse/HPUX-1453'
const LAST_UPDATED = 'May 8, 2026'

export const LandingPage = () => {
  return (
    <div className="co-splash">
      <div className="co-splash__inner">
        <img
          src={`${import.meta.env.BASE_URL}redhat-hat.png`}
          alt="Red Hat"
          className="co-splash__hat"
        />

        <div className="co-splash__heading-block">
          <h1 className="co-splash__title">
            Red Hat OpenShift Console
            <br />
            Applied AI explorations
          </h1>
          <div className="co-splash__subtitle-row">
            <span className="co-splash__subtitle">Prototype console</span>
            <a
              href={JIRA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="co-splash__ticket"
            >
              (HPUX-1453)
            </a>
          </div>
        </div>

        <div className="co-splash__meta-block">
          <p className="co-splash__meta">Created by Peter Kreuser · OpenShift UXD</p>
          <p className="co-splash__date">Last updated: {LAST_UPDATED}</p>
          <p className="co-splash__disclaimer">
            These designs are exploratory concepts only and are not intended for implementation.
          </p>
        </div>

        <div className="co-splash__actions">
          <Link to="/overview" className="co-splash__btn co-splash__btn--primary">
            Enter console
          </Link>
        </div>
      </div>

      <div className="co-splash__badge">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M8 1a4 4 0 0 1 4 4v1h1a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h1V5a4 4 0 0 1 4-4zm0 1.5A2.5 2.5 0 0 0 5.5 5v1h5V5A2.5 2.5 0 0 0 8 2.5z" />
        </svg>
        Conceptual design · Not for implementation
      </div>
    </div>
  )
}
