import React from 'react'
import MainLayout from '../MainLayout/MainLayout';
import NewsLetter from '../sections/NewsLetter';
import excellence from '../assets/images/yearsOfExcellence.svg';
import projCom from '../assets/images/projComp.svg';
import specialist from '../assets/images/specialist.svg';
import satisfaction from '../assets/images/satisfactionRate.svg';
import clutch from '../assets/images/clutch_2_0d8cf340f1.webp';
import topClutch from '../assets/images/topCluth.webp';
import topSofDev from '../assets/images/Android_f1c59441c4.svg';
import iso from '../assets/images/iso.webp';
import aws from '../assets/images/aws.svg';
import Button from '../components/Button';
const data = [
  {
    id: 1,
    title: '18 years of Excellence',
    logo: excellence,
    desc: 'Proven expertise, unmatched results'
  },
  {
    id: 2,
    title: '550+ Projects Completed',
    logo: projCom,
    desc: 'Delivering project success no matter what'
  },
  {
    id: 3,
    title: 'Over 800 specialists',
    logo: specialist,
    desc: 'The experts behind your next breakthrough'
  },
  {
    id: 4,
    title: '95% Client Satisfaction',
    logo: satisfaction,
    desc: 'Always going beyond what’s expected'
  },
]
const imgData = [
  {
    id: 1,
    img: clutch
  },
  {
    id: 2,
    img: topClutch
  },
  {
    id: 3,
    img: topSofDev
  },
  {
    id: 4,
    img: iso
  },
  {
    id: 5,
    img: aws
  },

]
const ContactUs = () => {
  return (
    <MainLayout>

      <section className="hero-contact ">
        <div className="main-content-contact " style={{ maxWidth: '900px' }}>
          <p className="main-title-contact">Let's Talk Business</p>
          <p className="desc-contact">Whether you’re looking to build something new and exciting or need our help with an ongoing project, we’ve got you covered.</p>
        </div>
        <div className="contact-container mb-5" style={{ maxWidth: '1368px', margin: '0 auto' }}>
          <div className="left-container mt-2 w-100">

            <form action="">
              <div className="row mt-3 mb-3">
                <div className="col">
                  <input type="text" placeholder='Full Name ' className="w-100 form-control" />
                </div>
                <div className="col">
                  <input type="text" placeholder='Email' className="w-100 form-control" />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col">
                  <select name="" id="" className="form-control">
                    <optgroup>
                      <option value="">Select the service you need? </option>
                      <option value="">Front End Development</option>
                      <option value="">Back End Development</option>
                    </optgroup>
                  </select>

                </div>
                <div className="col d-flex align-items-center">
                  <input type="checkbox" /> <span className="ms-2"> Request NDA</span>
                </div>
              </div>
              <div className="row mb-3">
                {/* Phone */}
                <div className="col-lg-6">
                  <div className="input-group">
                    <span className="input-group-text">+92</span>
                    <input type="text" className="form-control" placeholder="Phone Number" />
                  </div>
                </div>

                {/* Budget */}
                <div className="col-lg-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="What is your budget?"
                  />
                </div>
              </div>
              <div className="row mb-3">
                <div className="col">
                  <textarea name="" id="" className="form-control" rows={10} placeholder=' Describe your project'>
                  </textarea>
                </div>
              </div>
              <div className="row ">
                <div className="col d-flex justify-content-end">
                  <Button >Submit</Button>
                </div>
              </div>
            </form>
          </div>


          <div className="right-container  p-2">
            <h2 className="main-heading">You're in good company</h2>

            <div className="row mt-5">
              {data.map((item) => (
                <div className="col-lg-6 mb-4" key={item.id}>
                  <div className="d-flex align-items-center">
                    <img src={item.logo} alt={item.title} width="40" />
                    <span className="heading-score ms-2">{item.title}</span>
                  </div>

                  <p className="desc-para">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="row d-flex  ">
              <div className="col-lg-6">
                <p className="heading-score">Call us</p>
                <p>+1 214 856 3756</p>
              </div>
              <div className="col-lg-6">
                <p className="heading-score">Email</p>
                <p>contact@arbisoft.com</p>
              </div>

            </div>
            <div className="row">
              <div className="d-flex flex-wrap gap-2">
                {imgData.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-3 d-flex align-items-center justify-content-center"
                    style={{ borderRadius: "12px", border: '1px solid #d2d2d2' }}
                  >
                    <img src={item.img} alt="" width="70" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <NewsLetter />
    </MainLayout>
  )
}

export default ContactUs
