import React, { use } from 'react'
import MainLayout from '../MainLayout/MainLayout';
import ContactForm from '../sections/ContactForm';
import NewsLetter from '../sections/NewsLetter';
import ahmadImg from '../assets/images/ahmadImg.webp';
import adeelImg from '../assets/images/adeelImg.webp';
import asfaImg from '../assets/images/asfaImg.webp'
import MeetExpert from '../components/ExpertInsights/MeetExpert';
import blueprint from '../assets/images/blueprint.webp';
import designCon from '../assets/images/designCon.webp';
import roi from '../assets/images/roi.webp';
import iso from '../assets/images/iso.webp';
import aws from '../assets/images/aws.webp';
import clutch from '../assets/images/topCluth.webp';
import openEdx from '../assets/images/open_edx.webp';
import zyte from '../assets/images/zyte.webp';
import ExpertHero from '../components/ExpertInsights/ExpertHero';
import { useRef } from 'react';

const expertCardData = [
  {
    id: 1,
    name: 'Adeel Aslam',
    exp: "Experience  : 16 Years",
    desc: "Enterprise Applications Developer using Java EE 6, using JPA, JSF 2.0 and enclosing Oracle Java EE technologies. Java Enterprise Developer, Oracle Certified Associate Database 10g. Mobile Application Development in Android, Gerrit, Jenkins, JUnit, Selenium, Puppet, GlassFish, Tomcat, Maven, KVM, MongoDB, JNI and IBM FileNet. Brainbench Java Enterprise and EJB 3.0 Job Roles Certified. Machine Learning and AI Enthusiast since 2018 and currently a part of ML Division.",
    mainImg: adeelImg
  },
  {
    id: 2,
    name: 'Ahmad Ali',
    exp: "Experience  : 13 Years",
    desc: "As an IT professional with a blend of marketing, technical, strategic, and leadership skills, I have spent my career driving operational excellence in online marketing and digital transformation. My journey covers leading high-impact teams, devising business strategies, and executing growth marketing initiatives that enhance online visibility and business growth.",
    mainImg: ahmadImg
  },
  {
    id: 3,
    name: 'Asfa Akbar',
    exp: "Experience  : 6 Years",
    desc: "As a Principal SQA Engineer with over 6 years of experience in quality assurance and software testing, I specialize in developing and implementing comprehensive testing strategies to ensure software reliability and performance. My expertise in tools like Cypress, Selenium, and Jira, combined with a strong background in computer science, enables me to collaborate effectively across teams to enhance product quality. I am committed to continuous learning and hold multiple certifications, constantly seeking opportunities to contribute to and grow with a forward-thinking tech team.",
    mainImg: asfaImg
  }
]

const blogData = [
  {
    id: 1,
    date: 'November 26, 2025',
    title: "A Blueprint for Smarter Innovation: The 4 Pillars of Modern, AI-Fueled Healthcare Innovation",
    blogImg: blueprint
  },
  {
    id: 2,
    date: 'January 7, 2026',
    title: 'Why CIOs Are Reassessing Open Source ROI in the AI EraWhy CIOs Are Reassessing Open Source ROI in the AI Era',
    blogImg: roi
  },
  {
    id: 3,
    date: 'December 2, 2025',
    title: 'Can AI Keep Low-Code Tools From Breaking Design Consistency?',
    blogImg: designCon
  }
]
const imgData = [
  {
    id: 1,
    mainImg: iso
  },
  {
    id: 2,
    mainImg: aws
  },
  {
    id: 3,
    mainImg: clutch
  },
  {
    id: 4,
    mainImg: openEdx
  },
  {
    id: 5,
    mainImg: zyte
  }
]

