import React, { useState } from 'react';
import './navbar.css';
import logo from '../../assets/sdl.png';
import ContactImg from '../../assets/contact.png';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div>
      <nav className='navbar'>
        <img src={logo} alt='logo' className='logo' />
        
        <div className='desktopMenu'>
          <Link 
            to='intro' 
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500} 
            className='desktopMenuListItem'
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link 
            to='skills' 
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500} 
            className='desktopMenuListItem'
            onClick={closeMenu}
          >
            Skills
          </Link>
          <Link 
            to='about' 
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500} 
            className='desktopMenuListItem'
            onClick={closeMenu}
          >
            About Me
          </Link>
          <Link 
            to='works'
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500} 
            className='desktopMenuListItem'
            onClick={closeMenu}
          >
            Projects
          </Link>
        </div>
        
        <Link 
          to='contact' 
          spy={true} 
          smooth={true} 
          offset={-70} 
          duration={500}
          className='desktopMenuBtn'
        >
          <img src={ContactImg} alt='Contact' className='desktopMenuImg' />
          Contact Me
        </Link>

        <button 
          className='mobileMenuBtn'
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`mobileMenu ${menuOpen ? 'active' : ''}`}>
          <Link 
            to='intro' 
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500} 
            className='mobileMenuListItem'
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link 
            to='skills' 
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500} 
            className='mobileMenuListItem'
            onClick={closeMenu}
          >
            Skills
          </Link>
          <Link 
            to='about' 
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500} 
            className='mobileMenuListItem'
            onClick={closeMenu}
          >
            About Me
          </Link>
          <Link 
            to="works"
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500} 
            className='mobileMenuListItem'
            onClick={closeMenu}
          >
            Projects
          </Link>
          <Link 
            to='contact' 
            spy={true} 
            smooth={true} 
            offset={-70} 
            duration={500}
            className='mobileMenuContactBtn'
            onClick={closeMenu}
          >
            <img src={ContactImg} alt='Contact' className='mobileMenuImg' />
            Contact Me
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;