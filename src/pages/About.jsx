import MainLayout from "../MainLayout/MainLayout";


import AboutHero from "../components/AboutPage/AboutHero";
import CoreValues from "../components/AboutPage/CoreValues";
import PartnerChoice from "../components/AboutPage/PartnerChoice";
import TechnologyPartner from "../components/AboutPage/TechnologyPartner/TechnologyPartner";
import ContactForm from "../sections/ContactForm";
import NewsLetter from "../sections/NewsLetter";
const About = () => {
    return (
   
    <div className="about-section">
         <MainLayout>
      <AboutHero />
      <PartnerChoice/>
       <TechnologyPartner/>
      <CoreValues />
      <ContactForm />
      <NewsLetter  />
     </MainLayout>
    </div>

)}
export default About;