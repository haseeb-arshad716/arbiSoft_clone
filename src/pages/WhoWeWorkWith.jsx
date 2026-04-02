import React from 'react'
import MainLayout from '../MainLayout/MainLayout'
import ContactForm from '../sections/ContactForm'
import NewsLetter from '../sections/NewsLetter';
import MainBannerWork from '../components/WhoWeWorkWith/MainBannerWork';
import technologyImg from '../assets/images/techNology.webp';
import educationImg from '../assets/images/educationIndustry.webp';
import TravelImg from '../assets/images/travel.webp';
import healthcareImg from '../assets/images/healthCare.webp';
import financeImg from '../assets/images/Finance.webp';
import ecommerceImg from '../assets/images/Ecommerce.webp';
const bannerData = [

  {

    id: 1,

    title: 'technology',

    description: 'Industry leaders in technology and software have turned to Arbisoft for over a decade. We’ve supported the foundations for some of the most successful global businesses, including Kayak, a leading travel search engine, and OYO, a global hospitality company.',

    image: technologyImg

  },

  {

    id: 2,

    title: 'education',

    description: 'True to our values, we have helped create positive change in the world by partnering with leading educational institutions to empower millions.True to our values, we have helped create positive change in the world by partnering with leading educational institutions to empower millions.',

    image: educationImg

  },

  {

    id: 3,

    title: 'Travel',

    description: 'With a portfolio of award-winning travel apps, Arbisoft is the partner of choice for businesses looking to make it big in the travel and hospitality industry.',

    image: TravelImg

  },

  {

    id: 4,

    title: 'Healthcare',

    description: 'Arbisoft helps put health IT startups on the map and larger enterprises transition from traditional to modern digital solutions in the healthcare industry.',

    image: healthcareImg

  },

  {

    id: 5,

    title: 'Finance',

    description: 'From lending data and software engineering support to digitizing key processes for its clients, Arbisoft continues to make a difference in the financial services industry.',

    image: financeImg

  }

  ,

  {

    id: 6,

    title: 'E-commerce',

    description: 'Arbisoft creates custom e-commerce platforms for its clients that help them carve out a competitive advantage in a rapidly evolving industry.',

    image: ecommerceImg

  }

]
const WhoWeWorkWith = () => {
  return (
    <MainLayout>
      <MainBannerWork />
      {bannerData.map((item) => (
        <div
          key={item.id}
          className="hero-section mb-5"
          style={{ maxWidth: '1360px', margin: '0 auto', marginTop: '100px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <div className="content-side">
            <div className="main-content" style={{ maxWidth: '519px' }}>
              <h1 style={{ textTransform: 'capitalize', color: '#223554' }}>{item.title}</h1>
              <p>{item.description}</p>
              <button className="btn w-100 bg-primary text-white">Explore our work</button>
            </div>
          </div>

          <div className="image-side">
            <img
              src={item.image}
              alt={item.title}
              style={{ maxWidth: '100%', height: 'auto' }}
            />
          </div>
        </div>
      ))}
      <ContactForm />
      <NewsLetter />
    </MainLayout>
  )
}

export default WhoWeWorkWith