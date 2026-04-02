import React from 'react'
import MainLayout from '../MainLayout/MainLayout';
import ContactForm from '../sections/ContactForm';
import NewsLetter from '../sections/NewsLetter';
import bannerImg from '../assets/images/life_at_arbisoft_banner_3fde697209.webp';
import circle from '../assets/images/icon-circle (1).svg';
import oct from '../assets/images/Main_listing_card_OCT_DEC_73e5aa8fda.png';
import sep from '../assets/images/sep.webp';
import jan from '../assets/images/jan-jul.webp';
const LifeAtArbiSoft = () => {
    return (
        <div className="">
            <MainLayout>
                <section className="life-at-arbisoft ">
                    <div className="row d-flex main-content">
                        <div className="col left-content">
                            <p className="heading-arbi ">
                                What’s New with Arbisoft?
                            </p>
                            <p className="desc-arbi mt-5">
                                Celebrating community wins, achievements and level ups!
                            </p>
                            <div className="col d-flex gap-2 align-items-center hover-container">
                                <img src={circle} alt="" />
                                <span>Read More</span>
                            </div>
                        </div>
                        <div className="col right-content">
                            <img src={bannerImg} alt="" className="img-fluid" />
                        </div>
                    </div>
                </section>
                <div className="cards text-center mt-5 mb-5" style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <div className="row d-flex gap-2">
                        <div className="col img-wrapper">
                            <img src={oct} alt="" className="img" />

                            <button className="img-btn">
                             Read More
                            </button>
                        </div>
                        <div className="col img-wrapper">
                            <img src={sep} alt="" className="img" />

                            <button className="img-btn">
                               Read More
                            </button>
                        </div>
                        <div className="col img-wrapper">
                            <img src={jan} alt="" className="img" />

                            <button className="img-btn">
                              Read More
                            </button>
                        </div>

                    </div>
                </div>

                <ContactForm />
                <NewsLetter />
            </MainLayout>

        </div>
    )
}

export default LifeAtArbiSoft
