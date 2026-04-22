"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import GooeyNav from "@/app/components/ui/gooy" // ← your existing GooeyNav.tsx

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "All Coins", href: "/coins" },
]

const Header = () => {
  const pathname = usePathname()
  const router = useRouter()

  const getActiveIndex = () => {
    if (pathname?.startsWith("/coins")) return 1
    return 0
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#030708]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-xl">⚡</span>
          <span className="font-bold text-sm tracking-tight text-white">
            CryptoApp
          </span>
        </Link>

        {/* GooeyNav — separate component, separate CSS */}
        <GooeyNav
          items={NAV_ITEMS}
          initialActiveIndex={getActiveIndex()}
        />

      </div>
    </header>
  )
}

export default Header