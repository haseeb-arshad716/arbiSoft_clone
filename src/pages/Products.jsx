import React from 'react'
import MainLayout from '../MainLayout/MainLayout';
import NewsLetter from '../sections/NewsLetter';
import ContactForm from '../sections/ContactForm';
import ProductHero from '../components/Products/ProductHero';
import SucessCard from '../components/Products/SucessCard';
import superCal from '../assets/images/supercal_logo_f6b0d70271.svg';
import edx from '../assets/images/edx-logo.svg';
import aCode from '../assets/images/a_coder_5ad568405a.webp';
import kayak from '../assets/images/kayakLogo.webp';
import advancedUnited from '../assets/images/tenMarks.webp';
import wanderu from '../assets/images/wanderu.webp';
import travellience from '../assets/images/travelliance.webp';
import predict from '../assets/images/predict.io.webp';
import philanthropy from '../assets/images/philanthropyUni.webp';
import sastaTicket from '../assets/images/sastaTicket.svg';


const successCardData = [
  {
    id: 1,
    logo: superCal,
    desc: "The AI-powered Group Meeting Scheduler that Outperforms Industry Leading Tools"
  },
  {
    id: 2,
    logo: edx,
    desc: "How Arbisoft Grew edX User Base by 15% in 30 Days and Saved 200 Labor Hours in the Process"
  },
  {
    id: 3,
    logo: aCode,
    desc: "Read about our very own AI-coding assistant, developed for optimizing software development lifecycle."
  },
  {
    id: 4,
    logo: kayak,
    desc: "Building the world’s leading travel search engine from scratch."
  },
  {
    id: 5,
    logo: advancedUnited,
    desc: "Reducing crawl time from 168 hours to 4 hours to save millions in revenue."
  },
  {
    id: 6,
    logo: wanderu,
    desc: "Developing an award-winning app that helped the company expand into Europe & North America."
  },
  {
    id: 7,
    logo: travellience,
    desc: "With zero downtime, we have expanded six continents."
  },
  {
    id: 8,
    logo: predict,
    desc: "From a startup to an industry award winning app, to create an app that accurately predicts the parking behaviour of drivers."
  },
  {
    id: 9,
    logo: philanthropy,
    desc: "Arbisoft and Philanthropy University partnered to create a learning platform that transforms the impact of local organizations."
  },
  {
    id: 10,
    logo: sastaTicket,
    desc: "Our collaboration with Sastaticket.pk helped them achieve significant growth and successfully raise USD 1.5 M for the platform."
  },

]
const Products = () => {
  return (

    <MainLayout>
      <ProductHero />
      <div
        className="prodcuts-section"
        style={{
          display: 'grid',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '30px',
          gridTemplateColumns: 'repeat(4, 1fr)',

        }}
      >
        <div className="text-block">
          <p className="text-title" style={{ fontSize: '48px', fontWeight: '600', marginBottom: '0', lineHeight: '1.1', color: '#223554' }}>Creating value for your business</p>
          <p className="text-desc" style={{ fontSize: '16px' }}>
            We believe in the possibility of what can be. Our experts have been providing solutions over the last decade that have helped businesses like yours expand at a rapid scale.
          </p>
        </div>
        {
          successCardData.map((card) => (
            <SucessCard
              key={card.id}
              logo={card.logo}
              desc={card.desc}
            />
          ))
        } </div>
      <ContactForm />
      <NewsLetter />
    </MainLayout>

  )
}

export default Products
