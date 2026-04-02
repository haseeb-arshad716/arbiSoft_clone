import React from 'react'
import kayak from '../../assets/images/kayakLogo.webp';
import edx from '../../assets/images/edx-logo.svg';
import careem from '../../assets/images/careem_ffc8ee0def.webp';
import worldBank from '../../assets/images/world_Bank.webp';
import indeed from '../../assets/images/indeed_b6fb7a9731.webp';
import { Users, Globe, Award } from "lucide-react";
import review1 from '../../assets/images/review1.webp';
import review2 from '../../assets/images/review2.webp';
import review3 from '../../assets/images/review3.webp';
import linkedIn from '../../assets/images/linkendIn.png';
import fbIcon from '../../assets/images/facebookIcon.png';
import yt from '../../assets/images/youtube.png';
import insta from '../../assets/images/insta.png';
import xIcon from '../../assets/images/xIcon.png';
import gitIcon from '../../assets/images/gitIcon.png';

import { Link } from 'react-router-dom';

const images = [
  kayak,
  edx, careem, worldBank, indeed
]
const stats = [{
  icon: <Users size={24} color='#0A76DB' />,
  number: "800+",
  label: "Tech Experts"
},
{
  icon: <Globe size={24} color='#0A76DB' />,
  number: "550+",
  label: "Partnerships"
},
{
  icon: <Award size={24} color='#0A76DB' />,
  number: "50+",
  label: "Tech Stacks"
},

{
  icon: <Users size={24} color='#0A76DB' />,
  number: "100+",
  label: "Tech Employeed"
},

{
  icon: <Users size={24} color='#0A76DB' />,
  number: "4",
  label: "Global offices"
},

{
  icon: <Users size={24} color='#0A76DB' />,
  number: "4.9",
  label: "Clutch Rating"
}
];

const socialIcons = [
  { icon: linkedIn },
  { icon: fbIcon },
  { icon: yt },
  { icon: insta },
  { icon: xIcon },
  { icon: gitIcon }
];

const AboutMenu = () => {

  return (
    <div className="mega-menu-container ">

      <div className="mega-left px-3 py-2">
        <p className="left-para">
          Trusted by Market Leaders in Education, Travel, Finance and E-commerce since 2007
        </p>
        <div className="logo-list">
          {images.map((img, index) => (
            <div className="logo-box" key={index}>
              <img src={img} alt="client-logo" />
            </div>
          ))}
        </div>

        <div className="stats-list">
          {stats.map((item, index) => (
            <div className="stat-item" key={index}>
              <div className="stat-icon">{item.icon}</div>

              <div className="stat-text">
                <p className="number">{item.number}</p>
                <p className="mb-0">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mega-right">

        <div className="container">

          <div className="row mb-3">
            <div className="col-lg-3">
              <h5>Company</h5>
              <ul>
                <li ><Link to="/about" className="link-items"> About Us</Link></li>
                <li><Link to="/products" className="link-items">Our Products</Link></li>
                <li><Link to="/case-studies" className="link-items">Success Stories</Link></li>
                <li><Link to='/blog' className="link-items">Blog</Link></li>
                <li><Link to="/industries" className="link-items">Who we work with</Link></li>
                <li><Link to="/testinomials" className="link-items">Testimonials</Link></li>
                <li><Link to="/engagement-model" className="link-items" Engagement Models>Engagement Models</Link></li>
                <li><Link to='/expert-insights-for-media' className="link-items">Expert Insights for Media</Link></li>
              </ul>
            </div>
            <div className="col-lg-3">
              <h5>Inside Arbisoft</h5>
              <ul>
                <li><Link to="/life-at-arbisoft" className="link-items">Life at ArbiSoft</Link></li>
              </ul>
              <div className="row mt-5">
                <div className="col">
                  <h5>Career</h5>
                  <ul>
                    <li>Fresh Grads</li>
                    <li>Open Positions</li>

                  </ul>
                </div>
              </div>
            </div>
            <div className="col ">
              <h5>Trending Blogs</h5>
              <div className="row">
                <div className="col d-flex align-items-center gap-1 mb-2">
                  <img src={review1} alt="" style={{ width: '80px', height: '60px', objectFit: 'cover' }} />
                  <Link to="" className="" style={{ textDecoration: 'underline', fontSize: '14px' }}>
                    How to Review a Custom Software Vendor’s Case Studies: Signal vs Noise
                  </Link>
                </div>
                <div className="col d-flex align-items-center gap-1 mb-2">
                  <img src={review2} alt="" style={{ width: '80px', height: '60px', objectFit: 'cover' }} />
                  <Link to="" style={{ textDecoration: 'underline', fontSize: '14px' }}>
                    How to Review a Custom Software Vendor’s Case Studies: Signal vs Noise
                  </Link>
                </div>
                <div className="col d-flex align-items-center gap-1 mb-2">
                  <img src={review3} alt="" style={{ width: '80px', height: '60px', objectFit: 'cover' }} />
                  <Link to="" style={{ textDecoration: 'underline', fontSize: '14px' }}>
                    How to Review a Custom Software Vendor’s Case Studies: Signal vs Noise
                  </Link>
                </div>
              </div>
              <div className="row mt-3">
                <div className="col">
                  <h5>Find Us on : </h5>
                  <div className="social-icons">
                    {socialIcons.map((item, index) => (
                      <img key={index} src={item.icon} alt="social-icon" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default AboutMenu