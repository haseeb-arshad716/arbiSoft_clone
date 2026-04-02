import React from 'react'
import { useState } from 'react';
import Button from '../components/Button';
import ClientCard from '../components/ClientCard';

import kayak from '../assets/images/kayakLogo.webp';
import kayakAvt from '../assets/images/Paul_English.webp';
import stanford from '../assets/images/stanford.webp';
import manAvt from '../assets/images/Man_Avatar.webp';
import edx from '../assets/images/edx-logo.svg';
import edxAvt from '../assets/images/baldman.webp';
import philatoUni from '../assets/images/philanthropyUni.webp';
import philatoUniAvt from '../assets/images/diemand.webp';
import worldBank from '../assets/images/world_Bank.webp';
import worldBankAvt from '../assets/images/Alice.webp';
import eHuman from '../assets/images/ehuman_2f9902b12c.webp';
import eHumanAvt from '../assets/images/Alice.webp';
import lendleid from '../assets/images/lendlaid.webp';
import lendlaidAvt from '../assets/images/delvin.webp';
import digitalNative from '../assets/images/digital_natives.webp';
import reifyHealth from '../assets/images/reify_health_5b58894e0c.webp';
import xei from '../assets/images/Xiangqi.webp';
import eillen from '../assets/images/Eileen_logo_9ad0bff0fc.svg';

