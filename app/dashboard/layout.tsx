"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { PlanProvider, usePlan } from "@/lib/userfront/PlanProvider"
import { Home, FileCheck, Building, Shield, Workflow as WorkflowIcon, Brain, Users, AlertTriangle, CreditCard, Settings, Menu, X, Bell, Moon, Sun, Search, Maximize2, Minimize2 } from "lucide-react"
import AnimatedBackground from '@/components/AnimatedBackground'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase, IS_DEMO } from "@/lib/supabaseClient"

function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    async function check() {
      try {
        if (IS_DEMO) {
          setReady(true)
          return
        }
        const { data } = await supabase.auth.getSession()
        if (!data.session) {
          router.replace("/login")
          return
        }
      } finally {
        setReady(true)
      }
    }
    check()
  }, [router])

  if (!ready) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white"></div>
      </div>
    )
  }
  return <>{children}</>
}

function SidebarContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const { plan } = usePlan()

  useEffect(() => {
    function onChange() {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (e) {
      // no-op for demo
    }
  }

  const nav = [
    { href: "/dashboard", label: "Overview", icon: Home, exact: true },
    { href: "/dashboard/invoice", label: "Invoice Validation", icon: FileCheck },
    { href: "/dashboard/gst", label: "GST Checker", icon: Building },
    { href: "/dashboard/vendor", label: "Vendor Risk", icon: Shield },
    { href: "/dashboard/audit", label: "Audit Logs", icon: FileCheck },
    { href: "/dashboard/workflows", label: "Workflows", icon: WorkflowIcon },
    { href: "/dashboard/ai", label: "AI Summary", icon: Brain },
    { href: "/dashboard/rbac", label: "Users & Access", icon: Users },
    { href: "/dashboard/alerts", label: "Alerts", icon: AlertTriangle },
    { href: "/dashboard/billing", label: "Billing & Subscription", icon: CreditCard },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
  ] as const



  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Animated background imported from UserFrontend */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {/* place AnimatedBackground behind content */}
      <div className="absolute inset-0 -z-20">
        <AnimatedBackground />
      </div>
      {/* Sidebar */}
      <div
        className={`fixed left-0 z-40 lg:fixed lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } flex flex-col transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]`}
        style={{ 
          width: isCollapsed ? 72 : 256, 
          flexShrink: 0,
          top: '6rem',
          height: 'calc(100vh - 6rem)',
          transition: 'width 500ms cubic-bezier(0.4, 0, 0.2, 1), transform 500ms cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >

        {/* Toggle Arrow Button */}
        <div className="p-2 flex justify-center">
          <button 
            onClick={() => setIsCollapsed(v => !v)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transform hover:scale-105"
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <div className="transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]">
              {isCollapsed ? (
                <svg className="h-5 w-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              ) : (
                <svg className="h-5 w-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              )}
            </div>
          </button>
        </div>

        {/* Plan Details Section */}
        <div className="p-3 border-b border-gray-200/60 dark:border-gray-800/70">
          {!isCollapsed ? (
            <>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Current Plan</span>
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{plan} Plan</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Active subscription</div>
            </>
          ) : (
            <div className="flex justify-center">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            </div>
          )}
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {nav.map(item => {
            const hasExact = Object.prototype.hasOwnProperty.call(item, 'exact') && (item as any).exact
            const active = hasExact ? pathname === item.href : pathname.startsWith(item.href) && item.href !== "/dashboard"
            const Icon = item.icon
            return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      active
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                    }`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <Icon className="h-5 w-5" />
                    {!isCollapsed && item.label}
                  </Link>
            )
          })}
        </nav>

      </div>

      {/* Main */}
      <div 
        className="flex-1 flex flex-col min-w-0 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]" 
        style={{ 
          marginLeft: isCollapsed ? '72px' : '256px',
          transition: 'margin-left 500ms cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <header className="px-4 py-3 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
                <Menu className="h-5 w-5" />
              </Button>
              <div className="relative w-80 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input placeholder="Search..." className="pl-10" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon"><Bell className="h-5 w-5" /></Button>
              {/* theme button removed */}
              <Button variant="ghost" size="icon" onClick={toggleFullscreen} title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}>
                {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <PlanProvider>
      <AuthGuard>
        <SidebarContent>{children}</SidebarContent>
      </AuthGuard>
    </PlanProvider>
  )
}


