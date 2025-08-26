import React, { useState, useEffect } from 'react';
import './Pages.css';
import email_icon from '../images/email_icon (1).png';
import location_icon from '../images/location.png';
import map_photo from '../images/map web1.png';
import { Link } from 'react-router-dom';
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const Article = () => {
  const [activeLocation, setActiveLocation] = useState(null);
  const [isMobileView, setIsMobileView] = useState(false);

  const handleLocationClick = (index) => {
    setActiveLocation(index === activeLocation ? null : index);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 768);
      if (!isMobileView) {
        setActiveLocation(null);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });




  const contactData = [
    {
      heading: 'India',
      email: 'India@Benellc.com'
    },
    {
      heading: 'Thailand',
      email: 'Thailand@Benellc.com'
    },
    {
      heading: 'Korea',
      email: 'Korea@Benellc.com'
    },
    {
      heading: 'Japan',
      email: 'Japan@Benellc.com'
    },
    {
      heading: 'Turkey',
      email: 'Turkey@Benellc.com'
    },
    {
      heading: 'USA',
      email: 'USA@Benellc.com'
    },
    {
      heading: 'Singapore',
      email: 'Singapore@Benellc.com'
    },
    {
      heading: 'Netherlands',
      email: 'Netherlands@Benellc.com'
    },
    {
      heading: 'Indonesia',
      email: 'Indonesia@Benellc.com'
    }
  ];

  return (
    <div className='contact-section-main'>
      <div className='contact-page'>
        <p>Contact us</p>
        <h1>Let’s <span>Get in Touch</span></h1>
      </div>
      <div className="article">
        <div className="row">
          {contactData.map((data, index) => (
            <div key={index} className={`location ${activeLocation === index && isMobileView ? 'active' : ''}`}>
              <div className="header" onClick={() => handleLocationClick(index)}>
                <h2 className={`summary ${isMobileView ? 'clickable' : ''}`} >
                  {data.heading}
                </h2>
                {isMobileView && (
                  <button className="toggle-button" onClick={() => handleLocationClick(index)}>
                    {activeLocation === index ? <FaChevronDown /> : <FaChevronUp />}
                  </button>
                )}
              </div>
              {(activeLocation === index && isMobileView) || !isMobileView ? (
                <div className="content">
  <div className="content-row">
    <img src={email_icon}
      style={{
        height: '28px',
        paddingLeft: '6px',
      }}
      alt="Email Icon" />
    <p>
      <Link to={`mailto:${data.email}`} className="email-link">{data.email}</Link>
    </p>
  </div>

  {data.address && (
    <div className="content-row">
      <img src={location_icon} className="icon" alt="Location Icon" />
      <p>{data.address}</p>
    </div>
  )}
</div>

              ) : null}
            </div>
          ))}
        </div>
      </div>
      <div className="map">
        <img src={map_photo} alt="Map" />
      </div>
    </div>
  );
};

export default Article;