const Client = () => {
  const [visibleCount, setVisibleCount] = useState(5);
  
     const data = [
    {
id:1,
companyLogo : kayak,
description: "Arbisoft has been my most trusted technology partner for now over 15 years. Arbisoft has very unique methods of recruiting and training, and the results demonstrate that. They have great teams, great positive attitudes and great communication.",
bottomImg : kayakAvt,
ClientName : "Paul English",
designation : "Co-Founder, KAYAK"
    },
     {
id:2,
companyLogo :stanford,
description: "Our affiliation with Yasser Bashir began 6 or 7 years ago. We, at the Stanford/NASA Biocomputation Center at Stanford University, were one of his first clients. Our requests to Yasser and his capable group have ranged from lengthy, mundane photoshop masking on thousands of anatomical images to utterly complex dental simulations and cross platform software development for PCs and Macs. Our previous experience of working with programmers at a great distance was unsatisfactory, but we have enjoyed remarkable success with Yasser. The distance has never been an issue. He is always accessible. Our communications, without exception, have been easy and more than satisfactory. Our demands for world class quality have always been met. It is with pleasure and confidence that we continue to work closely with this exceptional group.",
bottomImg : manAvt,
category:'edTech', 
ClientName : "Dr. Paul Brown",
designation : "Consulting Associate Professor, Stanford University School of Medicine"
    },
     {
id:3,
companyLogo : edx,
description: "Arbisoft has been a valued partner to edX since 2013. We work with their engineers day in and day out to advance the Open edX platform and support our learners across the world.",
bottomImg : edxAvt,
category:'edTech',
ClientName : "Ed Zarecor",
designation : "Senior Director & Head of Engineering"
    },
         {
id:4,
companyLogo : philatoUni,
description: '“I couldn’t be more pleased with the Arbisoft team. Their engineering product is top-notch, as is their client relations and account management. From the beginning, they felt like members of our own team—true partners rather than vendors.”',
bottomImg : philatoUniAvt,
category:'edTech',
ClientName : "Diemand-Yauman",
designation : "CEO, Philanthropy University"
    },
            {
id:5,
companyLogo : worldBank,
category: 'fintech',
description: 'They delivered a high-quality product and their customer service was excellent. We’ve had other teams approach us, asking to use it for their own projects',
bottomImg :worldBankAvt ,
ClientName : "Alice Danon",
designation : "Project Coordinator, World Bank"
    },
{
    id:6,
companyLogo : lendleid,
category: 'ecommerce',
description: 'I certainly attribute the robustness of the search engine to them and I’m glad to have found someone with their resources. They’ve worked with large companies, and their name gives clout to my business',
bottomImg :lendlaidAvt ,
ClientName : "Gerald Devlin",
designation : "CEO & Founder, Lendaid Inc."
    },
    
    {
    id:7,
companyLogo : eHuman,
category:'Healthcare',

description: 'I wanted to tell you how much I appreciate the work you and your team have been doing of all the overseas teams I"ve worked with, yours is the most communicative, most responsive and most talented."',
bottomImg :eHumanAvt ,
ClientName : "Matt Hasel",
designation : "Program Manager, eHuman"
    },

    {
      id : 8,
      companyLogo:digitalNative,
      category : 'technology',
      description:'We were looking for a development partner to write a world class LBS-App for a while. After 2 dead ends we partnered with Arbisoft and never regretted it since. The iOS app ParkTag entered the German Top10 after 2 weeks already. That speaks for itself. It would not have been possible without rock solid development. Offshoring is about trust and development is about skill. I have found both in Arbisoft. Specifically I can praise the no-nonsense attitude, the technological reasoning and the partnership courtesy. I can recommend them to anyone looking for a serious, long-term development partner. Moreover a true partner delivers value add rather than just a service. On multiple occasions we received great tactical suggestions and valued strategic comments from the team working on ParkTag. You certainly don’t hire an army of coding robots with Arbisoft. You partner with very smart, top end global talent. It has been and will be a pleasure working with Arbisoft',
      bottomImg: manAvt,
      ClientName:'Silvan C. Rath',
      designation:'Founder and CEO'
    },
    {
      id : 9,
      companyLogo:reifyHealth,
       category : 'Healthcare',
      description: 'I have worked with the team at Arbisoft for nearly three years. Having brought them into my current organization, I have seen them take on every aspect of development with strong reviews from my development team. They have always been responsive to our needs and quickly address issues or concerns that I have brought up to them. It has been a pleasure working with Yasser and his team!',
      bottomImg:manAvt ,
      ClientName:'Miki Goyal' ,
      designation: 'Vice President Of Engineering, Reify Health'
    },
    {
      id : 10,
      companyLogo:xei,
      description: '"Since joining the Xiangqi.com project, the Arbisoft team has been a tremendous asset to our design efforts. Their work on the new UI has not only enhanced the aesthetics of our platform but has also significantly improved its intuitiveness, making it more user-friendly than ever before. Arbisoft has taken the initiative to design multiple new features that we plan to implement in the coming months. Their ability to envision future functionalities while maintaining a cohesive design language is truly impressive. Their team works closely with our developers and product managers, ensuring that the designs not only meet user requirements, but are also feasible from a technical standpoint. This collaboration has resulted in a smoother workflow and a more efficient development process. We are excited to see how Arbisoft"s contributions will continue to shape the user experience at Xiangqi.com"',
      bottomImg:manAvt ,
      category:'technology',
      ClientName:'David Kavan ' ,
      designation: 'General Manager at Xiangqi.com'
    },
     {
      id : 11,
      companyLogo:eillen,
      category : 'technology',
      description: 'The Arbisoft team has been reliable, responsive, and excellent to work with while developing our full stack MVP',
      bottomImg:manAvt ,
      ClientName:'Jordan Karcher' ,
      designation: 'CEO,Eileen'
    },
   
    

  ];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredData =
  selectedCategory === "All"
    ? data
    : data.filter((item) => item.category === selectedCategory);
    const handleCategoryClick = (category) => {
  if (selectedCategory === category) {
    setSelectedCategory("All"); 
  } else {
    setSelectedCategory(category);
  }

  setVisibleCount(5); 
};
  const loadMore = () => {
  setVisibleCount((prev) => Math.min(prev + 2, data.length));

};
  return (
   <div className="Client-container mt-5 ">
   <div className="para text-center mb-5">What Our <span> Clients </span>Say About Us
   
</div>
<div className="categories d-flex gap-2 align-items-center mb-4">
  <p className="mb-0 text-secondary all-txt" >All </p>

 <button
  onClick={() => handleCategoryClick("technology")}
  className={`category-btn ${
    selectedCategory === "technology" ? "active" : ""
  }`}
>
  Technology
</button>

  <button
  onClick={() => handleCategoryClick("ecommerce")}
  className={`category-btn ${
    selectedCategory === "ecommerce" ? "active" : "not found"
  }`}
>
  E-commerce
</button>

  <button onClick={()=>handleCategoryClick("travel")}  className={`category-btn ${
    selectedCategory === "travel" ? "active" : ""
  }`}>
    Travel
  </button>

  <button onClick={()=>handleCategoryClick("Healthcare")} className={`category-btn ${
    selectedCategory === "Healthcare" ? "active" : ""
  }`}>
    Healthcare
  </button>

  <button onClick={()=>handleCategoryClick("fintech")}  className={`category-btn ${
    selectedCategory === "fintech" ? "active" : ""
  }`}>
    Fintech
  </button>

  <button onClick={()=>handleCategoryClick("edTech")}  className={`category-btn ${
    selectedCategory === "edTech" ? "active" : ""
  }`}>
    Ed-Tech
  </button>
</div>

<div className="masonry-wrapper">
  {filteredData.slice(0, visibleCount).map((item,index) => (
    <div key={`${item.id}-${index}`} className="masonry-item"> 
      <ClientCard 
        logo={item.companyLogo} 
        description={item.description}
        avatar={item.bottomImg}
        name={item.ClientName}
        designation={item.designation}
      />
    </div>
  ))}   
 
</div>
<div className="load-btn text-center">
  {visibleCount < data.length && (
  <div className="load-btn text-center">
    <Button onClick={loadMore}>Load More</Button>
  </div>
)}
  </div>
   </div>
  )
}

export default Client
