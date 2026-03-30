import React from 'react'

const MeetExpert = ({mainImg,name,desc,experience}) => {
  return (
       
        <div className="meet-experts-card d-flex gap-4 mb-3 align-items-center">
           <div className="img-container " >
            <img src= {mainImg} alt=""  style={{maxWidth:'150px'}} />
           </div>
              <div className="content">
                <h2 className="name-text">{name}</h2>
                <h5>{experience}</h5>
                <p>{desc}</p>
                </div>
        </div>
   
  )
}

export default MeetExpert
