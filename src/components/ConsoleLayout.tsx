import type { PropsWithChildren } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Button,
  ButtonVariant,
  Flex,
  Masthead,
  MastheadBrand,
  MastheadContent,
  MastheadLogo,
  MastheadMain,
  MastheadToggle,
  MenuToggle,
  Nav,
  NavExpandable,
  NavItem,
  NavList,
  Page,
  PageSection,
  PageSidebar,
  PageSidebarBody,
  PageToggleButton,
  SkipToContent,
  Title,
  Toolbar,
  ToolbarContent,
  ToolbarGroup,
  ToolbarItem,
} from '@patternfly/react-core'
import {
  ThIcon,
  CogIcon,
  OutlinedBellIcon,
  OutlinedQuestionCircleIcon,
  PlusCircleIcon,
} from '@patternfly/react-icons'
import { LightspeedMastheadBar } from './lightspeed/LightspeedMastheadBar'
import { LightspeedMastheadIcon } from './lightspeed/LightspeedMastheadIcon'
import { LightspeedCornerFab } from './lightspeed/LightspeedCornerFab'
import { LightspeedOverlay } from './lightspeed/LightspeedOverlay'
import { PrototypeControls } from './PrototypeControls'
import { useLightspeedPrototype } from '../state/lightspeedPrototypeContext'

const mastheadDisplay = {
  default: 'inline' as const,
  sm: 'inline' as const,
  md: 'inline' as const,
  lg: 'inline' as const,
  xl: 'inline' as const,
  '2xl': 'inline' as const,
}

