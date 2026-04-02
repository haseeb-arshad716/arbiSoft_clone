import React from 'react'
import Marquee from "react-fast-marquee";
import insurify from '../assets/images/insurify_d7f460f369.webp';
import labX from '../assets/images/lab_exchange.webp';
import worldBank from '../assets/images/worldLogo.webp';
import twinner from '../assets/images/twinner_7285f20ac9 (1).webp';
import importIo from '../assets/images/import.io.webp';
import cerp from '../assets/images/cerp.webp';
import maiden from '../assets/images/maiden_century_216e53b6e0 (1).webp';


const images = [
  insurify,
  labX,
  worldBank,
  twinner,
  importIo,
  cerp,
  maiden
]

const Banner = () => {
  return (
   <section className='banner-bg mt-5'>
<div className="banner-container    ">
    <p className='journey-para'>
    A Journey of <span> 19 years </span> with  <span>550+</span> partnerships and <span>100+</span> technologies employed</p>

<div className="score-container ">
  <div className="col">
    <p className="score-title">95%</p>
    <p className="score-para">Client Satisfaction Rate</p>
  </div>

  <div className="divider"></div> 
  
  <div className="col">
    <p className="score-title">Zero</p>
    <p className="score-para">Detractors</p>
  </div>

  <div className="divider"></div>

  <div className="col">
    <p className="score-title">81.8</p>
    <p className="score-para">Net Promoter Score</p>
  </div>

  <div className="divider"></div>

  <div className="col">
    <p className="score-title">Avg. 5 Years</p>
    <p className="score-para">Client Relationship</p>
  </div>
</div>
</div>
<Marquee speed={70} gradient={false} pauseOnHover={true} className='position-relative' >
  <div className="image-container mb-5" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
    {images.map((imgSrc, index) => (
      <img
        key={index}
        src={imgSrc}
        alt={`logo-${index}`}
        style={{
          width: '200px',   
          height: '80px',  
          objectFit: 'contain'
        }}
      />
    ))}
  </div>
</Marquee>

   </section>
  )
}

export default Banner
