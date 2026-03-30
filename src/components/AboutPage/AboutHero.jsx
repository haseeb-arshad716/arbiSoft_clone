import React from 'react'
import circleSvg from '../../assets/images/icon-circle (1).svg'
const AboutHero = () => {
  return (
    <div className="about-container-bg bg-success position-relative">
    <div className="about-pg-container">
        <div className="about-content">
            <div className="title-about">
                Empowering businesses for the modern age
            </div>
            <div className="desc-about">
                Specializing in integrated software, data management, and development services, that enable businesses to take the digital leap to growth and success.
            </div>
            <div className="about-img-container mt-4">
                <div className="row d-flex">
                    <div className="img-text">
                    <img src={circleSvg} alt="" style={{width:'60px'}} /> <span>Let’s work together</span>
                </div>
                </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default AboutHero
