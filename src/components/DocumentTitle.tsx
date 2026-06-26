import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const titles: Record<string, string> = {
  '/': 'Red Hat OpenShift Lightspeed – Chat access points and layout explorations',
  '/overview': 'Overview · Cluster · Red Hat OpenShift',
  '/ai-troubleshooting-hub': 'AI Troubleshooting Hub · Home · Red Hat OpenShift',
  '/ai-interconnect-plan': 'AI Interconnect Plan · Red Hat OpenShift',
  '/ai-interconnect-demo': 'AI Interconnect Demo · Red Hat OpenShift',
  '/workloads/pods': 'Pods · Workloads · Red Hat OpenShift',
  '/workloads/secrets': 'Secrets · Workloads · Red Hat OpenShift',
  '/workloads/deployments': 'Deployments · Workloads · Red Hat OpenShift',
  '/workloads/deploymentconfigs': 'DeploymentConfigs · Workloads · Red Hat OpenShift',
  '/workloads/statefulsets': 'StatefulSets · Workloads · Red Hat OpenShift',
  '/workloads/daemonsets': 'DaemonSets · Workloads · Red Hat OpenShift',
  '/workloads/jobs': 'Jobs · Workloads · Red Hat OpenShift',
  '/workloads/cronjobs': 'CronJobs · Workloads · Red Hat OpenShift',
  '/workloads/replicasets': 'ReplicaSets · Workloads · Red Hat OpenShift',
  '/workloads/replicationcontrollers': 'ReplicationControllers · Workloads · Red Hat OpenShift',
  '/workloads/horizontalpodautoscalers': 'HorizontalPodAutoscalers · Workloads · Red Hat OpenShift',
  '/configmaps': 'ConfigMaps · Red Hat OpenShift',
  '/networking/services': 'Services · Networking · Red Hat OpenShift',
  '/networking/routes': 'Routes · Networking · Red Hat OpenShift',
  '/networking/ingresses': 'Ingresses · Networking · Red Hat OpenShift',
  '/networking/networkpolicies': 'NetworkPolicies · Networking · Red Hat OpenShift',
  '/networking/user-defined-networks': 'UserDefinedNetworks · Networking · Red Hat OpenShift',
  '/topology': 'Topology · Red Hat OpenShift',
  '/events': 'Events · Red Hat OpenShift',
  '/agentic-plans/plans': 'Plans · Agentic Plans · Red Hat OpenShift',
  '/agentic-plans/audit-logs': 'Audit & logs · Agentic Plans · Red Hat OpenShift',
  '/observe/troubleshooting-agentic-plans':
    'Troubleshooting plans · Observe · Red Hat OpenShift',
  '/administration/agent-audit-log': 'Agent Audit Log · Administration · Red Hat OpenShift',
}

export function DocumentTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    const podDetail = /^\/workloads\/pods\/([^/]+)$/.exec(pathname)
    if (podDetail) {
      const name = decodeURIComponent(podDetail[1])
      document.title = `${name} · Pod · Workloads · Red Hat OpenShift`
      return
    }
    const udnDetail = /^\/networking\/user-defined-networks\/([^/]+)$/.exec(pathname)
    if (udnDetail) {
      const name = decodeURIComponent(udnDetail[1])
      document.title = `${name} · UserDefinedNetwork · Networking · Red Hat OpenShift`
      return
    }
    const netPolDetail = /^\/networking\/networkpolicies\/([^/]+)$/.exec(pathname)
    if (netPolDetail) {
      const name = decodeURIComponent(netPolDetail[1])
      document.title = `${name} · NetworkPolicy · Networking · Red Hat OpenShift`
      return
    }
    const auditDetail = /^\/administration\/agent-audit-log\/([^/]+)$/.exec(pathname)
    if (auditDetail) {
      const id = decodeURIComponent(auditDetail[1])
      document.title = `${id} · Agent Audit Log · Administration · Red Hat OpenShift`
      return
    }
    const tsPlanDetail = /^\/observe\/troubleshooting-agentic-plans\/([^/]+)$/.exec(pathname)
    if (tsPlanDetail) {
      const name = decodeURIComponent(tsPlanDetail[1])
      document.title = `${name} · Troubleshooting plans · Observe · Red Hat OpenShift`
      return
    }
    document.title = titles[pathname] ?? 'Red Hat OpenShift Lightspeed – Chat access points and layout explorations'
  }, [pathname])

  return null
}
