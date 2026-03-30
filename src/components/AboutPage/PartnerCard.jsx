import React from 'react'

const PartnerCard = ({ logo, desc, title }) => {
    return (
        <div className="partner-card">
            <div className="top-section">
                <img
                    src={logo} className = "img-fluid" style={{width:'60px', height:'60px'}}
                />
                <div className="partner-text">

                    <p className="partner-title-main">{title}</p>
                </div>
            </div>
            <div className="partner-desc">
                <p >
                    {desc}
                </p>
            </div>
        </div>
    )
}

export default PartnerCard
