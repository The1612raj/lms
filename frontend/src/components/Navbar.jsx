import React,{useState} from "react"
import {navbarStyles} from '../assets/dummyStyles'
import logo from '../assets/logo.png'

const Navbar = () => {
    const [isScrolled, setIsScrolled] = RuseState(false);
    const [showNavbar, setShowNavbar] = React.useState(true);
  return (
    <nav className={`${navbarStyles.navbar} ${
        showNavbar ? navbarStyles.navbarVisible : navbarStyles.navbarHidden
    } ${
        isScrolled ? navbarStyles.navbarScrolled : navbarStyles.navbarDefault
    }`}>
        <div className={navbarStyles.container}>
            <div className={navbarStyles.innerContainer}>
                {/* Logo Section */}
                <div className=" flex items-center gap-3 select-none">
                    <img src={logo} alt="Logo" className="w-12 h-12"/>

                </div>
             </div>  
        </div>    

    </nav>
    
  )
}

export default Navbar