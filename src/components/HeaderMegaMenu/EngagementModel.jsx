import React from 'react';
import travel from '../../assets/images/travelliance.webp';
import hotoran from '../../assets/images/hotoran.webp';
const EngagementModel = () => {
  return (
    <div className="engagement-container px-3 py-2">
      <div className="row d-flex">
        <div className="col">
          <h5>Software Development Outsourcing</h5>
          <p>Building your software with our expert team.</p>
          <div className="col">
            <h5>
              IT Staff Augmentation
            </h5>
            <p>Quick engagement to boost your team.</p>

            <button type='btn' className="main-btn">Discover More</button>
          </div>
        </div>
        <div className="col">
          <h5>Dedicated Teams</h5>
          <p>Long term, integrated teams for your project success</p>
          <div className="col">
            <h5>New Venture Partnership</h5>
            <p>Collaborative launch for your business success.</p>
          </div>
        </div>
        <div className="col travelliance p-2">
          <p className="travel-title"> Hear from our Clients</p>
          <div className="logo ">
            <img src={travel} alt="" style={{ height: '30px' }} />
          </div>
          <p className="travel-desc mt-2">“Arbisoft partnered with Travelliance (TVA) to develop Accounting, Reporting, & Operations solutions. We helped cut downtime to zero, providing 24/7 support, and making sure their database of 7 million users functions smoothly.”</p>
          <div className="footer- d-flex align-items-center gap-2">
            <div className="img " >
              <img src={hotoran} alt="" style={{ width: '50px' }} />
            </div>
            <div>
              <p className="mb-0 fw-bold">Dori Hotoran</p>
              <p>Director Global Operations - Traveliance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EngagementModel