export const ConsoleLayout = ({ children }: PropsWithChildren) => {
  const location = useLocation()
  const { showMastheadAccess, accessPointVariant, installState, studyMode } = useLightspeedPrototype()
  const showAgenticPlansNav = installState !== 'not-installed'
  const showOmnibar = showMastheadAccess && accessPointVariant === 'omnibar'
  const showMastheadIcon =
    showMastheadAccess && (accessPointVariant === 'omnibar' || accessPointVariant === 'icon-tray')
  const showCornerFab = showMastheadAccess && accessPointVariant === 'corner-fab'

  const header = (
    <Masthead display={mastheadDisplay} id="page-main-header">
      <MastheadMain>
        <MastheadToggle>
          <PageToggleButton variant={ButtonVariant.plain} id="nav-toggle" aria-label="Side navigation toggle" isHamburgerButton />
        </MastheadToggle>
        <MastheadBrand>
          <MastheadLogo
            component={Link}
            to={{ pathname: '/overview', search: location.search }}
            aria-label="Red Hat OpenShift"
          >
            <img
              src={`${import.meta.env.BASE_URL}openshift-masthead-logo.svg`}
              alt=""
              width={119}
              height={40}
              style={{ display: 'block' }}
            />
          </MastheadLogo>
        </MastheadBrand>
      </MastheadMain>
      <MastheadContent>
        <Toolbar id="masthead-toolbar" isFullHeight isStatic ouiaId="masthead-toolbar">
          <ToolbarContent>
            {showOmnibar ? (
              <ToolbarGroup align={{ default: 'alignCenter' }} style={{ flex: 1 }}>
                <ToolbarItem style={{ width: '100%' }}>
                  <LightspeedMastheadBar />
                </ToolbarItem>
              </ToolbarGroup>
            ) : (
              <ToolbarGroup align={{ default: 'alignCenter' }} style={{ flex: 1 }} />
            )}
            <ToolbarGroup
              variant="action-group-plain"
              align={{ default: 'alignEnd' }}
              gap={{ default: 'gapNone', md: 'gapMd' }}
            >
              {showMastheadIcon ? (
                <ToolbarItem>
                  <LightspeedMastheadIcon />
                </ToolbarItem>
              ) : null}
              <ToolbarItem>
                <MenuToggle
                  variant="plain"
                  aria-label="Application launcher"
                  icon={<ThIcon />}
                  className="co-console-masthead-icon-toggle"
                  isExpanded={false}
                />
              </ToolbarItem>
              <ToolbarItem>
                <Button
                  variant={ButtonVariant.plain}
                  aria-label="Notification drawer"
                  icon={<OutlinedBellIcon />}
                  iconPosition="start"
                  className="co-masthead-notification"
                >
                  3
                </Button>
              </ToolbarItem>
              <ToolbarItem>
                <MenuToggle
                  variant="plain"
                  aria-label="Quick create"
                  icon={<PlusCircleIcon />}
                  className="co-console-masthead-icon-toggle"
                  isExpanded={false}
                />
              </ToolbarItem>
              <ToolbarItem>
                <MenuToggle
                  variant="plain"
                  aria-label="Help menu"
                  icon={<OutlinedQuestionCircleIcon />}
                  className="co-console-masthead-icon-toggle"
                  isExpanded={false}
                />
              </ToolbarItem>
              <ToolbarItem>
                <MenuToggle variant="plainText" aria-label="User menu" className="co-user-menu" isExpanded={false}>
                  <span className="co-username">Sallyolm</span>
                </MenuToggle>
              </ToolbarItem>
            </ToolbarGroup>
          </ToolbarContent>
        </Toolbar>
      </MastheadContent>
    </Masthead>
  )

  const sidebar = (
    <PageSidebar className="co-console-sidebar">
      <PageSidebarBody>
        <Nav aria-label="Nav" className="co-console-nav">
          <div data-test-id="perspective-switcher-toggle" id="core-platform-perspective">
            <Flex gap={{ default: 'gapSm' }} alignItems={{ default: 'alignItemsCenter' }}>
              <CogIcon className="co-perspective-icon" />
              <Title headingLevel="h2" size="md" className="co-perspective-title">
                Core platform
              </Title>
            </Flex>
          </div>
          <NavList className="oc-perspective-nav" aria-label="Main navigation">
            <NavExpandable
              title="Home"
              groupId="home"
              isExpanded={
                location.pathname === '/overview' ||
                location.pathname === '/events'
              }
            >
              <NavList>
                <NavItem itemId="overview" isActive={location.pathname === '/overview'}>
                  <Link to="/overview">Overview</Link>
                </NavItem>
                <NavItem itemId="projects">
                  <Link to="/overview">Projects</Link>
                </NavItem>
                <NavItem itemId="search">
                  <Link to="/overview">Search</Link>
                </NavItem>
                <NavItem itemId="api-explorer">
                  <Link to="/overview">API Explorer</Link>
                </NavItem>
                <NavItem itemId="events" isActive={location.pathname === '/events'}>
                  <Link to="/events">Events</Link>
                </NavItem>
              </NavList>
            </NavExpandable>

            {showAgenticPlansNav ? (
              <NavExpandable
                title="Agentic Plans"
                groupId="agentic-plans"
                isExpanded={location.pathname.startsWith('/agentic-plans')}
              >
                <NavList>
                  <NavItem itemId="agentic-plans-list" isActive={location.pathname === '/agentic-plans/plans'}>
                    <Link to="/agentic-plans/plans">Plans</Link>
                  </NavItem>
                  <NavItem itemId="agentic-plans-audit" isActive={location.pathname === '/agentic-plans/audit-logs'}>
                    <Link to="/agentic-plans/audit-logs">Audit & logs</Link>
                  </NavItem>
                </NavList>
              </NavExpandable>
            ) : null}

            <NavExpandable title="Favorites" groupId="favorites">
              <NavList />
            </NavExpandable>
            <NavExpandable title="Ecosystem" groupId="ecosystem">
              <NavList />
            </NavExpandable>
            <NavExpandable title="Workloads" groupId="workloads" isExpanded>
              <NavList>
                <NavItem
                  itemId="wl-pods"
                  isActive={
                    location.pathname === '/workloads/pods' || location.pathname.startsWith('/workloads/pods/')
                  }
                >
                  <Link to="/workloads/pods">Pods</Link>
                </NavItem>
                <NavItem
                  itemId="wl-secrets"
                  isActive={
                    location.pathname === '/workloads/secrets' || location.pathname.startsWith('/workloads/secrets/')
                  }
                >
                  <Link to="/workloads/secrets">Secrets</Link>
                </NavItem>
                <NavItem itemId="wl-deployments" isActive={location.pathname === '/workloads/deployments'}>
                  <Link to="/workloads/deployments">Deployments</Link>
                </NavItem>
                <NavItem itemId="wl-dc" isActive={location.pathname === '/workloads/deploymentconfigs'}>
                  <Link to="/workloads/deploymentconfigs">DeploymentConfigs</Link>
                </NavItem>
                <NavItem itemId="wl-ss" isActive={location.pathname === '/workloads/statefulsets'}>
                  <Link to="/workloads/statefulsets">StatefulSets</Link>
                </NavItem>
                <NavItem itemId="wl-ds" isActive={location.pathname === '/workloads/daemonsets'}>
                  <Link to="/workloads/daemonsets">DaemonSets</Link>
                </NavItem>
                <NavItem itemId="wl-jobs" isActive={location.pathname === '/workloads/jobs'}>
                  <Link to="/workloads/jobs">Jobs</Link>
                </NavItem>
                <NavItem itemId="wl-cron" isActive={location.pathname === '/workloads/cronjobs'}>
                  <Link to="/workloads/cronjobs">CronJobs</Link>
                </NavItem>
                <NavItem itemId="wl-rs" isActive={location.pathname === '/workloads/replicasets'}>
                  <Link to="/workloads/replicasets">ReplicaSets</Link>
                </NavItem>
                <NavItem itemId="wl-rc" isActive={location.pathname === '/workloads/replicationcontrollers'}>
                  <Link to="/workloads/replicationcontrollers">ReplicationControllers</Link>
                </NavItem>
                <NavItem itemId="wl-hpa" isActive={location.pathname === '/workloads/horizontalpodautoscalers'}>
                  <Link to="/workloads/horizontalpodautoscalers">HorizontalPodAutoscalers</Link>
                </NavItem>
              </NavList>
            </NavExpandable>
            <NavExpandable title="Networking" groupId="networking" isExpanded>
              <NavList>
                <NavItem itemId="net-services" isActive={location.pathname === '/networking/services'}>
                  <Link to="/networking/services">Services</Link>
                </NavItem>
                <NavItem itemId="net-routes" isActive={location.pathname === '/networking/routes'}>
                  <Link to="/networking/routes">Routes</Link>
                </NavItem>
                <NavItem itemId="net-ingresses" isActive={location.pathname === '/networking/ingresses'}>
                  <Link to="/networking/ingresses">Ingresses</Link>
                </NavItem>
                <NavItem
                  itemId="net-netpol"
                  isActive={
                    location.pathname === '/networking/networkpolicies' ||
                    location.pathname.startsWith('/networking/networkpolicies/')
                  }
                >
                  <Link to="/networking/networkpolicies">NetworkPolicies</Link>
                </NavItem>
                <NavItem
                  itemId="net-udn"
                  isActive={location.pathname.startsWith('/networking/user-defined-networks')}
                >
                  <Link to="/networking/user-defined-networks">UserDefinedNetworks</Link>
                </NavItem>
              </NavList>
            </NavExpandable>
            <NavExpandable title="Storage" groupId="storage">
              <NavList>
                <NavItem itemId="st">
                  <Link to="/configmaps">Storage</Link>
                </NavItem>
              </NavList>
            </NavExpandable>
            <NavExpandable title="Builds" groupId="builds">
              <NavList />
            </NavExpandable>
            {showAgenticPlansNav ? (
              <NavExpandable
                title="Observe"
                groupId="observe"
                isExpanded={location.pathname.startsWith('/observe/troubleshooting-agentic-plans')}
              >
                <NavList>
                  <NavItem
                    itemId="observe-ts-plans"
                    isActive={location.pathname.startsWith('/observe/troubleshooting-agentic-plans')}
                  >
                    <Link to="/observe/troubleshooting-agentic-plans">Troubleshooting Agentic Plans</Link>
                  </NavItem>
                </NavList>
              </NavExpandable>
            ) : null}
            <NavExpandable title="Compute" groupId="compute">
              <NavList>
                <NavItem itemId="topo" isActive={location.pathname === '/topology'}>
                  <Link to="/topology">Topology</Link>
                </NavItem>
              </NavList>
            </NavExpandable>
            <NavExpandable title="User Management" groupId="user-mgmt">
              <NavList />
            </NavExpandable>
            <NavExpandable
              title="Administration"
              groupId="admin"
              isExpanded={location.pathname.startsWith('/administration')}
            >
              <NavList>
                <NavItem isActive={location.pathname.startsWith('/administration/agent-audit-log')}>
                  <Link to="/administration/agent-audit-log">Agent Audit Log</Link>
                </NavItem>
              </NavList>
            </NavExpandable>
          </NavList>
        </Nav>
      </PageSidebarBody>
    </PageSidebar>
  )

  return (
    <>
      <Page
        className="co-console-page"
        masthead={header}
        sidebar={sidebar}
        isManagedSidebar
        mainContainerId="content-scrollable"
        skipToContent={<SkipToContent href="#content-scrollable">Skip to content</SkipToContent>}
      >
        <PageSection variant="secondary" padding={{ default: 'padding', lg: 'padding' }}>
          {children}
        </PageSection>
      </Page>
      <LightspeedOverlay />
      {showCornerFab ? <LightspeedCornerFab /> : null}
      {studyMode ? null : <PrototypeControls />}
    </>
  )
}
