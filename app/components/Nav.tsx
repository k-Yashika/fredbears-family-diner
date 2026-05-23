import React from 'react'

const Nav = () => {
  return (
    <nav className="nav">
        <a className="nav-logo">Fredbear's <span>Family Diner</span></a>
        <ul className="nav-links">
            <li><a href="/">About</a></li>
            <li><a href="/">Shows</a></li>
            <li><a href="/">Gallery</a></li>
            <li><a href="/">Reserve</a></li>
        </ul>
    </nav>
  )
}

export default Nav