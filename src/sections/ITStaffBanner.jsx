import React from 'react'
import SimpleBanner from '../components/SimpleBanner';
import staff1 from '../assets/images/01_staff.gif';
import staff2 from '../assets/images/02_staff.gif';
import softwareOutsrc from '../assets/images/02_Software_Outsourcing.gif'
const ITStaffBanner = () => {
    return (
        <>
        <div className="text-container text-center mt-5">
            <p>How Can We Work With You</p>
        </div>
         
            <SimpleBanner title="IT Staff Augmentation"
                description="Fill skills gaps fast by bringing in qualified professionals whenever you need them."
                img={staff1}
                borderColor="#26D092" />
            <SimpleBanner title="Dedicated Teams"
                description="You get a fully committed team that integrates into your organization and culture."
                img={staff2} 
                borderColor="#0A76DB"  />
            <SimpleBanner title="Software Development Outsourcing"
                description="We build your software from start to finish, letting you focus on your core business."
                img={softwareOutsrc} 
                borderColor="#FFC727"/>
        </>
    )
}

export default ITStaffBanner
