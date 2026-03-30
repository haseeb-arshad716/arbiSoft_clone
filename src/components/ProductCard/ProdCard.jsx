
import React from "react";
import { Link } from "react-router-dom";
const ProdCard = ({ image, title, description }) => {
  return (
    <div className="prod-container" >
      <img 
        src={image} 
        alt={title} 
        style={{ 
          width: '325px', 
          height: '180px', 
          objectFit: 'cover', 
          display: 'block',
          borderRadius: '4px'
        }} 
      />
      <p className = "mb-0 mt-2 title">{title}</p>
     <p className="desc"> {description}</p>
    <p className="text-primary fw-bold fs-6 link">Discover More</p>
    </div>
  );
};

export default ProdCard;