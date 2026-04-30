'use client'

import React from 'react'
import { navItems } from "@/utils/data"
import './header.css'
import { usePathname } from 'next/navigation'

export default function Header() {

  const pathname = usePathname()

  const activeNav = navItems.find(
    (item) => pathname.startsWith(item.href)
  )

  const title = activeNav?.name || "Dashboard"
  const subtitle = activeNav?.contextTitle || ""
  return (
    <header className="header-container">
      <div className="header-content">
        <h1 className="header-title">{title}</h1>
        {subtitle && <p className="header-subtitle">{subtitle}</p>}
      </div>
    </header>
  )
}
