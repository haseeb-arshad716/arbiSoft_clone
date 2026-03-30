import React from 'react'
import MainLayout from '../MainLayout/MainLayout';
import ContactForm from '../sections/ContactForm';
import NewsLetter from '../sections/NewsLetter';

import agileIMg from '../assets/images/agile_as_a_leader.webp';
import topCustomeImg from '../assets/images/topCustomeSoftware.webp';
import whyCustom from '../assets/images/whyCustomSoftware.webp';
import review from '../assets/images/howToReviewACustome.webp';
import midMarket from '../assets/images/SoftwareDevelopmentPartners.webp';
import onOffShore from '../assets/images/onShoreVsOffShore.webp';
import healthCare from '../assets/images/Top_Custom_Software_Development_Companies_for_Healthcare_US_Arbisoft_954a4fe5ff.webp';
import openAi from '../assets/images/openAI.webp';
import automation from '../assets/images/automation.webp';
import dedicated from '../assets/images/DedicatedTeam.webp';
import monitioring from '../assets/images/Monitoring.webp';
import ipImg from '../assets/images/ipIndemnity.webp';
import BlogCard from '../components/BlogPage/BlogCard';
import BlogHero from '../components/BlogPage/BlogHero';

const blogData = [
    {id: 1 ,
        date: 'March 19, 2026',
        title : "Agile as a Leadership Mindset: Integrating Lean UX and Design Thinking for Sustainable Product Success",
        desc : 'Agile is a leadership mindset, not just a process. Learn how combining Agile, Lean UX, and Design Thinking helps teams test ideas early, reduce risk, and build products that truly meet user needs.',
        blogImg : agileIMg
    },
       {id: 2 ,
        date: 'March 18, 2026',
        title : "Top Custom Software Development Companies for Travel & Hospitality (US)",
        desc : 'Top travel and hospitality software development companies in the US. Learn how to evaluate vendors, integrations, and risks before selecting the right partner.',
        blogImg : topCustomeImg 
    },
       {id: 3 ,
        date: 'March 12, 2026',
        title : "Why Custom Software Projects Fail: Top Causes + How to Prevent Them",
        desc : 'Custom software project failure usually starts before sprint one. Discover how to spot weak discovery, scope drift, and governance gaps early.',
        blogImg : whyCustom
    },
       {id: 4 ,
        date: 'March 9, 2026',
        title : "How to Review a Custom Software Vendor’s Case Studies: Signal vs Noise",
        desc : 'Learn how to evaluate custom software vendor case studies for relevance, scope, and proof so you can shortlist vendors with more confidence.',
        blogImg : review
    },
       {id: 5 ,
        date: 'March 6, 2026',
        title : "Top Custom Software Development Partners for Mid-Market US Companies (2026)",
        desc : 'Compare custom software development partners for mid-market US companies using fit criteria, and vendor red flags.',
        blogImg : midMarket
    },
       {id: 6 ,
        date: 'March 4, 2026',
        title : "Onshore vs Nearshore vs Offshore Software Development (US Buyers)",
        desc : 'Onshore vs nearshore vs offshore development explained through cost, risk, and speed so US buyers pick the right model. Learn which governance artifacts and security proof to demand.',
        blogImg : onOffShore
    },
       {id: 7 ,
        date: 'March 3, 2026',
        title : "Top Custom Software Development Companies for Healthcare in 2026 (US)",
        desc : 'Compare top custom software development companies for healthcare in 2026 US. Learn HIPAA, BAA, secure SDLC signals and who to verify first now.',
        blogImg : healthCare
    },
       {id: 8 ,
        date: 'February 25, 2026',
        title : "OpenAI’s Frontier Alliances: Enterprise AI Partnerships and its Impact",
        desc : 'OpenAI expands its enterprise footprint through Frontier Alliances, teaming with top consulting firms to embed AI agents into large-scale digital transformation programs.',
        blogImg : openAi
    },
       {id: 9 ,
        date: 'February 24, 2026',
        title : "Building Test Automation That Actually Works: Lessons from Real Teams",
        desc : 'Learn how real engineering teams build sustainable test automation. Discover practical strategies, ownership models, and testing best practices to reduce regression time and improve software quality.',
        blogImg : automation
    },
       {id: 10 ,
        date: 'February 23, 2026',
        title : "Dedicated Team vs Staff Aug vs Fixed Scope for Custom Software Development (US): How to Choose",
        desc : 'Choose the right software development engagement model. Compare dedicated teams, staff augmentation, and fixed scope with a clear trade-off lens. Learn how.',
        blogImg : dedicated
    },
      {id: 11 ,
        date: 'February 23, 2026',
        title : "Dedicated Team vs Staff Aug vs Fixed Scope for Custom Software Development (US): How to Choose",
        desc : 'Choose the right software development engagement model. Compare dedicated teams, staff augmentation, and fixed scope with a clear trade-off lens. Learn how.',
        blogImg : monitioring
    },
      {id: 12 ,
        date: 'February 23, 2026',
        title : "Monitoring and Observability in Cloud Environments: Tools, Techniques, and Real-World Impact",
        desc : 'Learn the difference between monitoring and observability in cloud environments, key tools, techniques, dashboards, and real-world outage examples.',
        blogImg : ipImg
    },
  

]
const Blog = () => {
  return (
    <MainLayout>
        <BlogHero />
       <div className="blogs-card-container  gap-2" >
        {
            blogData.map((card)=>(
                <BlogCard  
                key={card.id}
                date = {card.date}
                title={card.title} 
                desc={card.desc}
                mainImg={card.blogImg}
                />
            ))
        }
       </div>
        <ContactForm/>
        <NewsLetter />
    </MainLayout>
  )
}

export default Blog
