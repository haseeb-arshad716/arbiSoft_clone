import React from 'react';


const MainBannerCard = ({title,num,numTitle,statsPara,statsDesc,rightimage}) => {
  return (
     <div className="main-banner-container mt-5">
    <div className="row main-content d-flex">
    <div className="left-container ">
        <p className='banner-text'>Why Market Leaders Trust Us</p>
        <p className='title'>{title}</p>
        <div className="row">
            <div className="col  stats"><p className='mb-0 num-txt'>{num}</p>
            <p className='tit-desc'>{numTitle}</p>
            </div>
            <div className="col stats"><p className='mb-0 num-txt'> {statsPara}</p>
            <p className='tit-desc'> {statsDesc}</p>
            </div>
        </div>
    </div>
    <div className="right-container">
    <img src={rightimage} alt="" className='img-fluid' style={{objectFit:'contain', maxHeight:'500px', padding:'10px 20px'}}/>
    </div>
    </div>
   </div>
  )
}

export default MainBannerCard