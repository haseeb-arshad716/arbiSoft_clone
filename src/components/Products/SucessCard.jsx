import React from 'react'
import Button from '../Button'

const SucessCard = ({ logo , desc}) => {
    return (
        <div className="success-card-container">
           <div 
  className="success-card"
  style={{
    maxWidth: '350px',
    border:'1px solid grey',
    padding: '66px 41px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',   
    justifyContent: 'flex-start',
    height:'100%'
  }}
>
                <div className="logo">
                    <img src={logo} alt="" className="img-fluid" style={{maxWidth:'150px'}} />
                </div>
                <p className="success-desc mt-3 " style={{fontSize:'14px', marginTop:'30px'}}>
                    {desc}
                </p>
                
                    
                    <div className="bottom-part" style={{ marginTop: 'auto' }}>
                         <Button
                    >View Case Study</Button> 
                    </div>     
            </div>
            
        </div>
    )
}

export default SucessCard
