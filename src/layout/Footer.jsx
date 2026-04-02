import React from 'react';
import { Link } from 'react-router-dom';
import topDev from '../assets/images/software_developers.svg';
import clutch from '../assets/images/topCluth.webp';
import globeClutch from '../assets/images/bestOfClutch.webp';
import topAnd from '../assets/images/Android_f1c59441c4.svg';
import topClutch from '../assets/images/topCluth.webp';
import aws from '../assets/images/aws.webp';
import iso from '../assets/images/iso.webp';
import topSofDev from '../assets/images/software_developers.svg';
import iso2 from '../assets/images/iso.webp';
import winner from '../assets/images/2025_winner.webp';
import goodFirm from '../assets/images/goodFirms.svg';
import bestOfclutch from '../assets/images/bestOfClutch.webp';
import logo from '../assets/images/arbisoftLogo.svg';
import globe from '../assets/images/globe.webp';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import OfficeInfo from '../components/OfficeInfo';
import facebook from '../assets/images/footer-facebook.svg';
import linkedIn from '../assets/images/footer-linkedin.svg';
import insta from '../assets/images/footer-instagram.svg';
import yt from '../assets/images/footer-youtube.svg';
import X from '../assets/images/footer-x.svg';

const awards = [
  topDev,
  clutch,
  globeClutch,
  topAnd,
  topClutch,
  aws,
  iso,
  topSofDev,
  iso2,
  winner,
  goodFirm,
  bestOfclutch,
  topClutch
]
const socialIcons = [
  facebook, linkedIn, insta, yt, X
]
const ourServices = [
  { id: 1, title: "Mobile App Development", path: "/mobile-app" },
  { id: 2, title: "Custom Software Engineering", path: "/web-dev" },
  { id: 3, title: "MVP Development", path: "/design" },
  { id: 4, title: "Software Testing", path: "/marketing" },
  { id: 5, title: "UX/UI Design", path: "/cloud" },
  { id: 6, title: "DevOps Services", path: "/cloud" },
];
const ourSolutions = [
  { id: 1, title: "AI & ML Solutions", path: "/mobile-app" },
  { id: 2, title: "Data Solutions", path: "/web-dev" },
  { id: 3, title: "Odoo Solutions", path: "/design" },
  { id: 4, title: "Databricks Solutions", path: "/marketing" },
  { id: 5, title: "eCommerce Development", path: "/cloud" },
  { id: 6, title: "Agentic AI", path: "/cloud" },
]
const usefulLinks = [
  { id: 1, title: "About", path: "/about" },
  { id: 2, title: "Contact us", path: "/contact-us" },
  { id: 3, title: "Culture", path: "/life-at-arbisoft" },
  { id: 4, title: "Blog", path: "/blog" },
  { id: 5, title: "Sitemap", path: "/cloud" },
  { id: 6, title: "Open Positions", path: "/cloud" },
  { id: 7, title: "Media Inquiry", path: "/expert-insights-for-media" },
]

const Footer = () => {
  return (
    <section className='footer-section'>
      <div className="footer-container">
        <div className="footer-left-content">
          <div className="logo">
            <img src={logo} alt="" />
          </div>
          <div className="title">
            If <span className="title-span"> you </span>can imagine <br /> it, <span className="title-span">we </span>can build it
          </div>
          <div className="awards-content">
            <p>Awards and Certifications</p>

            <div className="awards-grid">
              {
                awards.map((award) => (
                  <div key={award} className="award-item" >
                    <img src={award} />
                  </div>
                ))
              }
            </div>
            <div className="contact-info">
              <p>
                <span className="me-2">
                  <FontAwesomeIcon icon={faEnvelope} />
                </span>
                contact@arbisoft.com
              </p>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <div style={{}}>
                <div className="social-bar" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  {socialIcons.map((icon, index) => (
                    <img src={icon} alt={`social-icon-${index}`} key={index} />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
        <div className="footer-right-content ">
          <div className="row d-flex">
            <div className="col-lg-4">
              <div className="footer-links">
                <p className="footer-title">Our services</p>
                <ul className="links-list">
                  {ourServices.map((link) => (
                    <li key={link.id}>
                      <Link to={link.path}>{link.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>


            </div>
            <div className="col-lg-4">
              <div className="footer-links">

                <p className="footer-title">Our Solutions</p>
                <ul className="links-list">
                  {ourSolutions.map((link) => (
                    <li key={link.id}>
                      <Link to={link.path}>{link.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
            <div className="col-lg-4 ">
              <div className="footer-links">

                <p className="footer-title">Useful Links</p>
                <ul className="links-list">
                  {usefulLinks.map((link) => (
                    <li key={link.id}>
                      <Link to={link.path}>{link.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>


          <div
            className="row mt-5 office-links mb-0" >
            <div className="footer-bg-img "></div>
            <h4 className="mb-4 " >Our Global Offices</h4>
            <div className="col-lg-6 ">
              <OfficeInfo city="New york" phone="+1 214 856 3756" address="1700 Alma Dr Suite 102, Plano TX 75075" />
            </div>

            <div className="col-lg-6">

              <OfficeInfo city="Berlin" phone="+49 157 39369191" address="Köpenicker Str. 40, Berlin, Germany 10179" />
            </div>

            <div className="col-lg-6 mt-4">
              <OfficeInfo city="Lahore" phone="
(042) 37498533" address="25 Canal Rd, Westwood Colony Lahore, Punjab 54000" />
            </div>

            <div className="col-lg-6 mt-4">
              <OfficeInfo city="Islamabad" phone="032132435" address="Chambers Fazl-ul-Haq Road, Blue Area Islamabad 44010" />
            </div>

            <div className="col-12 mt-4">
              <OfficeInfo city="KSA" phone="+966-53-5924730" address="3141, Anas bin Malik, 8292 Riyadh, KSA" />
            </div>

          </div>
          <div />
          <div />

        </div>


      </div>

      <div className="footer-container" style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 10px ', borderTop: '1px solid gray' }}>
        <div className="left-content">
          Privacy Policy | Security Policy | Cookie Policy
        </div>
        <div className="right-content">
          2025 Arbisoft. All rights Reserved.
        </div>
      </div>
    </section>
  )
}

export default Footer