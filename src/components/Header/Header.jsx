import { NavLink } from 'react-router-dom'
import './Header.css'

import React from 'react'

const Header = () => {
  return (
    <header>
      <nav>
        <ul>
          <li>
            <NavLink to=''>Game</NavLink>
          </li>
          <li>
            <NavLink to='AboutUs'>About us</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
