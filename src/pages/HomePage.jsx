import React from 'react'
import MainLayout from '../MainLayout/MainLayout';
import Hero from '../sections/Hero';
import Banner from '../sections/Banner';
import Testinomials from '../sections/Testinomials';
import ITStaffBanner from '../sections/ITStaffBanner';
import NewsLetter from '../sections/NewsLetter';
import Client from '../sections/Client';
import ContactForm from '../sections/ContactForm';
import MainBanner from '../sections/MainBanner';
import OurOfferings from '../sections/OurOfferings';
const HomePage = () => {
  return (
    <div>
      <MainLayout >
        <Hero />
        <MainBanner />
        <Banner />
        <Client />
        <Testinomials />
        <OurOfferings />
        <ITStaffBanner />
        <ContactForm />
        <NewsLetter />
      </MainLayout>
    </div>
  )
}

export default HomePage
