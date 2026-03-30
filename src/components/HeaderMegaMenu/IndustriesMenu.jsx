import React from 'react'
import mit from '../../assets/images/mit_d868bccea2.webp';
import edx from '../../assets/images/ed_X_60983e53c9.svg';
import phila from '../../assets/images/philanthropy_university_logo_62333abf95.webp';
import sarah from '../../assets/images/Sarah_Johnson_9b938df0e9.webp';
import k2 from '../../assets/images/Summit_K12_883af8645c.webp';
import { FaGraduationCap, FaPlane, FaHeartbeat, FaShoppingCart } from "react-icons/fa";
import { IoChevronDown } from "react-icons/io5";
import { MdAttachMoney, MdComputer } from "react-icons/md";

const industries = [
  {
    title: "Education",
    icon: FaGraduationCap,
    active: true
  },
  {
    title: "Travel",
    icon: FaPlane
  },
  {
    title: "Health Care",
    icon: FaHeartbeat
  },
  {
    title: "Finance",
    icon: MdAttachMoney
  },
  {
    title: "Ecommerce",
    icon: FaShoppingCart
  },
  {
    title: "Technology",
    icon: MdComputer
  }
];

const images = [mit, edx, phila];
const IndustriesMenu = () => {
  return (
    <div className="industries-container ">
      <div className="main-container">
        <div className="row d-flex ">
          <div className="col list">
            <h5 className="p-2">Industries</h5>
            <div className="industries-list">
              {industries.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className={`edu-item ${item.active ? "active" : ""}`}
                  >
                    <div className="edu-left">
                      <Icon size={20} color='#0A76DB' />
                      <span>{item.title}</span>
                    </div>

                    <IoChevronDown size={18} />
                  </div>
                );
              })}
            </div>
          </div>
          <div className="col">
            <p className="arbisoft-desc">
              Arbisoft is your one-stop shop when it comes to your eLearning needs. Our Ed-tech services are designed to improve the learning experience and simplify educational operations.
            </p>
            <div className="img-container">
              {images.map((img, index) => (
                <div className="img-box" key={index}>
                  <img src={img} alt="brand" />
                </div>
              ))}
            </div>
            <div className="discover-btn mt-4">

              <button type='button' className="main-btn"> Discover More</button>
            </div>
          </div>
          <div className="col">
            <div className="logo-container">
              <img src={k2} alt="" style={{ maxWidth: '100px', maxHeight: '80px' }} />
            </div>
            <blockquote className="mt-3">
              Working with Arbisoft has felt less like hiring a vendor and more like gaining a team of trusted colleagues. Their developers don’t just build what we ask, they think alongside us, offer smart suggestions, and care deeply about getting it right.
            </blockquote>
            <div className="footer-container d-flex align-items-center gap-2">
              <div className="img " >
                <img src={sarah} alt="" style={{ width: '50px' }} />
              </div>
              <p>Sarah Johnson  |<span className='svp'>SVP of Product, Summit K12</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IndustriesMenu
