"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const Header = () => {
  const pathname = usePathname()

  return (
    <header>
      <div className="main-container inner">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-primary font-bold text-xl">⚡</span>
          <span className="font-bold text-sm">CryptoApp</span>
        </Link>

        <nav>
          <Link
            href="/"
            className={cn("nav-link", {
              "is-active": pathname === "/",
              "is-home": true,
            })}
          >
            Home
          </Link>

          <p>Search Modal</p>

          <Link
            href="/coins"
            className={cn("nav-link", {
              "is-active": pathname?.startsWith("/coins"),
            })}
          >
            All Coins
          </Link>        </nav>

      </div>
    </header>
  )
}

export default Header