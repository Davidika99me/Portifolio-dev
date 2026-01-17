import { useState } from 'react'
import './Navbar.css'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="navbar">
      <div className="navbar-container"> 
        <span className="logo">David Moreto<span>.</span></span>

        {isOpen && <div className="menu-overlay" onClick={closeMenu}></div>}

        <nav className={isOpen ? "nav-active" : ""}>
          <a href="#about" onClick={closeMenu}>Sobre</a>
          <a href="#projects" onClick={closeMenu}>Projetos</a>
          <a href="#contact" onClick={closeMenu}>Contato</a>
        </nav>

        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle Menu">
          {isOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>
    </header>
  )
}