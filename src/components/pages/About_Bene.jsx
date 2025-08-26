import React from 'react'
import FaqQuestions from './home page product/Faq_questions'
import { Link } from 'react-router-dom'

function AboutBene() {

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
    question="What is Bene LLC?"
    answer={
      <>
        <strong>Bene LLC:</strong><br />
        Bene is a global trading company specializing in sourcing and trading a diverse range of commodities, with a focus on supply chain management and logistics solutions. You can contact us via email at{' '}
        <Link to='mailto:info@benellc.com' className='link'>info@benellc.com</Link>.
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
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
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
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
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="How does Bene handle trade and procurement?"
    answer={
      <>
        <strong>Trade and Procurement:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>We have strategic tie-ups with various producers to procure quality products directly from the source and deliver them efficiently to the consumption point, managing the entire supply chain.</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="What is included in Bene’s supply chain management services?"
    answer={
      <>
        <strong>Supply Chain Management Services:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Procurement</li>
          <li>Distribution</li>
          <li>Inventory Management</li>
          <li>Streamlined Operations to ensure timely delivery and efficiency</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="What are Bene's aggregator services?"
    answer={
      <>
        <strong>Aggregator Services:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Our aggregator services connect buyers and sellers in an efficient manner, bringing together a wide range of products and services on our platform.</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="What career opportunities are available at Bene LLC?"
    answer={
      <>
        <strong>Career Opportunities:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>International Trader - Ferrous Metals</li>
          <li>International Trader - Non-Ferrous Metals</li>
          <li>Senior Trader - Agri</li>
          <li>Trader - Metal</li>
          <li>Operations - International Business</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="What qualities does Bene look for in candidates?"
    answer={
      <>
        <strong>Qualities in Candidates:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Industry knowledge and best practices</li>
          <li>Confident communication skills</li>
          <li>Self-motivation and action-orientation</li>
          <li>Strong collaboration abilities</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="What can employees expect at Bene LLC?"
    answer={
      <>
        <strong>Employee Expectations:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>High growth rates</li>
          <li>Global exposure</li>
          <li>A high learning curve</li>
          <li>Work-life balance</li>
          <li>Expert mentorship</li>
          <li>Recognition and motivation</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="How does Bene contribute to environmental sustainability?"
    answer={
      <>
        <strong>Environmental Sustainability:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>We use state-of-the-art equipment and technologies to sort, process, and prepare metals for reuse, helping to reduce waste, conserve energy, and lower greenhouse gas emissions.</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="What is Bene's vision?"
    answer={
      <>
        <strong>Vision:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Our vision is to be the preferred global trading partner, providing exceptional value and reliability to our clients through strong relationships, market insights, and innovative solutions.</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="What is Bene's mission?"
    answer={
      <>
        <strong>Mission:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>Our mission is to exceed clients’ expectations by offering a diverse portfolio of high-quality products, seamless supply chain solutions, and unparalleled customer service, establishing ourselves as a trusted and reliable partner.</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />

  <FaqQuestions
    question="In how many countries does Bene operate?"
    answer={
      <>
        <strong>Global Presence:</strong><br />
                     <ul style={{ paddingLeft: '40px' }}> {/* Adjust padding here */}
          <li>We cover 30+ countries worldwide, with 7+ offices and logistic facilities.</li>
        </ul>
      </>
    }
    showBorder={true}
    title={title}
    answer_styling={answer_styling}
  />
</div>

   
  )
}

export default AboutBene;