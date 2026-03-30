import React from 'react';
import TechnologyCard from './TechnologyCard';
import techpart from '../../../assets/images/technologyPartner.webp';
import eHuman from '../../../assets/images/eHumanAbout.webp';
import reify from '../../../assets/images/reifyHealthAbout.webp';
import wigo from '../../../assets/images/wigoAbout.webp';
import insparq from '../../../assets/images/insparqAbout.webp';
import qube from '../../../assets/images/qubeAbout.webp';
import standFord from '../../../assets/images/stanford.webp';

const data = [
  {
    id: 1,
    desc: "I wanted to tell you how much I appreciate the work you and your team have been doing of all the overseas teams I've worked with, yours is the most communicative, most responsive and most talented.",
    logo: eHuman,
    name: 'Matt Hasel',
    role: "Program Manager, eHuman"
  },
  {
    id: 2,
    desc: 'I have worked with the team at Arbisoft for nearly three years. Having brought them into my current organization, I have seen them take on every aspect of development with strong reviews from my development team. They have always been responsive to our needs and quickly address issues or concerns that I have brought up to them. It has been a pleasure working with Yasser and his team!',
    logo: reify,
    name: 'Miki Goyal',
    role:'Vice President Of Engineering, Reify Health'
  },
  {
    id: 3,
    desc: "We were referred to Arbisoft by KAYAK Cofounder & CTO Paul English. While working with Arbisoft on our mobile application, our expectations have been exceeded time and time again...",
    logo: wigo,
    name: 'Ben Kaplan',
    role: "Founder & CEO"
  },
  {
    id: 4,
    desc: "The development team at Arbisoft is very skilled and proactive. They communicate well, raise concerns when they think a development approach wont work and go out of their way to ensure client needs are met.",
    logo: insparq,
    name:'Veronika Sonsev',
    role:'Co-Founder'
  },
  {
    id: 5,
    desc:'Arbisoft is one of the most professional development partners we have ever worked with. They have proven time and again that they will not only do what we ask them to do, they will work hard to understand our ultimate goals and recommend innovative approaches to achieve those goals...',
    logo: qube,
    name:"Andrew Kimball",
    role: "CEO Qube Learning"
  },
  {
    id: 6,
    desc:"Our affiliation with Yasser Bashir began 6 or 7 years ago. We, at the Stanford/NASA Biocomputation Center at Stanford University, were one of his first clients...",
    logo: standFord,
    name:"Dr. Paul Brown",
    role:'Consulting Associate Professor, Stanford University School of Medicine'
  }
];

const TechnologyPartner = () => {
  return (
    <section className="technology-partner">
      <div className="tech-content">
        <div className="row">
          <div className="col tech-content-container">
            <p className="title-tech">
              A technology partnership that goes beyond code
            </p>
            <p className="desc-tech">
              We believe in building enduring relationships with our clients and partners. Find out what they have to say about us.
            </p>
          </div>
          <div className="col">
            <img src={techpart} alt="tech" className="img-fluid" style={{width:'320px'}} />
          </div>
        </div>

        {/* Masonry Cards */}
        <div className="technology-section">
          {data.map((card) => (
            <TechnologyCard
              key={card.id}
              desc={card.desc}
              logo={card.logo}
              name={card.name}
              role={card.role}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechnologyPartner;