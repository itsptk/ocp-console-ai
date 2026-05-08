import { useId, useLayoutEffect, useRef } from 'react'
import { Card, CardBody, CardTitle } from '@patternfly/react-core'

import type { MetricPoint } from './podMetricSeries'

export type { MetricPoint } from './podMetricSeries'

type PodMetricChartCardProps = {
  title: string
  ariaTitle: string
  areaData: MetricPoint[]
  thresholdY: number
  yDomain: [number, number]
  yTickValues: number[]
  yTickFormat: (v: number) => string
  xTickFormat: (isFirst: boolean) => string
  /** Increments each time the Metrics tab is selected; retriggers animations. */
  chartAnimCycle?: number
}

/** Plot size tuned to match OpenShift console metric cards */
const VB_W = 480
const VB_H = 220
const PAD = { l: 52, r: 20, t: 8, b: 44 }

type SvgInnerProps = Omit<PodMetricChartCardProps, 'title'> & { clipPathId: string }

function MetricAreaSvg({
  areaData,
  thresholdY,
  yDomain,
  yTickValues,
  yTickFormat,
  xTickFormat,
  ariaTitle,
  clipPathId,
  chartAnimCycle = 0,
}: SvgInnerProps) {
  const linePathRef = useRef<SVGPathElement>(null)

  const [y0, y1] = yDomain
  const xMin = areaData[0]?.x ?? 0
  const xMax = areaData[areaData.length - 1]?.x ?? 1
  const innerW = VB_W - PAD.l - PAD.r
  const innerH = VB_H - PAD.t - PAD.b
  const plotBottom = PAD.t + innerH

  const sx = (x: number) => PAD.l + ((x - xMin) / (xMax - xMin || 1)) * innerW
  const sy = (y: number) => PAD.t + (1 - (y - y0) / (y1 - y0 || 1)) * innerH

  const baseY = plotBottom
  const lineD = areaData.map((d) => `${sx(d.x)},${sy(d.y)}`).join(' L ')
  const areaD = `M ${sx(areaData[0].x)},${baseY} L ${lineD} L ${sx(areaData[areaData.length - 1].x)},${baseY} Z`
  const linePathD = `M ${areaData.map((d) => `${sx(d.x)} ${sy(d.y)}`).join(' L ')}`

  const thrY = sy(thresholdY)
  const tickH = 5

  useLayoutEffect(() => {
    const path = linePathRef.current
    if (!path) return
    const reduceMotion =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      path.style.transition = 'none'
      path.style.strokeDasharray = ''
      path.style.strokeDashoffset = ''
      return
    }

    let len: number
    try {
      len = path.getTotalLength()
    } catch {
      return
    }
    if (!Number.isFinite(len) || len <= 0) return

    path.style.transition = 'none'
    path.style.strokeDasharray = `${len}`
    path.style.strokeDashoffset = `${len}`

    path.getBoundingClientRect()

    const id = requestAnimationFrame(() => {
      path.style.transition = 'stroke-dashoffset 1.35s cubic-bezier(0.22, 1, 0.36, 1)'
      path.style.strokeDashoffset = '0'
    })
    return () => cancelAnimationFrame(id)
  }, [chartAnimCycle, linePathD])

  return (
    <svg
      className="co-pod-metric-chart__svg"
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      width="100%"
      height={VB_H}
      role="img"
      aria-label={ariaTitle}
    >
      <title>{ariaTitle}</title>
      <defs>
        <clipPath id={clipPathId}>
          <rect x={PAD.l} y={PAD.t} width={innerW} height={innerH} />
        </clipPath>
      </defs>

      <rect
        className="co-pod-metric-chart__plot-fill"
        x={PAD.l}
        y={PAD.t}
        width={innerW}
        height={innerH}
        clipPath={`url(#${clipPathId})`}
      />

      <g clipPath={`url(#${clipPathId})`}>
        {yTickValues.map((yv) => (
          <line
            key={yv}
            className="co-pod-metric-chart__grid"
            x1={PAD.l}
            x2={VB_W - PAD.r}
            y1={sy(yv)}
            y2={sy(yv)}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path className="co-pod-metric-chart__area-fill" d={areaD} />
        <path ref={linePathRef} className="co-pod-metric-chart__area-line" d={linePathD} fill="none" vectorEffect="non-scaling-stroke" />
        <line
          className="co-pod-metric-chart__threshold"
          x1={PAD.l}
          x2={VB_W - PAD.r}
          y1={thrY}
          y2={thrY}
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <rect
        className="co-pod-metric-chart__plot-frame"
        x={PAD.l}
        y={PAD.t}
        width={innerW}
        height={innerH}
        fill="none"
        vectorEffect="non-scaling-stroke"
      />

      <line
        className="co-pod-metric-chart__x-tick"
        x1={sx(xMin)}
        x2={sx(xMin)}
        y1={plotBottom}
        y2={plotBottom + tickH}
        vectorEffect="non-scaling-stroke"
      />
      <line
        className="co-pod-metric-chart__x-tick"
        x1={sx(xMax)}
        x2={sx(xMax)}
        y1={plotBottom}
        y2={plotBottom + tickH}
        vectorEffect="non-scaling-stroke"
      />

      {yTickValues.map((yv) => (
        <text key={`yl-${yv}`} className="co-pod-metric-chart__axis co-pod-metric-chart__axis--y" x={PAD.l - 8} y={sy(yv) + 4} textAnchor="end">
          {yTickFormat(yv)}
        </text>
      ))}
      <text className="co-pod-metric-chart__axis co-pod-metric-chart__axis--x" x={sx(xMin)} y={VB_H - 8} textAnchor="start">
        {xTickFormat(true)}
      </text>
      <text className="co-pod-metric-chart__axis co-pod-metric-chart__axis--x" x={sx(xMax)} y={VB_H - 8} textAnchor="end">
        {xTickFormat(false)}
      </text>
    </svg>
  )
}

export function PodMetricChartCard(props: PodMetricChartCardProps) {
  const { title, ariaTitle, areaData, thresholdY, yDomain, yTickValues, yTickFormat, xTickFormat, chartAnimCycle = 0 } = props
  const rawId = useId()
  const clipPathId = `co-metric-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <Card isFullHeight className="co-pod-metric-surface">
      <CardTitle>{title}</CardTitle>
      <CardBody>
        <MetricAreaSvg
          clipPathId={clipPathId}
          areaData={areaData}
          thresholdY={thresholdY}
          yDomain={yDomain}
          yTickValues={yTickValues}
          yTickFormat={yTickFormat}
          xTickFormat={xTickFormat}
          ariaTitle={ariaTitle}
          chartAnimCycle={chartAnimCycle}
        />
      </CardBody>
    </Card>
  )
}

