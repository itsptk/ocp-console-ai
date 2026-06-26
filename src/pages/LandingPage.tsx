import { Link } from 'react-router-dom'
import './landing-page.css'

const JIRA_URL = 'https://redhat.atlassian.net/browse/HPUX-1453'
const LAST_UPDATED = 'June 9, 2026'

export const LandingPage = () => {
  return (
    <div className="co-splash">
      <div className="co-splash__inner">
        <img
          src={`${import.meta.env.BASE_URL}redhat-hat-v2.png`}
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
            These designs are exploratory concepts only. Final designs, interactions and text are TBD.
          </p>
        </div>

        <div className="co-splash__actions">
          <Link to="/overview" className="co-splash__btn co-splash__btn--primary">
            Enter console
          </Link>
        </div>
      </div>
    </div>
  )
}
