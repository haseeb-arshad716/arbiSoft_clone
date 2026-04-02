import React from "react";

const SimpleBanner = ({img,title,description,borderColor,alt}) => {
  return (
    <section className= " simple-banner-container "
    style={{ borderTop: `10px solid ${borderColor}` }}>
      <div className="row d-flex ">
        <div className="left-content">
         <p className="title">{title}</p>
         <p className="description">{description}</p>
        </div>
        <div className="right-content">
          <img src={img} className="img-fluid" alt={alt} />
        </div>
      </div>
    </section>
  );
};

export default SimpleBanner;