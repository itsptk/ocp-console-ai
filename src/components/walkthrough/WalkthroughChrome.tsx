import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Alert,
  Button,
  ButtonVariant,
  Content,
  Label,
  LabelGroup,
  Title,
  ToggleGroup,
  ToggleGroupItem,
} from '@patternfly/react-core'
import {
  isTourHorizon,
  parseTourStep,
  TOUR_HORIZONS,
  TOUR_STEPS,
  tourPath,
  type TourHorizon,
} from '../../walkthrough/tourConfig'
import '../../pages/walkthrough-chrome.css'

export function WalkthroughChrome() {
  const navigate = useNavigate()
  const { horizon: horizonParam, step: stepParam } = useParams<{ horizon: string; step: string }>()
  const horizon: TourHorizon = isTourHorizon(horizonParam) ? horizonParam : 'post-50'
  const steps = TOUR_STEPS[horizon]
  const stepIndex = Math.min(parseTourStep(stepParam), steps.length) - 1
  const current = steps[stepIndex]

  const setHorizon = (h: TourHorizon) => navigate(tourPath(h, 1))

  return (
    <div className="co-walkthrough-chrome">
      <div className="co-walkthrough-chrome__header">
        <div className="co-walkthrough-chrome__intro">
          <Content component="small" className="co-walkthrough-chrome__back">
            <Link to="/ai-interconnect-demo">← Interconnect demo</Link>
          </Content>
          <Title headingLevel="h2" size="lg">
            Walkthrough
          </Title>
          <Content component="p" className="pf-v6-u-mt-xs pf-v6-u-color-200">
            {horizon === 'post-50'
              ? 'Target state — toggle to 5.0 tech preview to show what we defer past October.'
              : 'October ship scope — Summit-backed UX on a single cluster. Backend informs feasibility; it does not define the experience.'}
          </Content>
        </div>
        <ToggleGroup aria-label="Release horizon" className="co-walkthrough-chrome__toggle">
          {TOUR_HORIZONS.map((h) => (
            <ToggleGroupItem
              key={h.id}
              text={h.label}
              buttonId={`tour-horizon-${h.id}`}
              isSelected={horizon === h.id}
              onChange={() => setHorizon(h.id)}
            />
          ))}
        </ToggleGroup>
      </div>

      <div className="co-walkthrough-chrome__stepper">
        {steps.map((s, i) => (
          <Link
            key={s.title}
            to={tourPath(horizon, i + 1)}
            className={`co-walkthrough-chrome__step ${i === stepIndex ? 'co-walkthrough-chrome__step--active' : ''}`}
          >
            <span className="co-walkthrough-chrome__step-num">{i + 1}</span>
            <span>{s.title}</span>
          </Link>
        ))}
      </div>

      <div className="co-walkthrough-chrome__meta">
        <LabelGroup className="pf-v6-u-mb-sm">
          <Label color={horizon === 'post-50' ? 'purple' : 'orange'}>
            {horizon === 'post-50' ? 'Post-5.0' : '5.0 tech preview'}
          </Label>
          <Label variant="outline">
            Step {stepIndex + 1} of {steps.length}
          </Label>
        </LabelGroup>
        <Title headingLevel="h3" size="md">
          {current.title}
        </Title>
        <Content component="p" className="pf-v6-u-mt-xs pf-v6-u-color-200">
          {current.body}
        </Content>
        {current.callout && (
          <Alert variant="info" title="Builds on / research" className="co-walkthrough-chrome__callout pf-v6-u-mt-sm">
            {current.callout}
          </Alert>
        )}
      </div>

      <div className="co-walkthrough-chrome__nav">
        <Button
          variant={ButtonVariant.secondary}
          isDisabled={stepIndex === 0}
          onClick={() => navigate(tourPath(horizon, stepIndex))}
        >
          Previous
        </Button>
        <Button
          variant={ButtonVariant.primary}
          isDisabled={stepIndex >= steps.length - 1}
          onClick={() => navigate(tourPath(horizon, stepIndex + 2))}
        >
          Next
        </Button>
        {horizon === 'post-50' && stepIndex === steps.length - 1 && (
          <Button variant={ButtonVariant.link} onClick={() => setHorizon('tech-preview')}>
            Now show 5.0 scope →
          </Button>
        )}
      </div>
    </div>
  )
}
