import React from 'react';

const ClientCard = ({ logo, description, avatar, name, designation }) => {
  return (
    <div className="client-card">
    
      <div className="card-logo">
        <img src={logo} alt="Company Logo" />
      </div>

      <p className="card-description">{description}</p>

      <div className="card-footer">
        <img src={avatar} alt={name} className="avatar" />
        <div className="user-info">
          <h4 className="name">{name}</h4>
          <p className="designation">{designation}</p>
        </div>
      </div>
    </div>
  );
};

export default ClientCard;