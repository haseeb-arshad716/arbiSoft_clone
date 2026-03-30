import React from 'react'
import MainLayout from '../MainLayout/MainLayout'
import OurProductsHero from '../components/OurProductsPage/OurProductsHero'
import ContactForm from '../sections/ContactForm'
import NewsLetter from '../sections/NewsLetter'
import OurProductCards from '../components/OurProductsPage/OurProductCards';
import edly from '../assets/images/edlyLogo.webp';
import fixalert from '../assets/images/fixAlert.svg';
import fatafat from '../assets/images/fatafat.webp';
import listenTool from '../assets/images/listentool.webp';
import schoolgram from '../assets/images/schoolGram.webp';
import sentimeter from '../assets/images/Sentimeter.webp';
import workStream from '../assets/images/workstream.webp';

const cardsData = [
    {
        id:1,
        logo: edly,
        desc: "A learning and training management system that responds to your needs and delivers accordingly while simultaneously connecting you to your audience.",
        btnText : "Explore Edly"
    },
    {
        id:2,
        logo:fixalert , 
        desc : "An intuitive solution for facility, workforce, and task management. Fixalert streamlines team synchronization and complaint handling, enhancing productivity with QR-code scanning, micro-surveys, and real-time notifications.",
        btnText : "Export Fixalert.io"
    },
    {
        id: 3, logo : fatafat , 
        desc: "A hyper-local delivery service. Using our Interactive WhatsApp Bot, customers can order anything, in seconds, from their local shops and get it delivered in 15 minutes.",
        btnText : "Explore Fatafat"
    },
    {
        id: 4 , logo : workStream , 
        desc: "A complete management tool that allows you to easily integrate business functions, streamline processes, and remove the hassle from enterprise resource planning.",
        btnText : "Explore Workstream"
    },
    {
        id: 5 , logo : listenTool , 
        desc: "A 360° feedback delivery, communication, and analysis platform that revolutionizes the traditional organization feedback approach.",
        btnText : "Explore Listentool"
    },
    {
        id: 6 , logo : schoolgram , 
        desc: "An applicant tracking system and recruiting software that gives you more power over hiring decisions that matter. Hirestream automates the tasks that slow you down and refines your process through single-click bulk applicant management.",
        btnText : "Explore HireStream"
    },
    {
        id: 7 , logo : sentimeter , 
        desc: "An interactive learning solution with easy-to-use tools to engage classrooms that adopt and author next-generation learning.",
        btnText : "Explore Sentimeter"
    }
]
const OurProducts = () => {

  return (
    <section className="our-products-section">
       <MainLayout>
       <OurProductsHero />
      <div className="our-products-container " style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', alignItems:'stretch', gap:'10px', marginBottom:'100px'}}>
      {cardsData.map(card => (
        <OurProductCards
          key={card.id}
          logo={card.logo}
          desc={card.desc}
          btnText={card.btnText}
        />
      ))}
    </div>
       <ContactForm />
       <NewsLetter />
       </MainLayout>
    </section>
  )
}

export default OurProducts
