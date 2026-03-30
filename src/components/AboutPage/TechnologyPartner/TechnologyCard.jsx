import React from 'react'
import quoute from '../../../assets/images/quotes.svg';

const TechnologyCard = ({ desc,name,role,logo }) => {
  return (
    <div className="technology-card">
      <div className="card-content">

        <div className="card-top">
          <img src={quoute} alt="quote" className="quote-icon" />
          <p className="desc">"{desc}"</p>
        </div>

        <div className="card-footer">
          <img src={logo} alt="user" className="footer-img" />

          <div className="footer-text">
            <span className="name">{name}</span>
            <span className="role">{role}</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default TechnologyCard;