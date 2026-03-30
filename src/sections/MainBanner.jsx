import React from 'react'
import startups from '../assets/images/Startups.jpg';
import kayak from '../assets/images/kayak.jpg';
import edx from '../assets/images/edx.jpg';
import MainBannerCard from '../components/MainBannerCard';
import { Autoplay,Navigation} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css";
import "swiper/css/pagination";
import { faL } from '@fortawesome/free-solid-svg-icons';

const data = [
  {
    id:1,
   title:[
    {text: "Creating Real Value: Our Track Record with", highlight : false },
    {text : '50+ Tech Startups', highlight: true}
   ],
    num:"$1B+",
    numTitle:"In Revenue",
    statsPara:"500M+",
    statsDesc:"Number of Users",
    rightImg:startups
  },
  {
    id:2,
    title:[{text : "Work with the Team that Made KAYAK into a Leading", highlight: false},
      {text: " Travel Search Engine", highlight: true}
    ],
    num:"50M+",
    numTitle:"Travelers Served Worldwide",
    statsPara:"18+ Years",
    statsDesc:"In the Travel Tech Industry",
    rightImg:kayak
  },
  {
    id:3,
     title:[{text : "One of the biggest", highlight: false},
      {text: " Open Source Contributors", highlight: true},
      {text : "for Open edx", highlight: false}
    ],
    num:"3000+",
    numTitle:"Pull Requests Across All GitHub Repos.",
    statsPara:"10+",
    statsDesc:"Years of Contribution",
    rightImg:edx
  }
]


const MainBanner = () => {
  return (
    <Swiper
     modules={[Autoplay,Navigation]}
      spaceBetween={50}
      slidesPerView={1}
      loop={true}
       autoplay={{
    delay: 5000,
    disableOnInteraction: false
  }}
  pagination={{ clickable: true }}
  
    navigation={{
  nextEl: ".next-btn",
  prevEl: ".prev-btn",

}}
    
    >
      {data.map((item)=>(
        <SwiperSlide key={item.id}>
          <MainBannerCard
           title={
  <span>
    {item.title.map((part, i) => (
      <span
        key={i}
        style={part.highlight ? { color: "#0a76db" } : {}}
      >
        {part.text}
      </span>
    ))}
  </span>
}
            num={item.num}
            numTitle={item.numTitle}
            statsPara={item.statsPara}
            statsDesc={item.statsDesc}
            rightimage={item.rightImg}
          />
          
        </SwiperSlide>

      ))}
      
    </Swiper>
    
  )
}

export default MainBanner