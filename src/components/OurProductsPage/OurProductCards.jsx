import React from 'react'

const OurProductCards = ({ logo, desc, btnText, svgIcon}) => {
  return (
    <div>
      <div className="product-card mt-5">
      <img src={logo} alt={btnText} className="card-image" />
      <p className="card-desc">{desc}</p>
      <div className="bottom " style={{marginTop:'auto'}} >
      <button className="card-btn">
        {svgIcon && svgIcon}
        {btnText}
      </button>
      </div>
    </div>

    </div>
  )
}

export default OurProductCards
