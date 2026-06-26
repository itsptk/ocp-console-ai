import { Navigate, useParams } from 'react-router-dom'
import { WalkthroughChrome } from '../components/walkthrough/WalkthroughChrome'
import { isTourHorizon, parseTourStep, TOUR_STEPS, tourPath } from '../walkthrough/tourConfig'
import { AgenticProposalDetailPage } from './AgenticProposalDetailPage'
import { AgenticProposalsListPage } from './AgenticProposalsListPage'
import { AlertsInvestigationPage } from './AlertsInvestigationPage'
import { AuditLogTourPage } from './AuditLogTourPage'
import { ProposalDetailPage } from './ProposalDetailPage'
import { RecommendationHubPage } from './RecommendationHubPage'
import './walkthrough-chrome.css'

import type { TourPageId } from '../walkthrough/tourConfig'

function TourPageContent({ page }: { page: TourPageId }) {
  switch (page) {
    case 'recommendation-hub':
      return <RecommendationHubPage />
    case 'proposal-detail':
      return <ProposalDetailPage />
    case 'alerts-investigation':
      return <AlertsInvestigationPage />
    case 'agentic-proposals':
      return <AgenticProposalsListPage />
    case 'agentic-proposal-detail':
      return <AgenticProposalDetailPage />
    case 'audit-log':
      return <AuditLogTourPage />
    default:
      return null
  }
}

export const WalkthroughTourPage = () => {
  const { horizon: horizonParam, step: stepParam } = useParams<{ horizon: string; step: string }>()

  if (!isTourHorizon(horizonParam)) {
    return <Navigate to={tourPath('post-50', 1)} replace />
  }

  const steps = TOUR_STEPS[horizonParam]
  const stepNum = parseTourStep(stepParam)

  if (stepNum > steps.length) {
    return <Navigate to={tourPath(horizonParam, steps.length)} replace />
  }

  const meta = steps[stepNum - 1]
  const isFullWidthPage =
    meta.page === 'proposal-detail' || meta.page === 'agentic-proposal-detail'

  return (
    <div className="co-walkthrough-tour">
      <WalkthroughChrome />
      <div
        className={
          isFullWidthPage
            ? 'co-walkthrough-tour__page co-walkthrough-tour__page--full-width'
            : 'co-walkthrough-tour__page'
        }
      >
        <TourPageContent page={meta.page} />
      </div>
    </div>
  )
}
