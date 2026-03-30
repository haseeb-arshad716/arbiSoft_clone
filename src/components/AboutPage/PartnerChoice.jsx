import React from 'react';
import build from '../../assets/images/buid.png';
import create from '../../assets/images/create.png';
import proven from '../../assets/images/proven.png';
import PartnerCard from './PartnerCard';
const data = [
    {
        id:1,
        logo: build,
        title:"Building partnerships that last",
        desc: "We nurture long-term relationships by creating value for our clients in all industries."
    },
    {
        id: 2, 
        logo:create,
        title:"Creating value",
        desc: "Our world-class team of engineers is ready to take on diverse and challenging projects to create real value."

    },
    {
        id:3,
        logo:proven,
        title: "Proven capability",
        desc: "Give us a problem and we will engineer a solution! We build enterprise and analytical software for every industry."
    }
]
const PartnerChoice = () => {
  return (
   <section className="partner-container">
    <p className="title-partner text-center">
        Why we're the partner of choice for our clients
    </p>
    <div className="partner-row " style={{display: 'flex', gap: '20px', flexWrap: 'wrap',justifyContent:'center'}}>
  {data.map((card) => (
    <PartnerCard
      key={card.id}
      desc={card.desc}
      logo={card.logo}
      title={card.title}
    />
  ))}
</div>
   </section>
)}

export default PartnerChoice
