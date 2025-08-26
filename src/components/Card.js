// src/components/Card.js
import React, { useState, useEffect, useRef } from 'react';
import './Card.css';
import Card2 from './Card2'; // Ensure the correct import
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import productData from './pages/productData'


import ferrous_scrap_image from './images/ferrous_scrap_image.png';
import stainless_steel_scrap_image from './images/stainless_steel_scrap_image.png';
import copper_scrap_image from './images/copper_scrap_image.png';
import aluminum_scrap_image from './images/aluminum_scrap_image.png';
import gold_nuggets_image from './images/gold_nuggets_image.png';
import lead_scrap_image from './images/lead_scrap_image.png';
import coffee_image from "./images/coffee_image.png"
import corn_feed_image from './images/corn_feed_image.png';
import soybean_image from './images/soybean_image.png';
import cocoa_image from './images/cocoa_image.png';
import copra_image from './images/copra_image.png';
import black_matpe_image from './images/black_matpe_image.png';
import red_kidney_beans_image from './images/red_kidney_beans_image.png';
import toor_whole_image from './images/toor_whole_image.png';

function Card({ customClass }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const carouselItemsRef = useRef(null);
  const prevButtonRef = useRef(null);
  const nextButtonRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScrollPrevious = () => {
      if (carouselItemsRef.current && currentSlide > 0) {
        const scrollDistance = carouselItemsRef.current.offsetWidth * (currentSlide - 1);
        carouselItemsRef.current.scrollTo({
          left: scrollDistance,
          behavior: 'smooth',
        });
        setCurrentSlide((prevSlide) => prevSlide - 1);
      }
    };

    const handleScrollNext = () => {
      if (carouselItemsRef.current && currentSlide < totalItems - 1) {
        carouselItemsRef.current.scrollBy({
          left: carouselItemsRef.current.offsetWidth,
          behavior: 'smooth',
        });
        setCurrentSlide((prevSlide) => prevSlide + 1);
      }
    };

    const prevButton = prevButtonRef.current;
    const nextButton = nextButtonRef.current;

    prevButton.addEventListener('click', handleScrollPrevious);
    nextButton.addEventListener('click', handleScrollNext);

    return () => {
      prevButton.removeEventListener('click', handleScrollPrevious);
      nextButton.removeEventListener('click', handleScrollNext);
    };
  }, [currentSlide]);

  const handleProductClick = (productName) => {
    navigate(`/products/${productName}`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const offeredProducts = [
    { img: ferrous_scrap_image, para: "Ferrous" },
    { img: stainless_steel_scrap_image, para: "Stainless Steel" },
    { img: copper_scrap_image, para: "Copper" },
    { img: aluminum_scrap_image, para: "Aluminum" },
    { img: lead_scrap_image, para: "Lead" },
    // { img: gold_nuggets_image, para: "Gold Nuggets" },
    { img: corn_feed_image, para: "Corn Feed" },
    { img: soybean_image, para: "Soybean" },
     { img: red_kidney_beans_image, para: "Red Kidney Beans" },
     { img: black_matpe_image, para: "Black Matpe Urad Dal" },
     { img: toor_whole_image, para: "Toor Whole Pigeon Peas" },
    { img: coffee_image, para: "Coffee" },
    { img: cocoa_image, para: "Cocoa" },
    { img: copra_image, para: "Copra" }
  ].map(product => {
    const matchingProduct = productData.find(p => p.title === product.para);
    return {
      ...product,
      description: matchingProduct ? matchingProduct.paragraph : ''
    };
  });

  const totalItems = offeredProducts.length;

  return (
    <div
      className={`cards ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <p className="offer-product">Products we offer:</p>
      <div className="carousel-items" ref={carouselItemsRef}>
        {offeredProducts.map((product, index) => (
          <Card2
            key={index}
            // customClass={customClass}
            img={product.img}
            para={product.para}
            description={product.description}
            onClick={() => handleProductClick(product.para.replace(/ /g, '-'))}
          />
        ))}
      </div>
      <div className="carousel-buttons">
        <button
          ref={prevButtonRef}
          className="carousel-button-prev"
          disabled={currentSlide === 0}
          style={{ left: isHovered ? '40px' : '-55px' }}
        >
          <FiChevronLeft />
        </button>
        <button
          ref={nextButtonRef}
          className="carousel-button-next"
          disabled={currentSlide === totalItems - 1}
          style={{ right: isHovered ? '40px' : '-55px' }}
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}

export default Card;
