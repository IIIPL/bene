import React from 'react'
import FaqQuestions from './home page product/Faq_questions'
import { Link } from 'react-router-dom'

function AboutProducts() {

      const title={
            fontSize: 'clamp(24px, 5vw, 33px)',
            fontWeight: 'bold'
          }
          
          const answer_styling={
             padding:"0px"
          }
          

  return (
    <div>

  <FaqQuestions
    question="What types of ferrous metals does Bene offer?"
    answer={
      <>
        We offer a variety of ferrous metals including iron, steel, and stainless steel. Our ferrous metals are sourced from reliable suppliers and processed to meet industry standards.
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="What are the specifications of HMS 1?"
    answer={
      <>
        <strong>Specifications:</strong>
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Thickness: ≥ 6 mm (0.24 inches)</li>
          <li>Composition: Contains heavy steel materials such as beams, plates, rails, and large machinery parts.</li>
          <li>Density: Approximately 7.85 g/cm³</li>
          <li>Impurities: Low levels of impurities; no galvanized or stainless steel, no cast iron.</li>
        </ul>
        <strong>Sizes:</strong>
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Typically in large, irregular shapes that need to be cut down to size.</li>
          <li>Not exceeding 1.5 meters (5 feet) in length and 0.5 meters (1.6 feet) in width.</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
  <FaqQuestions
    question="What are the specifications of HMS 2?"
    answer={
      <>
        <strong>Specifications:</strong>
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Thickness: 3 mm to 6 mm (0.12 to 0.24 inches)</li>
          <li>Composition: Contains lighter gauge steel materials, including galvanized and blackened steel sheets, strips, and smaller machine parts.</li>
          <li>Density: Approximately 7.85 g/cm³</li>
          <li>Impurities: Slightly higher levels of impurities compared to HMS 1 but still no cast iron or stainless steel.</li>
        </ul>
        <strong>Sizes:</strong>
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Smaller, more manageable pieces than HMS 1.</li>
          <li>Not exceeding 1.5 meters (5 feet) in length and 0.5 meters (1.6 feet) in width.</li>
        </ul>
   
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
  <FaqQuestions
    question="What are the specifications of HMS 1 & 2 (80:20 Mix)?"
    answer={
      <>
        <strong>Specifications:</strong>
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Composition: A blend of 80% HMS 1 and 20% HMS 2 by weight.</li>
          <li>Thickness: Varies between the thicknesses of HMS 1 and HMS 2.</li>
          <li>Density: Approximately 7.85 g/cm³</li>
          <li>Impurities: Balanced level of impurities as per the mix ratio.</li>
        </ul>
        <strong>Sizes:</strong>
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Mix includes both large and smaller pieces, under 1.5 meters (5 feet) in length and 0.5 meters (1.6 feet) in width .</li>
        </ul>

      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
<FaqQuestions
  question="What are the grades of Stainless Steel provided by Bene?"
  answer={
    <>
      <strong>Grade 304 Stainless Steel:</strong><br />
      Specifications:
                   <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
        <li>Chromium: 18-20%</li>
        <li>Nickel: 8-10.5%</li>
        <li>Carbon: ≤ 0.08%</li>
        <li>Density: 8.0 g/cm³</li>
      </ul>
      <br />
      
      <strong>Grade 316 Stainless Steel:</strong><br />
      Specifications:
                   <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
        <li>Chromium: 16-18%</li>
        <li>Nickel: 10-14%</li>
        <li>Molybdenum: 2-3%</li>
        <li>Carbon: ≤ 0.08%</li>
        <li>Density: 8.0 g/cm³</li>
      </ul>
      <br />
      
      <strong>Grade 430 Stainless Steel:</strong><br />
      Specifications:
                   <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
        <li>Chromium: 16-18%</li>
        <li>Nickel: ≤ 0.75%</li>
        <li>Carbon: ≤ 0.12%</li>
        <li>Density: 7.7 g/cm³</li>
      </ul>
    </>
  }
  showBorder={true}
  title={title}
  answer_styling={answer_styling}
/>


<FaqQuestions
    question="What are the specifications of the different grades of Copper?"
    answer={
      <>
        <strong>#1 Copper:</strong><br />
Specifications: Clean, unalloyed copper solids, not smaller than 16 gauge (1/16 inch) diameter, and free of excessive oxidation or corrosion.<br />
Sizes: Typically ranges from thick copper wire to heavier gauge sheeting or tubing.<br />
<br />
<strong>#2 Copper:</strong><br />
Specifications: Clean copper tubing, piping, or wire that may contain soldered joints or paint coatings but must be free of excessive corrosion.<br />
Sizes: Includes copper tubing with less than 1/16 inch wall thickness and bare bright copper wire.<br />
<br />
<strong>Mixed Copper:</strong><br />
Specifications: Contains a variety of copper materials such as sheet copper, gutters, downspouts, and clean, unalloyed copper, but may include light or heavy gauge materials.<br />
Sizes: Mixed sizes ranging from thin sheet copper to heavier gauge materials.
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

<FaqQuestions
    question="What is the purity of transformer copper?"
    answer={
      <>
           Transformer copper is primarily found in the form of windings and coils, extracted from both working and non-working transformers. These are processed to remove insulation and non-copper materials.
           Transformer copper is known for its high purity, typically ranging from 96% to 98%. This level of purity ensures efficient electrical conductivity, making it ideal for various applications.
           Acceptable contamination levels for transformer copper are typically below 1%, including any insulation residue or soldering materials.
           </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

 

 

<FaqQuestions
  question="What are the specifications of the aluminum products provided?"
  answer={
    <>
      <strong>Aluminum Ingots:</strong><br />
      Specifications: Pure aluminum with consistent quality.<br />
      Sizes: Available in standard sizes suitable for various industrial applications.<br />
      <br />
      <strong>Aluminum Sheets:</strong><br />
      Specifications: High-grade aluminum sheets inspected for purity and durability.<br />
      Sizes: Customizable to meet specific project needs.<br />
    </>
  }
  showBorder={true}
  title={title}
  answer_styling={answer_styling}
/>
<FaqQuestions
  question="What are the specifications of the gold nuggets provided?"
  answer={
    <>
      <strong>Gold Nuggets:</strong><br />
      Specifications: Natural gold nuggets sourced responsibly.<br />
      Sizes: Varies based on natural formations; categorized by purity.<br />
      <br />
      <strong>Gold Dust:</strong><br />
      Specifications: Fine particles of gold, suitable for refining and jewelry making.<br />
      Sizes: Typically sold by weight by purity.<br />
    </>
  }
  showBorder={true}
  title={title}
  answer_styling={answer_styling}
/>
<FaqQuestions
  question="What are the specifications of the lead products provided?"
  answer={
    <>
      <strong>Lead Ingot:</strong><br />
      Specifications:
      <ul style={{ paddingLeft: '20px' }}>
        <li>High-purity lead with minimal impurities.</li>
        <li>Available in various weights to suit different industrial needs.</li>
      </ul>
      <br />

      <strong>Lead Sheet:</strong><br />
      Specifications:
      <ul style={{ paddingLeft: '20px' }}>
        <li>High-quality lead sheets inspected for safety and quality.</li>
        <li>Customizable sizes to meet specific project requirements.</li>
        <li>
          Composition:
          <ul style={{ paddingLeft: '20px' }}>
            <li>Lead: High-purity lead (typically 99.9% or higher).</li>
            <li>Other elements: Minimal impurities such as arsenic, antimony, etc.</li>
          </ul>
        </li>
      </ul>
    </>
  }
  showBorder={true}
  title={title}
  answer_styling={answer_styling}
/>

  
  <FaqQuestions
    question="What shipping options are available for metal orders?"
    answer={
      <>
        We offer various shipping options, including containerized and bulk shipping. Our logistics team ensures timely and cost-effective delivery to any destination worldwide.
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
  <FaqQuestions
    question="Can Bene provide custom processing for metals?"
    answer={
      <>
        Yes, we offer custom processing services for metals to meet specific client requirements. Our facilities are equipped to handle various processing needs, including cutting, shredding, and baling.
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
  <FaqQuestions
    question="What documentation is provided with each metal shipment?"
    answer={
      <>
        Each shipment comes with comprehensive documentation, including quality certificates, weight tickets, and compliance reports. We ensure all necessary paperwork is in order for smooth customs clearance.
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
  <FaqQuestions
    question="How does Bene handle environmental regulations for metal trading?"
    answer={
      <>
        We adhere to all local and international environmental regulations. Our processes are designed to minimize environmental impact, and we ensure all our metal trading activities comply with the necessary standards.
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
  <FaqQuestions
    question="What payment terms are available for purchasing metals from Bene?"
    answer={
      <>
        We offer flexible payment terms to suit the needs of our clients. Payment options include Payment on Draft BL, 
        letters of credit, bank transfers, and other secure methods to facilitate smooth transactions.
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
  <FaqQuestions
    question="How can traders get a quote for metals from Bene?"
    answer={
      <>
        Traders can contact us directly via email at{' '}
        <Link to='mailto:info@benellc.com' className='link'>
          info@benellc.com
        </Link>{' '} to request a quote. Our team will provide detailed pricing and availability information based on current market conditions.
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
</div>


  )
}

export default AboutProducts