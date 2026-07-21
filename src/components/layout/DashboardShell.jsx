import { LeftPanel } from './LeftPanel'

export function DashboardShell({ children }) {
  return (
    <div className="min-h-screen bg-page-bg px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1280px] flex-col overflow-hidden rounded-[32px] bg-white shadow-[0_8px_40px_rgba(27,52,100,0.08)] lg:min-h-[calc(100vh-4rem)] lg:flex-row">
        <LeftPanel />
        <section className="flex flex-1 flex-col bg-white px-6 py-8 sm:px-10 lg:px-14 lg:py-10">
          {children}
        </section>
      </div>
    </div>
  )
}
