import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useLocation, useNavigate } from 'react-router-dom';
// import { MdKeyboardArrowRight } from 'react-icons/md';
import './Pages.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import home from '../images/home (1).png';
import productimg from '../images/package.png';
import aboutus from '../images/info.png';
import team from '../images/briefcase.png';
import contactus from '../images/contact-us.png';
import BeneLogo from './../images/benelogo1.png'
import faqquestions from '../images/help.png';
import { VscChromeClose } from 'react-icons/vsc';
import navarrow from '../images/nav_arrow.png';
import { faBars, faCaretDown, faCaretRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [sidebar, setSidebar] = useState(false);
  const [showProductMenu, setShowProductMenu] = useState(false);
  const [showFerroSubMenu, setShowFerroSubMenu] = useState(false); // New state for "Ferro Alloys" sub-menu
  const navigate = useNavigate();
  const location = useLocation();

  const getPageName = (pathname) => {
    if (pathname === '/') {
      return 'Bene';
    } else {
      const pathParts = pathname.split('/');
      return pathParts[pathParts.length - 1];
    }
  };

  useEffect(() => {
    const pageName = getPageName(location.pathname);
    document.title = pageName;
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const showSidebar = () => setSidebar(!sidebar);

  const toggleProductMenu = () => {
    setShowProductMenu(!showProductMenu);
  };

  const toggleFerroSubMenu = () => {
    setShowFerroSubMenu(!showFerroSubMenu);
  };

  // const handleProductClick = (productName) => {
  //   // Perform actions based on the clicked product ID
  //   console.log(`Clicked product ID: ${productName}`);
  //   navigate(`/products/${productName}`);
  //   window.scrollTo(0, 0);
  // };


  const handleProductLink = (pageName)=>{
    navigate(`/products/${pageName}`);
    toggleProductMenu()
    setShowProductMenu(false)
  }

  return (
    <>
      <div className='top-blank-bar'></div>
      <div className="navbar">
        <button className="menu-bars" onClick={showSidebar}>
          <FontAwesomeIcon icon={faBars} style={{ color: 'black' }} />
        </button>
        <h1 className="navbar-list-heading">
          <Link to="/" className='logo-name'>
            {/* <span className="heading-1"> Bene</span> */}
            <img src={BeneLogo} className='bene-logo'/>
          </Link>
          
        </h1>
      </div>
      <nav className={sidebar ? 'nav-menu active' : 'nav-menu'} id='product-nav-text'>
        <ul className="nav-menu-items" >
          <div className='navbar-cross-icon-heading' style={{ display: 'flex', alignItems: 'center' }}>
            <li className="navbar-toggle">Menu</li>
            <VscChromeClose onClick={showSidebar} />
          </div>
          <div style={{marginTop:"105px"}}>
          
          {!showProductMenu && (
            <>
              <Link to="/" className="custom-link">
                <li className="nav-text" onClick={showSidebar}>
                  <img className="navbar-icons" src={home}  alt="h"/>
                  <span> Home</span>
                </li>
              </Link>
              <Link to="/aboutus" className="custom-link">
                <li className="nav-text" onClick={showSidebar}>
                  <img className="navbar-icons" src={aboutus} alt="g"/>
                  <span>   About us </span>
                </li>
              </Link>
            </>
          )}
          
          <li className={`nav-text${showProductMenu ? 'hide' : ''}`} style={{display:"flex"}} >
            {!showProductMenu && <img className="navbar-icons" src={productimg} alt="m"/>}
            {showProductMenu ? (
              <div className="sub-menu">

                <li className="nav-subtext" onClick={() => handleProductLink('Ferrous')}>
                  Ferrous 
                </li>
                <li className="nav-subtext" onClick={() => handleProductLink('Stainless-Steel')}>
                  Stainless Steel
                </li>
              <li className="nav-subtext" onClick={() => handleProductLink('Copper')}>
                  Copper
                </li>
                <li className="nav-subtext" onClick={() => handleProductLink('Aluminum')}>
                  Aluminum
                </li>
                <li className="nav-subtext" onClick={() => handleProductLink('Gold-Nuggets')}>
                  Gold nuggets
                </li>
           <li className="nav-subtext" onClick={() => handleProductLink('Lead')}>
                  Lead
                </li>
                    

                <li className="nav-subtext" onClick={() => handleProductLink('Corn-Feed')}>
  Corn Feed
</li>
<li className="nav-subtext" onClick={() => handleProductLink('Soybean')}>
  Soybean
</li>
<li className="nav-subtext" onClick={() => handleProductLink('Red-Kidney-Beans')}>
  Red Kidney Beans
</li>
<li className="nav-subtext" onClick={() => handleProductLink('Black-Matpe-Urad-Dal')}>
  Black Matpe (Urad Dal)
</li>

<li className="nav-subtext" onClick={() => handleProductLink('Toor-Whole-Pigeon-Peas')}>
<li className="nav-subtext" onClick={() => handleProductLink('Coffee')}>
  Coffee
</li>
<li className="nav-subtext" onClick={() => handleProductLink('Cocoa')}>
  Cocoa
</li>

<li className="nav-subtext" onClick={() => handleProductLink('Copra')}>
  Copra
</li>

  Toor Whole (Pigeon Peas)
</li>

                  
              </div>
            ) : (
              <li  style={{width:"100%"}}  onClick={toggleProductMenu}> 
             <span  >Product</span>
             </li>
            //  'Product'
            )}

            {location.pathname !== '' && !showProductMenu && (
              <span className="after">
                <img src={navarrow} alt='dd'/>
              </span>
            )}
          </li>
          {!showProductMenu && (
            <>
              <Link to="/Join-our-team" className="custom-link">
                <li className={`nav-text ${showProductMenu ? 'hide' : ''}`} onClick={showSidebar}>
                  <img className="navbar-icons" src={team} alt='cc' />
                  <span>  Join our team</span>
                </li>
              </Link>
              <Link to="/contact" className="custom-link">
                <li className={`nav-text ${showProductMenu ? 'hide' : ''}`} onClick={showSidebar}>
                  <img className="navbar-icons" src={contactus} alt='bb'/>
                  <span>Contact us</span>
                </li>
              </Link>
              <Link to="/FAQ" className="custom-link">
                <li className={`nav-text ${showProductMenu ? 'hide' : ''}`} onClick={showSidebar}>
                  <img className="navbar-icons" src={faqquestions} alt='rr' />
                  <span> FAQ</span>
                </li>
              </Link>
            </>
          )}
          </div>
        </ul>
      </nav>
      <div className={`overlay ${sidebar ? 'visible' : ''}`}  onClick={showSidebar} />
    </>
  );
};

export default Navbar;
