import React from 'react'
import bgImg from '../../assets/images/header_nav_nps_eccb2603af.png';
const ServicesMenu = () => {
  return (
  <div className="services-container px-4 py-2">
    <div className="row d-flex ">
      <div className="col ">
       <h5>Development & QA</h5>
       <ul>
        <li>UI/UX Design</li>
        <li>Accessiblitiy Services</li>
        <li>Backend Development</li>
        <li>Custom Software Development</li>
        <li>Software Testing</li>
        <li>Saas Development</li>
        <li>MVP Development</li>
        <li>Software COnsulting</li>
        <li>Front End Development</li>
        <li>Enterprise Software Development</li>  
       </ul>
      </div>
        <div className="col">
      <h5>Mobilitiy & Apps</h5>
       <ul>
        <li>Mobile Apps Development</li>
        <li>Android App Development</li>
        <li>iOS App Development</li>
        <li>Web App Development</li>
       
        </ul>
      </div>
        <div className="col">
        <h5>IT Operations</h5>
       <ul>
        <li>DevOps Services</li>
        <li>Cybersecrity</li>
        <li>Infrastructure Design</li>
        </ul>
      </div>
        <div
  className="col bg-text-col"
  style={{ backgroundImage: `url(${bgImg})`, objectFit: 'contain' }}
>
  <div className="overlay-text">
  <p className="mb-0 NPS" >NPS</p>
  <p className="mb-0 nmb">81.8%</p>
  <p className="mb-0 descritopn">78% of our clients believe that Arbisoft is better than most other providers they have worked with.</p>
  </div>
</div>
      </div>
    </div>

  )
}

export default ServicesMenu
