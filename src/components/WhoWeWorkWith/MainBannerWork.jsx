import React from 'react'
import circle from '../../assets/images/icon-circle (1).svg';
const MainBannerWork = () => {
  return (
   <section className="who-we-work-banner">
          <div className="container-work" >
            <div className="banner-content"style={{maxWidth:'738px'
          }}>
            <h1 style={{fontSize:'60px' , fontWeight:'600'}}>From startups to enterprises, we work with the world’s best</h1>
            <p className="desc-work">
              With over a decade of experience in technology consultancy, we’ve created thousands of solutions to help businesses like yours expand at a rapid scale. From startups to large-scale enterprises, we’ve supported the foundations for some of the most successful global businesses.
            </p>
       <div className="row">
  <div className="col-12 d-flex align-items-center gap-2">
    <img src={circle} alt="" />
    <span className="circle-text">Let's work together</span>
  </div>
</div>
</div>
          </div>
        </section>
  )
}

export default MainBannerWork
