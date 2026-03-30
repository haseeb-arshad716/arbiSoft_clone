import React from 'react';
import coreValues from '../../assets/images/core-values-img.webp';

const CoreValues = () => {
  return (
   <section className ="core-values-bg">
    <div className="core-values-container">
        <h2 className="text-center">Values that drive us</h2>
        <div className="img-container">
        <img src={coreValues} alt="" className="img-fluid" />
    </div>
    </div>
    
   </section>
  )
}

export default CoreValues
