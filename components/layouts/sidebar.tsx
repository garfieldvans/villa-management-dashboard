'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navItems } from "../../utils/data"
import Logo from './logo'
import './sidebar.css'
import { MdPerson } from 'react-icons/md'

export default function Sidebar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    return pathname === href || pathname?.startsWith(href + '/')
  }

  return (
    <aside className="sidebar-container">
      {/* Header */}
      <div className="sidebar-header">
        <h1 className="sidebar-title">
          <Logo /> Novilla
        </h1>
        <p className="sidebar-subtitle">Management System</p>
      </div>

      {/* Navigation */}
      <nav className="sidebar-navigation">
        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item.href} className='nav-item'>
              <Link
                href={item.href}
                className={`nav-link ${isActive(item.href)
                    ? 'link-active'
                    : ''
                  }`}
              >
                <div className="text-xl">
                  {typeof item.icon === 'string' ? (
                    <span>{item.icon}</span>
                  ) : (
                    React.createElement(item.icon as React.ComponentType<any>, { size: 20 })
                  )}
                </div>
                <span className="font-medium">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <button className="btn-normal nav-link">
          <MdPerson size={20} />
          <span>Profile</span>
        </button>
      </div>
    </aside>
  )
}
