import React from 'react'
import Button from '../Button';
import GlobalForm from '../GlobalForm';

const ExpertHero = () => {
  return (
    <section className="expertHero position-relative">
        <div className="main-content d-flex">
            <div className="left-content">
                <h1>
                    Arbisoft’s Media & Press Inquiry Hub
                </h1>
                <p>The best stories come from people who’ve actually done the work. That’s why we connect journalists and media creators with our team of engineers, project managers, and IT leaders who live and breathe technology. If you’re covering AI, software, or education tech, we’ll help you find the story behind the code.</p>
                <Button >Let's Talk</Button>
            </div>
            <div className="right-content">
           <GlobalForm />
            </div>
        </div>
    </section>
  )
}

export default ExpertHero
