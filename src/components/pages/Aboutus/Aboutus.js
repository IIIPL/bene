import React from 'react'
import aboutus from "../../images/building_line.png";
import about_infra from "../../images/build_line.png"
import "./Aboutus.css"
import Ourculture from './Ourculture'
import quates from '../../images/quatation.png'
import collaborate from '../../images/collaborate.png'
import engineering from '../../images/engineering.png'
import delivery from '../../images/fast-delivery.png'
import induction from '../../images/induction-stove.png'
import money from '../../images/money.png'
import train_tracks from '../../images/train-tracks.png'
// import HelpCenterForm from '../HelpCenterForm';
// import Cpcgraph from '../graphs/Cpc_graph';
// import CalcinedAnthraciteGraph from '../graphs/CalcinedAnthraciteGraph';
// import CarbonAnodePasteGraph from '../graphs/CarbonAnodePasteGraph';
// import CarbonRiserGraph from '../graphs/CarbonRiserGraph';
// import CarbonElectrodePasteGraph from '../graphs/CarbonElectrodePasteGraph';
// import CarbonTampingPasteGraph from '../graphs/CarbonTampingPasteGraph';
// import GraphiteFinesGraph from '../graphs/GraphiteFinesGraph';
// import CoalGraph from '../graphs/CoalGraph';
// import FerroAlloysGraph from '../graphs/FerroAlloysGraph';
// import PelletCokeGraph from '../graphs/PelletCokeGraph';
// import MetallurgicalCokeGraph from '../graphs/MetallurgicalCokeGraph';



function Aboutus() {
  return (
    <div className='about-section'>
        <div className='aboutus-detail'>
<div className='about-title'>
<h3 className='about-page'> About us </h3>
        <h1>Pioneering  <br/>
        Sustainable  <span>Solutions in Global Commodities </span > </h1>
</div>
          <div className='about-images'>
        <img src={aboutus} alt='ab'/>
        </div>
           
        
        </div>
        <div className='aboutus-paragraph'>
          <img src={quates} alt='qq'/>
          <p>Our aim is to become the <span>preferred supplier of high-quality commodities</span>, offering tailored solutions and comprehensive logistical support  <span>to meet our customers' diverse needs.</span> </p>
        </div>
       <div className='outculture-items'>
        <div className='row1'> 
        <Ourculture
        ourculture_image={collaborate}
        heading="Worldwide Collaborations"
        para="Bene collaborates with global players to discover new business opportunities and innovative applications for our high-quality Commodities products."
        />
         <Ourculture
         ourculture_image={engineering}
        heading="Latest Machinery"
        para="Bene is well-equipped with the Latest Machinery and other plant and machinery such as Conveyor, Cranes, balers, compressors required for bulk handling and packaging."
        />
         <Ourculture
         ourculture_image={money}
        heading="Economical Manufacturing"
        para="We combine innovation with experience to minimize manufacturing costs, benefiting all stakeholders."
        />
        </div>
        <div className='row2'>
         <Ourculture
         ourculture_image={delivery}
        heading="Efficient Deliveries"
        para="Bene works with efficient global partners near inland customers and sea ports to ensure efficient delivery."
        />
         <Ourculture
         ourculture_image={induction}
        heading="Optimized Transportation"
        para="Our operations improve system efficiency by integrating real-time data analytics for proactive logistics management.
"
        />
       <Ourculture
       ourculture_image={train_tracks}
        heading="Technology Integration"
        para="We Integrate Transportation Management Systems (TMS) software for streamlined freight booking, shipment tracking, and carrier management."
        />
        </div>

        </div> 
        <div class="about-infra">
  <img src={about_infra} alt="Im" />
  <div class="text-overlay">
    <h2>Leading 
      <br/>
      the Way</h2>
    <p style={{marginTop:"30px"}}> <span style={{color:"#FE5E00"}}>Our commitment to sustainability </span> drives every aspect of our operations, <br/>from sourcing responsibly mined materials to promoting eco-friendly production processes.</p>
    <p style={{paddingTop:"10px"}}>
    Through <span style={{color:"#FE5E00"}}>innovation and responsible resource management.</span>
    </p>
  </div>
</div>

    </div>
  )
}

export default Aboutus