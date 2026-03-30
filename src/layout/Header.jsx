
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/images/arbisoftLogo.svg'
import { ChevronDown } from "lucide-react";
import { useState } from 'react';
import Button from '../components/Button';
import AboutMenu from '../components/HeaderMegaMenu/AboutMenu';
import ServicesMenu from '../components/HeaderMegaMenu/ServicesMenu';
import SolutionsMenu from '../components/HeaderMegaMenu/SolutionsMenu';
import IndustriesMenu from '../components/HeaderMegaMenu/IndustriesMenu';
import OurProdcuts from '../components/HeaderMegaMenu/OurProdcuts';
import EngagementModel from '../components/HeaderMegaMenu/EngagementModel';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <header className="custom-header">
      <div className="container-fluid">
        <div className="d-flex align-items-center justify-content-between  ">

          <div className="logo ps-4 ">
            <img
              src={logo}
              alt="Logo"
              className="img-fluid"
            />
          </div>

          <div className="d-flex align-items-center gap pe-4">

            <Link
              to="#"
              className="nav-item-custom"
              onMouseEnter={() => setIsOpen("about")}
            >
              About
              <span className="icon ms-1">
                <ChevronDown size={20} className='icon' />
              </span>
            </Link>


            <Link
              to="#"
              className="nav-item-custom"
              onMouseEnter={() => setIsOpen("services")}
            >
              Services
              <span className="icon ms-1">
                <ChevronDown size={20} className='icon'  />
              </span>
            </Link>
            <Link
              to="#"
              className="nav-item-custom"
              onMouseEnter={() => setIsOpen("solutions")}
            >
              Solutions
              <span className="icon ms-1">
                <ChevronDown size={20} className='icon'  />
              </span>
            </Link>
            <Link
              to="#"
              className="nav-item-custom"
              onMouseEnter={() => setIsOpen("industries")}
            >
              Industries
              <span className="icon ms-1">
                <ChevronDown size={20} className='icon'  />
              </span>
            </Link>
            <Link
              to="#"
              className="nav-item-custom"
              onMouseEnter={() => setIsOpen("products")}
            >
              Products
              <span className="icon ms-1">
                <ChevronDown size={20} className='icon'  />
              </span>
            </Link>
            <Link
              to="#"
              className="nav-item-custom"
              onMouseEnter={() => setIsOpen("models")}
            >
              Engagement Models
              <span className="icon ms-1">
                <ChevronDown size={20} className='icon'  />
              </span>
            </Link>

            <Button className="ms-3" >Contact Us</Button>

          </div>

        </div>

        {isOpen && (
          <div
            className="mega-menu"
            onMouseLeave={() => setIsOpen(null)}
          >
            {isOpen === "about" && <AboutMenu />}
            {isOpen === "services" && <ServicesMenu />}
            {isOpen === "solutions" && <SolutionsMenu />}
            {isOpen === "industries" && <IndustriesMenu />}
            {isOpen === "products" && <OurProdcuts />}
            {isOpen === "models" && <EngagementModel />}
          </div>
        )}
      </div>

    </header>


  );
};

export default Header;
