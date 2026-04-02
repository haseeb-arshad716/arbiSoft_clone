import React, { useState } from 'react'
import MainLayout from '../MainLayout/MainLayout'
import ContactForm from '../sections/ContactForm'
import NewsLetter from '../sections/NewsLetter'
import EngagementHero from '../components/EngagementModalPage/EngagementHero'
import EngagementTabContent from '../components/EngagementModalPage/EngagementTabContent'
const tabsData = [
  {
    id: 1,
    title: 'Software Outsourcing',
    maindesc: 'Some companies may need to develop software or a mobile app but do not want to hire an in-house technical team because it can be costly to maintain. Additionally, they would also need technical expertise to run and support that team.',
   
  },
  {
    id: 2,
    title: 'Dedicated Teams',
    maindesc: 'The dedicated teams model is a go when companies need to add more people to their in-house team for an extended period for ongoing development projects but without incurring the overhead cost of employee retention.',

  },
  {
    id: 3,
    title: 'Staff Augmentation',
    maindesc: 'Staff augmentation comes into play when companies need to upskill their team with specific expertise for a short period to achieve short-term objectives. It removes the hassle and costs associated with hiring, training, and retaining employees, providing an in-house resource experience with full control at a much lower cost.'
  }
]

const EngagementModalPage = () => {
  const [activeTab, setActiveTab] = useState(1);
  const activeData = tabsData.find((t) => t.id === activeTab);
  console.log(activeData);
  
  return (
    <MainLayout>
      <EngagementHero />
      <div className="different-engagement-models text-center">
        <p className="title">
          Why Different Engagement <span> Models?</span>
        </p>
        <p className="description">
          Different engagement models exist because of the diverse IT needs in the industry. Every project is unique, and so are its needs. At Arbisoft, we offer three different engagement models so you can choose the one that fits your unique project requirements and provides the best value in terms of time, money, and results.
        </p>
        <p className="following">
          Here’s a brief overview of what each engagement model covers and who should opt for which model.
        </p>

       <div className="d-flex gap-2 mb-3 btn-container justify-content-center ">
        {tabsData.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={
              activeTab === tab.id
                ? "btn btn-primary"
                : "btn btn-outline-primary"
            }
          >
            {tab.title}
          </button>
        ))}
      </div>
      
        <EngagementTabContent  title={activeData.title}
        desc={activeData.maindesc} />

      </div>
      <ContactForm />
      <NewsLetter />
    </MainLayout>
  )
}

export default EngagementModalPage
