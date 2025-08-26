import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCirclePlus } from '@fortawesome/free-solid-svg-icons';
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { VscChromeClose } from 'react-icons/vsc';
import './Pages.css';
import Card from '../Card';




import productData from './productData';

/*
import FerrousTable from './Product tables/FerrousTable';
import StainlessSteelTable from './Product tables/StainlessSteelTable';
import CopperTable from './Product tables/CopperTable';
import AluminumTable from './Product tables/AluminumTable';
import GoldTable from './Product tables/GoldTable';
import LeadTable from './Product tables/LeadTable';
import product_page_image1 from "../images/product_page_images (1).png";
import product_page_image2 from "../images/product_page_images (2).png";
import product_page_image3 from "../images/product_page_images (3).png";
import product_page_image4 from "../images/product_page_images (4).png";

import Cpc from './Product tables/Cpc';
import Coal from './Product tables/Coal';
import CalcinedAnthraciteTable from './Product tables/ferrous_table';
import CarbonElectrode from './Product tables/CarbonElectrode';
import CarbonTampingpaste from './Product tables/CarbonTampingpaste';
import GraphiteGranulesFines from './Product tables/GraphiteGranulesFines';
import CarbonRaiser from './Product tables/CarbonRaiser';
import FerroAlloysTable from './Product tables/FerroAlloysTable';
import MetallurgicalCokeTable from './Product tables/MetallurgicalCokeTable';
import AmorphousGraphiteTable from './Product tables/AmorphousGraphiteTable';
import PelletCokeTable from './Product tables/PelletCokeTable';
import Cpcgraph from './graphs/Cpc_graph';
import CalcinedAnthraciteGraph from './graphs/CalcinedAnthraciteGraph';
import CarbonRiserGraph from './graphs/CarbonRiserGraph';
import CarbonElectrodePasteGraph from './graphs/CarbonElectrodePasteGraph';
import CarbonTampingPasteGraph from './graphs/CarbonTampingPasteGraph';
import CoalGraph from './graphs/CoalGraph';
import FerroAlloysGraph from './graphs/FerroAlloysGraph';
import MetallurgicalCokeGraph from './graphs/MetallurgicalCokeGraph';
import AmorphousGraphiteGraph from './graphs/AmorphousGraphiteGraph';
import PelletCokeGraph from './graphs/PelletCokeGraph';
import CarbonAnodePasteGraph from './graphs/CarbonAnodePasteGraph';
import RefractoryFireBrick from './Product tables/RefractoryFireBrick';
import CastableRefractories from './Product tables/CastableRefractories';
import FerrochromeTable from './Product tables/FerrochromeTable';
import FerromanganeseTable from './Product tables/FerromanganeseTable';
import FerroSiliconTable from './Product tables/FerroSiliconTable';
import FerroSiliconGraph from './graphs/FerroSiliconGraph';
import FerroManganeseGraph from './graphs/FerroManganeseGraph';
import FerrochromeGraph from './graphs/FerrochromeGraph';
import SilicoManganeseTable from './Product tables/SilicoManganeseTable';
import SilicoManganeseGraph from './graphs/SilicoManganeseGraph';
*/
function Product() {
  const { productName } = useParams();
  const [showTable, setShowTable] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselItemsRef = useRef(null);
  const prevButtonRef = useRef(null);
  const nextButtonRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const product = productData.find((product) => product.product_url === productName);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScrollPrevious = () => {
      if (carouselItemsRef.current && currentSlide > 0) {
        const scrollDistance = carouselItemsRef.current.offsetWidth * (currentSlide - 1); // Adjusted scroll distance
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

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const totalItems = 14;

  const showSlideTable = () => setShowTable(!showTable); // Renamed function to avoid redeclaration

  let tableComponent;
  let GraphComponent;
  let showGraphPage = true;

  //   switch (product.id) {

  //  case 1:
  //       // tableComponent = <FerrousTable />;
  //      // GraphComponent = <Cpcgraph />;
  //       break;
  //       case 2:
  //     //  tableComponent = <StainlessSteelTable />;
  //      // GraphComponent = <CalcinedAnthraciteGraph />;
  //       break;
  //     case 3:
  //       // tableComponent = <CopperTable />;
  //    //   GraphComponent = <CarbonAnodePasteGraph />;
  //       break;
  //     case 4:
  //       tableComponent = <AluminumTable />;
  //    //   GraphComponent = <CarbonRiserGraph />;
  //       break;
  //     case 5:
  //       tableComponent = <GoldTable />;
  //     //  GraphComponent = <CarbonElectrodePasteGraph />;
  //       break;
  //     case 6:
  //       tableComponent = <LeadTable />;
  //     //  GraphComponent = <CarbonTampingPasteGraph />;
  //       break;
  //   /*   case 7:
  //       tableComponent = <GraphiteGranulesFines />;
  //       GraphComponent = <AmorphousGraphiteGraph />;
  //       break;
  //     case 8:
  //       tableComponent = <Coal />;
  //       GraphComponent = <CoalGraph />;
  //       break;
  //     case 9:
  //       tableComponent = <FerroAlloysTable />;
  //       GraphComponent = <FerroAlloysGraph />;
  //       break;
  //     case 10:
  //       tableComponent = <MetallurgicalCokeTable />;
  //       GraphComponent = <MetallurgicalCokeGraph />;
  //       break;
  //     case 11:
  //       tableComponent = <AmorphousGraphiteTable />;
  //       GraphComponent = <AmorphousGraphiteGraph />;
  //       break;
  //     case 12:
  //       tableComponent = <PelletCokeTable />;
  //       GraphComponent = <PelletCokeGraph />;
  //       break;
  //     case 13:
  //       showGraphPage = false;
  //       tableComponent = <RefractoryFireBrick />;
  //       break;
  //     case 14:
  //       showGraphPage = false;
  //       tableComponent = <CastableRefractories />;
  //       break;
  //     case 15:
  //       tableComponent = <FerroSiliconTable />;
  //       GraphComponent = <FerroSiliconGraph />;
  //       break;
  //     case 16:
  //       tableComponent = <FerromanganeseTable />;
  //       GraphComponent = <FerroManganeseGraph />;
  //       break;
  //     case 17:
  //       tableComponent = <FerrochromeTable />;
  //       GraphComponent = <FerrochromeGraph />;
  //       break;
  //     case 18:
  //       tableComponent = <SilicoManganeseTable />;
  //       GraphComponent = <SilicoManganeseGraph />;
  //       break;
  //          */
  //     default:
  //       tableComponent = null;
  //       GraphComponent = null;


  //   }

  return (
    <div className='product'>
      <div className='product-main'>
        <img src={product.image} alt={product.title} />
        <div className='product-info'>
          <h1 className='product-heading'>{product.title}</h1>
          <p className='product-detail'>{product.paragraph}</p>
          <hr />
          <h3>Key specification</h3>
          {/* <FontAwesomeIcon
            icon={faCirclePlus}
            onClick={() => setShowTable(!showTable)}
            style={{ color: "#000000", float: "right" }}
          /> */}
          <p>Main elements: {product.Main_element}</p>
          <hr />
          <h3>Sizes</h3>
          <p>{product.sizes_detail}</p>
          <hr />
          <h3>Packing</h3>
          <p>{product.packing_detail}</p>
        </div>
      </div>

      {showGraphPage && (
        <div className='Graph-page' onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <div className='Graph-flex-box' ref={carouselItemsRef}>
            {GraphComponent}
          </div>
          <div className="carousel-buttons">
            <button
              ref={prevButtonRef}
              className="carousel-button-prev"
              disabled={currentSlide === 0}
              style={{ left: `${isHovered ? '20px' : '-55px'}` }}
              onClick={() => setCurrentSlide((prevSlide) => prevSlide - 1)}
            >
              <FiChevronLeft />
            </button>
            <button
              ref={nextButtonRef}
              className="carousel-button-next"
              disabled={currentSlide === totalItems - 1}
              style={{ right: `${isHovered ? '20px' : '-55px'}` }}
              onClick={() => setCurrentSlide((prevSlide) => prevSlide + 1)}
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      )}

      <div className='product-images-with-headlines'>
        {/*
        <Productdetail
          style={{ backgroundColor: "#F5F9FA" }}
          product_img={product_page_image3}
          content={
            <div className='product-caption'>
              <p className='hidden'>Carbon Source in the</p>
              <p><span className='hightlights'>Production of steel</span> and other metals</p>
            </div>
          }
        />
        <Productdetail
          style={{ flexDirection: 'row-reverse', backgroundColor: "#E5E5E5" }}
          product_img={product_page_image1}
          content={
            <div className='product-caption'>
              <p><span className='hightlights'>Reductant in the smelting</span> </p>
              <p className='hidden'>of iron and other metals</p>
            </div>
          }
        />
        <Productdetail
          style={{ backgroundColor: "#EBE7E8" }}
          product_img={product_page_image4}
          content={
            <div className='product-caption'>
              <p>Fuel in <span className='hightlights'>Power generation</span></p>
              <p className='hidden'>and cement production</p>
            </div>
          }
        />
        <Productdetail
          style={{ flexDirection: 'row-reverse', backgroundColor: "#C6C6C6" }}
          product_img={product_page_image2}
          content={
            <div className='product-caption'>
              <p><span className='hidden'>Raw material in the </span> <span className='hightlights'>Production of anodes</span></p>
              <p className='hidden'>for the aluminum industry</p>
            </div>
          }
        />
        */}
      </div>

      <Card customClass="product-card" isProductComponent={true} />


      <div className={showTable ? 'product-table-overlay active' : 'product-table-overlay'} onClick={showSlideTable} />

      <div className={showTable ? 'product-table active' : 'product-table'}>
        <VscChromeClose className='close-icon' onClick={showSlideTable} />
        <div className='table-top-heading'>
          <h1>Key Specifications</h1>
          <hr />
        </div>
        {tableComponent}
      </div>
    </div>

  );
}

export default Product;
