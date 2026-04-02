import React from 'react'
import Button from '../Button';
import clutch from '../../assets/images/topCluth.webp';
import topDev from '../../assets/images/software_developers.svg';
import clutchRating from '../../assets/images/clutch_2_0d8cf340f1.webp';
import { useState } from 'react';
const imgData = [
  {id:1,
    img: clutch,
    title:'ISO 27001'
  },
  {id:2,
    img: topDev,
    title:'Top Android App Developers 2024'
  },
  {id:3,
    img: clutchRating,
    title:'A score of 4.9 on Clutch'
  },
]

const EngagementHero = () => {

  return (
  
    <section className="hero-engagement">
      <p className="title-hero">Outsourcing, Dedicated Teams, or Augmentation – Choose What Brings You the Most Value at Lower Costs
        </p>
        <div className="row d-flex justify-content-between align-items-center">
          <div className="left-content">
            <p className="description-hero mt-4">
            Choosing the right engagement model can reduce your costs, increase your confidence, and ensure timely project completion.
            </p>
            <Button className='mt-2' >Discover More</Button>
          </div>
          <div className="right-content d-flex  gap-1">
         <div className="img-container-hero">
  {imgData.map((item) => (
    <div className="img-card" key={item.id}>
      <img src={item.img} alt={item.title} />
      <p className="img-title">{item.title}</p>
    </div>
  ))}
</div>
          </div>
        </div>
        
    </section>
    
  )
}

export default EngagementHero
