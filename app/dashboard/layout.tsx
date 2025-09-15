"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { PlanProvider } from "@/lib/userfront/PlanProvider"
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

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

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
  ] as const



  return (
    <PlanProvider>
      <AuthGuard>
        <div className="flex min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50/5 to-indigo-50/5 dark:from-slate-900 dark:to-indigo-950">
          {/* Animated background imported from UserFrontend */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* place AnimatedBackground behind content */}
          <div className="absolute inset-0 -z-20">
            <AnimatedBackground />
          </div>
          {/* Sidebar */}
          <div
            className={`fixed inset-y-0 left-0 z-40 bg-white/95 dark:bg-gray-900/95 border-r border-gray-200/50 dark:border-gray-800/70 lg:relative lg:translate-x-0 ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full"
            } flex flex-col transition-transform duration-300 ease-in-out`}
            style={{ width: isCollapsed ? 72 : 256, flexShrink: 0 }}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200/60 dark:border-gray-800/70">
              <div />
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="hidden lg:inline-flex" onClick={() => setIsCollapsed(v => !v)}>
                  {isCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
                </Button>
                <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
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
                    className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      active
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                    }`}
                    title={item.label}
                  >
                    <Icon className="h-5 w-5" />
                    {!isCollapsed && item.label}
                  </Link>
                )
              })}
            </nav>

            <div className="p-3 border-t border-gray-200/60 dark:border-gray-800/70 space-y-2">
              <Link href="/dashboard/billing" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-800">
                <CreditCard className="h-4 w-4" />
                {!isCollapsed && "Billing"}
              </Link>
              <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-800">
                <Settings className="h-4 w-4" />
                {!isCollapsed && "Settings"}
              </Link>
            </div>
          </div>

          {/* Main */}
          <div className="flex-1 flex flex-col min-w-0">
            <header className="bg-white/70 dark:bg-gray-900/70 backdrop-blur border-b border-gray-200/60 dark:border-gray-800/70 px-4 py-3 sticky top-0 z-30">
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
      </AuthGuard>
    </PlanProvider>
  )
}


