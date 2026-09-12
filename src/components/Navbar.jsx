import { useState } from "react";
import hamburgerIcon from '../assets/icons/hamburger_icon.png';

const navLinks = [
  { href: '#about-me', label: 'About Me' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#experience', label: 'Experience' },
  { href: '#certification', label: 'Certification & Award' },
];


function Navbar () {
    const [showNav, setShowNav] = useState(false)
    
    const humburgerAction = () => {
      if(showNav == true) {
        setShowNav(false)
      } else {
        setShowNav(true)
      }
    }

    return (
      <nav className="fixed z-10 border-b-2 border-brand-accent bg-brand-dark top-0 transform left-1/2 -translate-x-1/2 w-full flex items-center justify-between py-5 px-5 md:pl-52 md:pr-20">
        <a className="block text-white font-bold text-xl" href="#hero">
          <h3>
          BENEDICTUS <br/>
          J/V
          </h3>
        </a>

        <ul 
            className={`
                fixed right-0 top-20 h-screen w-[60%] flex flex-col px-6 pt-10 justify-start text-end bg-brand-dark transition-transform duration-300 ease-in-out z-50 ${showNav ? "translate-x-0" : "translate-x-full"} lg:static lg:h-auto lg:w-auto lg:flex-row lg:items-center lg:space-x-10 lg:px-0 lg:pt-0 lg:bg-transparent lg:translate-x-0 lg:transition-none
            `}
            >
            {navLinks.map((link) => (
                /* Jarak bawah cuma buat mobile, desktop di-reset ke 0 */
                <li key={link.label} className="mb-10 lg:mb-0 md:border-none border-b border-b-brand-accent pb-3">
                  <a 
                      href={link.href} 
                      className="text-white text-[20px] font-semibold hover:text-brand-blueDark transition-colors"
                  >
                      {link.label}
                  </a>
                </li>
            ))}
        </ul>
        <button className="lg:hidden w-10"  onClick={humburgerAction}>
              <img className="cursor-pointer" src={hamburgerIcon} alt="" />
        </button>
        
      </nav>
    );
}

export default Navbar;