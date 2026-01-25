import React from 'react'
import { Link } from 'react-router-dom'
import '../Header.css'

export const Header = () => {
  return (
    <header className="header-container">
      <div className="header-inner">
        <div className="header-logo">
          <Link to="/" className="header-link">Blog</Link>
        </div>

        <nav className="header-nav">
          <Link to="/contact" className="header-link">お問い合わせ</Link>
        </nav>
      </div>
    </header>
  )
}