import type { ReactNode } from 'react'

interface SplitLayoutProps {
  left: ReactNode
  right: ReactNode
}

export function SplitLayout({ left, right }: SplitLayoutProps) {
  return (
    <div className="flex min-h-screen w-full flex-col lg:flex-row">
      <aside className="flex w-full shrink-0 flex-col bg-cream lg:w-[42%] xl:w-[40%]">
        {left}
      </aside>
      <main className="flex w-full flex-1 flex-col bg-white">{right}</main>
    </div>
  )
}
