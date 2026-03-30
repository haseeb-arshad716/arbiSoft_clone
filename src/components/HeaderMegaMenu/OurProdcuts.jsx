import React from 'react'
import fix from '../../assets/images/fixalert_product_mockup_2fe6cfe710.svg';
import workStream from '../../assets/images/workstream_product_mockup_46ef458ef0.svg';
import edly from '../../assets/images/edly_product_mockup_8466974d29.svg';
import hireStream from '../../assets/images/hirestream.svg'
import ProdCard from '../ProductCard/ProdCard';
const CardData = [
  {id:1, title:"Real-time Maintenance Reporting", 
    img: fix,
    description:'Instantly report and resolve infrastructure issues with a centralized, mobile-friendly system.'
  },
   {id:2, title:"Workflow Automation Platform", 
    img:workStream,
    description:'Streamline team operations and approvals with customizable workflows and real-time tracking.'
  },
   {id:3, title:"Recruitment Automation Tool", 
    img:edly,
    description:'Automate hiring pipelines, reduce manual effort, and make smarter recruitment decisions.'
  },
  {id:4, title:"Learner Engagement Platform", 
    img:hireStream,
    description:'Create engaging learning experiences that boost course completion and learner retention.'
  },
]
const OurProdcuts = () => {
  return (
    
     <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',  
      gap: '10px',                            
      padding: '20px'
    }}>
      {CardData.map(card => (
        <ProdCard 
          key={card.id}
          image={card.img}
          title={card.title}
          description={card.description}
          link="#"
        />
      ))}
    </div>
  )}

export default OurProdcuts
