import React from 'react'
import circleSvg from '../../assets/images/icon-circle (1).svg';
const OurProductsHero = () => {
  return (
 <div className="about-container-bg abc bg-success position-relative">
    <div className="about-pg-container">
        <div className="about-content">
            <div className="title-about">
               Designing innovative products that drive change
            </div>
            <div className="desc-about">
                Arbisoft is committed to developing products that help our partners reshape industry standards, redefine success and drive positive change on a global scale.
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

export default OurProductsHero
