import React from "react";
import "./Pages.css";
import Card from "../Card";

import ImageBanner from "./home page product/Section2.js";
import Section3 from "./home page product/Section3.js";
import Moblity from "../images/mobility.png";
import settings from "../images/settings.png";
import helmet from "../images/helmet.png";
import planet from "../images/planet-earth.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import FaqQuestions from "./home page product/Faq_questions";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div>
        <div className="banner-box">
          <div className="text-box">
            <h1>Innovating Tomorrow with Commodities Today.</h1>
            <p>
              Precision. Performance. <span>Delivery Excellence.</span>{" "}
            </p>
          </div>
        </div>
        <Card />
        <ImageBanner />
        <div className="explore-products">
          <div className="left-part">
            <h1>
              Delivering Excellence Through Commodities{" "}
              <span style={{ color: "#9C5755", margin: "0px" }}>
                {" "}
                Expertise
              </span>{" "}
            </h1>
            <button>
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                style={{ color: "#ffffff", paddingRight: "12px" }}
              />{" "}
              Explore products
            </button>
          </div>
          <div className="Right-part">
            <Section3
              img={Moblity}
              title="Seamless Mobility"
              para="Proven track record for providing timely and efficient service to major industries."
            />
            <Section3
              img={settings}
              title="Manufacturing Excellence"
              para="Creating Superior Products through Advanced Manufacturing."
            />
            <Section3
              img={helmet}
              title="Prioritising Safety"
              para="Protecting Lives, Preventing Hazards: Safe Practices for Operating Machines."
            />
            <Section3
              img={planet}
              title="Embracing Sustainability"
              para="The time is always right to do what is right."
            />
          </div>
        </div>
        <div className="faq-question">
          <h1>FAQs</h1>
          <FaqQuestions
    question="What is Bene LLC?"
    answer={
      <>
        <strong>Bene LLC:</strong><br />
        Bene is a global trading company specializing in sourcing and trading a diverse range of commodities, with a focus on supply chain management and logistics solutions. You can contact us via email at{' '}
        <Link to='mailto:info@benellc.com' className='link'>info@benellc.com</Link>.
      </>
    }

  />

  <FaqQuestions
    question="What services does Bene offer?"
    answer={
      <>
        <strong>Services Offered:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Trade & Procurement</li>
          <li>Supply Chain Management</li>
          <li>Aggregator Services</li>
          <li>Selling Agent Services</li>
        </ul>
      </>
    }

  />

  <FaqQuestions
    question="What commodities does Bene trade?"
    answer={
      <>
        <strong>Commodities Traded:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>
            <strong>Metals:</strong><br />
                         <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
              <li>Ferrous, Stainless Steel, Copper, Aluminum, Gold Nuggets, and Lead.</li>
            </ul>
          </li>
          <li>
            <strong>Agricultural Products:</strong><br />
                         <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
              <li>Soyabean, Cashew, Coffee, Cocoa, and Copra.</li>
            </ul>
          </li>
        </ul>
      </>
    }

  />

        </div>
      </div>
    </>
  );
}

export default Home;
