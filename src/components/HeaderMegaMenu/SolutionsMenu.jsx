import React from 'react'
import bgImg from '../../assets/images/header_nav_nps_eccb2603af.png';
import ClientCard from '../ClientCard';
import logo from '../../assets/images/edx-logo.svg';
import baldman from '../../assets/images/baldman.webp';

const SolutionsMenu = () => {
  return (
  <div className="services-container px-4 py-2">
    <div className="row d-flex ">
      <div className="col ">
       <h5>Data Solutions</h5>
       <ul>
        <li>Data Engineering</li>
        <li>BI and Data analytics </li>
        <li>Data Governane & Security</li>
        <li>Data Migration</li>
        <li>Data Scraping</li> 
       </ul>
      </div>
        <div className="col">
      <h5>Artificial Intelligence</h5>
       <ul>
        <li>Deep Learning</li>
        <li>Agentic AI</li>
        <li>Generative Ai</li>
        <li>Predicitive Analysis</li>
        <li>Sentiment Analysis</li>
        <li>Data Science</li>
        <li>AI Consulting</li>
       
        </ul>
      </div>
        <div className="col">
        <h5>E-Commerce</h5>
       <ul>
        <li>AI chatbots and Customer Support</li>
        <li>eCommerce Development</li>
        <li>Voice Commerce</li>
        <li>Customer Segmentation</li>
        </ul>
      </div>
        <div className="col-lg-4 px-4 py-3 bg">
   <ClientCard logo={logo} description="Arbisoft has been a valued partner to edX since 2013. We work with their engineers day in and day out to advance the Open edX platform and support our learners across the world.”"
   avatar={baldman} designation="Senior Director & Head of Engineering"
   name="Ed Zarecor"
   />
    </div>
</div>

</div>
  )
}

export default SolutionsMenu
