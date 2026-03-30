import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import Button from '../components/Button';

import 'swiper/css';
import 'swiper/css/pagination';

import heroBanner1 from '../assets/images/home_banner_1.png';
import heroBanner2 from '../assets/images/home_banner_2.png';

const Hero = () => {
  const slides = [
    {
      id: 1,
      title: [
        { text: "We Create ", highlight: false },
        { text: "Value", highlight: true },        
        { text: " Through Innovative and Reliable ", highlight: false },
        { text: "Tech", highlight: true },         
        { text: " Solutions", highlight: true }    
      ],
      description: "Trusted by top platforms like edX, KAYAK, and Careem for our transformative solutions and exceptional results.",
      image: heroBanner1
    },
    {
      id: 2,
      title: [
        { text: "Arbisoft ", highlight: false },
        { text: "AI and ML", highlight: true },    
        { text: " Solutions: Delivering Innovation for Tomorrow", highlight: false }
      ],
      description: "We overcome challenges and deliver innovation to serve clients and communities with advanced AI & ML Capabilities.",
      image: heroBanner2
    }
  ];

  return (
    <div className="hero-container">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="mySwiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="hero-slide" 
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="hero-content">
                <h1 className="hero-title">
                  {slide.title.map((part, i) => (
                    <span
                      key={i}
                      style={part.highlight ? { color: '#0a76db' } : {}}
                    >
                      {part.text}
                    </span>
                  ))}
                </h1>
                <p className="hero-desc">{slide.description}</p>
                <Button>Start a Project</Button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Hero;