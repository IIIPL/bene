import React, { useState } from 'react';
import './Pages.css'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function Footer() {
  const navigate = useNavigate();
  const [showProductList, setShowProductList] = useState(false);
  const [showEmailList, setShowEmailList] = useState(false);
  const[showLearnlist,setshowlearnlist] =useState(false);
  const[showcareerslist,setshowcareerlist]=useState(false)

  const handleProductClick = (productName) => {
    console.log(`Clicked product ID: ${productName}`);
    navigate(`/products/${productName}`);
    window.scrollTo(0, 0);
  };

  const toggleProductList = () => {
    setShowProductList(!showProductList);
  };

  const toggleEmailList = () => {
    setShowEmailList(!showEmailList);
  };
  const toggleCareerlist = () => {
    setshowcareerlist(!showcareerslist);
  };

  const togglelearnList = () => {
    setshowlearnlist(!showLearnlist);
  };

  return (
    <div>
      <footer>
        <div className='Follow-us'>
          <h2 className='follow-button'>Follow us on</h2>
          <hr/>
          <li><a href='https://www.linkedin.com/company/benellc/'><FontAwesomeIcon className='linkdin' icon={faLinkedin} /></a></li>
        </div>
        <div className='Product-info'>
          <h2 onClick={toggleProductList}>Products</h2>
          <hr/>
          <ul className={showProductList ? 'product-list show' : 'product-list'}>
                   <li className='custom-footer-Link' onClick={() => handleProductClick('Ferrous')}>Ferrous </li>
            <li className='custom-footer-Link' onClick={() => handleProductClick('Stainless-Steel')}>Stainless Steel</li>
            <li className='custom-footer-Link' onClick={() => handleProductClick('Copper')}>Copper</li>
            <li className='custom-footer-Link' onClick={() => handleProductClick('Aluminum')}>Aluminum</li>
            <li className='custom-footer-Link' onClick={() => handleProductClick('Lead')}>Lead</li>
            <li className='custom-footer-Link' onClick={() => handleProductClick('Gold-Nuggets')}>Gold nuggets</li>
<li className='custom-footer-Link' onClick={() => handleProductClick('Corn-Feed')}>Corn Feed</li>
<li className='custom-footer-Link' onClick={() => handleProductClick('Soybean')}>Soybean</li>
<li className='custom-footer-Link' onClick={() => handleProductClick('Red-Kidney-Beans')}>Red Kidney Beans</li>
<li className='custom-footer-Link' onClick={() => handleProductClick('Black-Matpe-Urad-Dal')}>Black Matpe (Urad Dal)</li>
<li className='custom-footer-Link' onClick={() => handleProductClick('Toor-Whole-Pigeon-Peas')}>Toor Whole (Pigeon Peas)</li>
<li className='custom-footer-Link' onClick={() => handleProductClick('Coffee')}>Coffee</li>
<li className='custom-footer-Link' onClick={() => handleProductClick('Cocoa')}>Cocoa</li>
<li className='custom-footer-Link' onClick={() => handleProductClick('Copra')}>Copra</li>

                     
          </ul>
        </div>
        <div className='Learn'>
          <h2 onClick={togglelearnList}>Learn</h2>
          <hr/>
          <ul className={showLearnlist ? 'Learn-list show' : 'Learn-list'}>
          <li><Link className='custom-footer-Link' to='/aboutus'>About Us</Link></li>
          <li><Link className='custom-footer-Link' to="/FAQ">FAQs</Link></li>
          </ul>
        </div>
        <div className='contact-info'>
          <h2 onClick={toggleEmailList}>Connect</h2>
          <hr/>
          <ul className={showEmailList ? 'email-list show' : 'email-list'}>
          <li>
            <Link to="mailto:Sales@Benellc.com" className='custom-footer-Link'>Sales@Benellc.com</Link>
          </li>
          <li><Link to="mailto:Technicalservices@Benellc.com" className='custom-footer-Link'>Technicalservices@Benellc.com</Link></li>
          <li><Link to="mailto:Generalinfo@Benellc.com" className='custom-footer-Link'>Generalinfo@Benellc.com</Link></li>
          <li><Link to="/contact" className='custom-footer-Link'>Contact Us</Link></li>
          </ul>
        </div>
        <div className='Careers'>
          <h2 onClick={toggleCareerlist}>Careers</h2>
          <hr/>
          <ul className={showcareerslist ? 'career-list show' : 'career-list'} >
          <li>
            <Link to="/join-our-team" className='custom-footer-Link'>Join Our Team</Link>
          </li>
          </ul>
        </div>
      </footer>
      <div className='footer-bottam-heading'>
        <h1> Bene</h1>
      </div>
    </div>
  );
}

export default Footer;
