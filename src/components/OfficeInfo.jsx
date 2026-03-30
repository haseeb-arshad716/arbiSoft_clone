
import React from 'react';
import { Phone, MapPin } from 'lucide-react';

const OfficeInfo = ({ city, phone, address }) => {
  return (
    <div className="office-card">
      <p className="city-name">{city}</p>
      
      <div className="info-item">
        <div className="icon">
          <Phone size={18} />
        </div>
        <span>{phone}</span>
      </div>

      <div className="info-item">
        <div className="icon">
          <MapPin size={18} />
        </div>
        <span>{address}</span>
      </div>
    </div>
  );
};

export default OfficeInfo;