const cardData = [
  {id: 1 ,
    title : '19+',
    desc :'Years building custom solutions and applications'
  }
,
{id: 2 ,
    title : '550+',
    desc :'Partnerships'
  },
  {id: 3 ,
    title : '100+',
    desc :'Technologies Employed'
  },
  {id: 4,
    title : '800+',
    desc :'Specialists with decades of experience'
  }
]
const jounalistData = [
  {
id: 1,
title : 'Expert Commentary',
desc : 'Credible insights from professionals who’ve built, implemented and improved real world tech solutions.'
  },
  {
id: 2,
title:'Rapid Response Team',
desc : 'Our team is always available for fast, reliable expert quotes, so you never miss your deadlines.'
  },
  {
    id: 3,
    title: 'Thought Leadership',
    desc:'Access original ideas directly from the people shaping the future of tech, with insights that reveal the “why” behind today’s biggest trends.'
  },
  {
    id:4,
    title:'Fact-Checking & Verification',
    desc:'We’ll help you confirm technical details, clarify jargon, and keep every quote accurate, because we know the difference between almost right and exactly right.'
  }
  ,{
    id: 5,
    title:'Expert Interviews',
    desc : 'Get one-on-one access to Arbisoft’s thought leaders, engineers, designers, data scientists, and executives, for real, in-depth insights your audience can trust.'
  }

]
const ExpertInsights = () => {

  const whatWeOffer = useRef(null);
  const meetExpert = useRef(null);
  const media = useRef(null);
  const chooseArbisoft = useRef(null);
  const scrollToSection = (ref)=>{
    ref.current.scrollIntoView({behavior:'smooth'})
  }
  return (
    <MainLayout>
     <ExpertHero />
      <div className="experts-main-content" style={{ maxWidth: '1400px', margin: '0 auto' }}>
         
        <div className="experts-content d-flex gap-4">
          <div className="left-content" style={{ maxWidth: '1000px' }}>
            
            <section ref={whatWeOffer}>
            <h1 className="h1">What We Offer Journalists</h1>
            <p className="desc">
              Our experts with decades of experience have led enterprise-level projects, fixed the bugs, and stayed up late making it all work. They will have you covered with firsthand insights that you won’t find online.
            </p>
             <div className="" style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:'48px', marginTop:'24px'}}>
            {
              jounalistData.map((item) => (
               
                <div key={item.id} className="journalist-card d-flex flex-column gap-2 mb-3" style={{ padding: '24px 32px', border: '1px solid #E0E0E0', borderRadius: '8px' }}>
                  <h3 className="name-text">{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))
            }

            </div>
            </section>
          <section ref= {meetExpert}>
            <h1>Meet Arbisoft's expert </h1>
            <p className="desc-expert">
              Our experts regularly share their insights through articles, talks, and thought leadership. They bring technical depth, ethical clarity, and a grounded view of what technology should (and shouldn’t) do.
            </p>

            {
              expertCardData.map((item) => (
                <MeetExpert
                  key={item.id}
                  mainImg={item.mainImg}
                  name={item.name}
                  desc={item.desc}
                  experience={item.exp}
                />
              ))
            }
            </section>
            <section ref={media} className="expert-bg-banner position-relative d-flex justify-content-center align-items-center mt-4">
              <div className="content ">
                <h1 className="name-text">Arbisoft in the Media </h1>
                <p className="desc-expert">Over the years our work in the industry has been featured in different media outlets like TechCrunch, The Express Tribune, and the Dallas Regional Chamber. With our recent expansion into the MENA region, announced via EIN Presswire, we’re proud to drive technology-led innovation wherever we operate.</p>
              </div>
            </section>
            <section className="choose-arbisoft mt-5" ref={chooseArbisoft}>
              <h1>Why Choose <span>Arbisoft?</span></h1>

              <div className="d-flex gap-5 mt-4">
                {imgData.map((item) => (
                  <img key={item.id} src={item.mainImg} alt="gallery" width="100px" />
                ))}
              </div>
            </section>
            <  div className="num-card">
              <div className="d-flex gap-4 mt-4">                {
                  cardData.map((item) => (
                    <div key={item.id} className="num-card-container d-flex flex-column gap-2 " style={{width:'230px', padding:'24px 32px'}}>
                      <h1 className="num-card-title">{item.title}</h1>
                      <p className="num-card-desc">{item.desc}</p>
                    </div>
                  ))
                }
                
              </div>
              

            </div>
          </div>

          <div className="right-content" style={{ width: '300px' }}>
                <div className="content-container">
                  <h2>Table of Contents </h2>
                  <ul className="content-list">
                    <li onClick={()=>{scrollToSection(whatWeOffer)}}>What We Offer Journalists</li>
                    <li onClick={()=>{scrollToSection(meetExpert)}}>Meet Arbisoft's expert</li>
                    <li onClick={()=>scrollToSection(media)}>Arbisoft in the Media</li>
                    <li onClick={()=>{scrollToSection(chooseArbisoft)}}> Why Choose Arbisoft?</li>
                  </ul>
                </div>
          </div>
        </div>
      </div>
      <ContactForm />
      <NewsLetter />
    </MainLayout>
  )
}

export default ExpertInsights
