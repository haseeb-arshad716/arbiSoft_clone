import React from 'react'
import MainLayout from '../MainLayout/MainLayout'
import ContactForm from '../sections/ContactForm'
import NewsLetter from '../sections/NewsLetter';
import bannerimg from '../assets/images/home_banner_1.png';
import circle from '../assets/images/icon-circle (1).svg';
import industryimg from '../assets/images/industriesHeroBanner.webp'
const WhoWeWorkWith = () => {
  return (
    <MainLayout>
      
        <ContactForm />
        <NewsLetter />
    </MainLayout>
  )
}

export default WhoWeWorkWith
