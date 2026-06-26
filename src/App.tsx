import { Navigate, Route, Routes } from 'react-router-dom'
import { DemoStateProvider } from './state/demoState'
import { ConsoleShell } from './components/ConsoleShell'
import { DocumentTitle } from './components/DocumentTitle'
import { OverviewPage } from './pages/OverviewPage'
import { PodDetailsPage } from './pages/PodDetailsPage'
import { PodsPage } from './pages/PodsPage'
import { SecretsPage } from './pages/SecretsPage'
import { WorkloadsPage } from './pages/WorkloadsPage'
import { WorkloadResourcePage } from './pages/WorkloadResourcePage'
import { ConfigMapsPage } from './pages/ConfigMapsPage'
import { TopologyPage } from './pages/TopologyPage'
import { EventsPage } from './pages/EventsPage'
import { AiTroubleshootingHubPage } from './pages/AiTroubleshootingHubPage'
import { UserDefinedNetworkDetailsPage } from './pages/UserDefinedNetworkDetailsPage'
import { UserDefinedNetworksPage } from './pages/UserDefinedNetworksPage'
import { NetworkPoliciesPage } from './pages/NetworkPoliciesPage'
import { NetworkPolicyDetailsPage } from './pages/NetworkPolicyDetailsPage'
import { LandingPage } from './pages/LandingPage'
import { AgentAuditLogPage } from './pages/AgentAuditLogPage'
import { AgentAuditLogDetailsPage } from './pages/AgentAuditLogDetailsPage'
import { AiInterconnectPlanPage } from './pages/AiInterconnectPlanPage'
import { AiInterconnectDemoPage } from './pages/AiInterconnectDemoPage'
import { WalkthroughTourPage } from './pages/WalkthroughTourPage'
import { AgenticPlansStubPage } from './pages/AgenticPlansStubPage'
import { TroubleshootingAgenticPlanDetailPage } from './pages/TroubleshootingAgenticPlanDetailPage'
import { TroubleshootingAgenticPlansPage } from './pages/TroubleshootingAgenticPlansPage'
/* Load last so Page / PageSection styles do not win the cascade over console overrides */
import './console-chrome.css'

function App() {
  return (
    <DemoStateProvider>
      <DocumentTitle />
      <div
        style={{
          position: 'fixed',
          bottom: '16px',
          left: '75%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          padding: '6px 14px',
          border: '1.5px solid magenta',
          borderRadius: '999px',
          color: 'magenta',
          fontSize: '12px',
          fontFamily: 'inherit',
          background: 'white',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        Conceptual design · Not for implementation
      </div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<ConsoleShell />}>
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/ai-troubleshooting-hub" element={<AiTroubleshootingHubPage />} />
          <Route path="/ai-interconnect-plan" element={<AiInterconnectPlanPage />} />
          <Route path="/ai-interconnect-demo" element={<AiInterconnectDemoPage />} />
          <Route path="/ai-interconnect-demo/tour/:horizon/:step" element={<WalkthroughTourPage />} />
          <Route path="/workloads" element={<Navigate to="/workloads/pods" replace />} />
          <Route path="/workloads/pods/:podName" element={<PodDetailsPage />} />
          <Route path="/workloads/pods" element={<PodsPage />} />
          <Route path="/workloads/secrets" element={<SecretsPage />} />
          <Route path="/workloads/deployments" element={<WorkloadsPage />} />
          <Route
            path="/workloads/deploymentconfigs"
            element={<WorkloadResourcePage title="DeploymentConfigs" emptyMessage="No DeploymentConfigs found" />}
          />
          <Route
            path="/workloads/statefulsets"
            element={<WorkloadResourcePage title="StatefulSets" emptyMessage="No StatefulSets found" />}
          />
          <Route
            path="/workloads/daemonsets"
            element={<WorkloadResourcePage title="DaemonSets" emptyMessage="No DaemonSets found" />}
          />
          <Route path="/workloads/jobs" element={<WorkloadResourcePage title="Jobs" emptyMessage="No Jobs found" />} />
          <Route
            path="/workloads/cronjobs"
            element={<WorkloadResourcePage title="CronJobs" emptyMessage="No CronJobs found" />}
          />
          <Route
            path="/workloads/replicasets"
            element={<WorkloadResourcePage title="ReplicaSets" emptyMessage="No ReplicaSets found" />}
          />
          <Route
            path="/workloads/replicationcontrollers"
            element={
              <WorkloadResourcePage title="ReplicationControllers" emptyMessage="No ReplicationControllers found" />
            }
          />
          <Route
            path="/workloads/horizontalpodautoscalers"
            element={
              <WorkloadResourcePage
                title="HorizontalPodAutoscalers"
                emptyMessage="No HorizontalPodAutoscalers found"
              />
            }
          />
          <Route path="/configmaps" element={<ConfigMapsPage />} />
          <Route
            path="/networking/services"
            element={<WorkloadResourcePage title="Services" emptyMessage="No Services found" />}
          />
          <Route path="/networking/routes" element={<WorkloadResourcePage title="Routes" emptyMessage="No Routes found" />} />
          <Route
            path="/networking/ingresses"
            element={<WorkloadResourcePage title="Ingresses" emptyMessage="No Ingresses found" />}
          />
          <Route path="/networking/networkpolicies" element={<NetworkPoliciesPage />} />
          <Route path="/networking/networkpolicies/:policyName" element={<NetworkPolicyDetailsPage />} />
          <Route path="/networking/user-defined-networks" element={<UserDefinedNetworksPage />} />
          <Route path="/networking/user-defined-networks/:udnName" element={<UserDefinedNetworkDetailsPage />} />
          <Route path="/topology" element={<TopologyPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/agentic-plans/plans" element={<AgenticPlansStubPage title="Plans" />} />
          <Route path="/agentic-plans/audit-logs" element={<AgenticPlansStubPage title="Audit & logs" />} />
          <Route path="/observe/troubleshooting-agentic-plans" element={<TroubleshootingAgenticPlansPage />} />
          <Route
            path="/observe/troubleshooting-agentic-plans/:planName"
            element={<TroubleshootingAgenticPlanDetailPage />}
          />
          <Route path="/administration/agent-audit-log" element={<AgentAuditLogPage />} />
          <Route path="/administration/agent-audit-log/:sessionId" element={<AgentAuditLogDetailsPage />} />
        </Route>
      </Routes>
    </DemoStateProvider>
  )
}

export default App
