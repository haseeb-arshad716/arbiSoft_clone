import React from 'react';
import { useState } from 'react';
import img from '../assets/images/contact.webp';
import Button from '../components/Button';
import arrowSvg from '../assets/images/icon-arrow-right.svg';
import { Check } from 'lucide-react';
const ContactForm = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [textArea, setTextArea] = useState("");
    const [selectValue, setSelectValue] = useState("");
    const [phone, setPhone] = useState("");
    const [budget, setBudget] = useState("");
    const [success, setSuccess] = useState(false)
    const [isChecked, setIsChecked] = useState(false);
    const [error,setError] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email || !phone || !textArea || !name) {
            alert("kindly filled all inputs");
            setSuccess(false);
            return
        }
         if (!budget) {
        setError("please enter amount of budget");
        return;
    }

        setSuccess(true)
        setTimeout(() => {
            setSuccess("")
        }, 2000)
        console.log("submited successfully");

        console.log(email);
        console.log("name:", name);
        console.log("about project:", textArea);
        console.log("phone:", phone);
        console.log("checkbox:", isChecked);
        console.log("budget:", budget);

        setEmail("");
        setName("");
        setBudget("");
        setIsChecked(false);
        setSelectValue("");
        setTextArea("");
        setPhone("");

    };

    return (
        <div className="contact-form">
            <div className="left-content">
                <div className="img-main">
                    <img src={img} alt="" className="img-fluid img" />
                </div>
            </div>

            <div className="right-content bg-light">
                <p className="heading">Have Questions? Let's <span> Talk.</span></p>
                <p className="description">We have got the answers to your questions.</p>
                <form action="submit" onSubmit={handleSubmit}>
                    <div className="row d-flex">
                        <div className="col-lg-6">
                            <input type="text" placeholder="Your name*" id='name' className="w-100" required
                                name='name' value={name}
                                onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div className="col-lg-6">
                            <input type="email" placeholder="Your Email*" id='email' className="w-100" required
                                name='email'
                                value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-12">
                            <select name="service" id="service" className="w-100 service" value={selectValue}
                                onChange={(e) => setSelectValue(e.target.value)}>
                                <option value="" className="select">Select the Service you need*</option>

                                <optgroup label="Development and QA">
                                    <option value="UX, Product and Design">UX, Product and Design</option>
                                    <option value="Backend Development Services">Backend Development</option>
                                    <option value="Frontend Development Services">Frontend Development Services</option>
                                    <option value="Custom Software Development">Custom Software Development</option>
                                    <option value="QA and Software Testing">QA and Software Testing</option>
                                    <option value="Backend Development Services">Backend Development</option>
                                </optgroup>

                                <optgroup label="Engagement Models">
                                    <option value="Team Augmentation">Team Augmentation</option>
                                    <option value="Dedicated Teams">Dedicated Teams</option>
                                    <option value="Project Outsourcing">Project Outsourcing</option>
                                </optgroup>

                                <optgroup label="It operations">
                                    <option value="DevOps Solutions">DevOps Solutions</option>
                                    <option value="Infrastructure Design">Infrastructure Design</option>
                                    <option value="Cyber Security">Cyber Security</option>
                                    <option value="Technical Support">Technical Support</option>
                                </optgroup>

                                <optgroup label="Mobility and Apps">
                                    <option value="Android App Development">Android App Development</option>
                                    <option value="iOS App Development">iOS App Development</option>
                                    <option value="Web App Development">Web App Development</option>
                                    <option value="Mobile App Development">Mobile App Development</option>
                                </optgroup>
                            </select>
                        </div>
                    </div>

                    <div className="row d-flex align-items-center">
                        <div className="col-lg-2">
                            <p className="code">
                                Pk +92
                                <span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M1.5 5.5l6 6 6-6" />
                                    </svg>
                                </span>
                            </p>
                        </div>

                        <div className="col-lg-10">
                            <input type="text" className="w-100" placeholder="(XXX) xxxxxxxx*" name='phone'
                                required
                                id='phone' value={phone} onChange={(e) => setPhone(e.target.value)} />
                        </div>
                    </div>

                    <div className="row">
                        <div className="col ">
                            <textarea placeholder="Please describe your project. *"
                                id="project" className="w-100" name='project' value={textArea}
                                onChange={(e) => setTextArea(e.target.value)}></textarea>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col">
                            <select name="budget" id="budget" className="w-100 budget"
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}>
                                <option value="" disabled selected hidden>
                                    What is your Budget? *
                                </option>
                                <option value="lt50000">Less than USD 50000</option>
                                <option value="50000-100000">USD 50000 - USD 100000</option>
                                <option value="100000-200000">USD 100000 - USD 200000</option>
                                <option value="200000-500000">USD 200000 - USD 500000</option>
                                <option value="gt500000">Above USD 500000</option>
                            </select>
                        </div>
                        {error && <p style={{color:'red'}}>Please enter any amount of budget</p>}
                    </div>

                    <div className="row ">
                        <div className="col d-flex align-items-center gap-2">
                            <input type="checkbox" className="checkbox" name='nda' id='nda'
                                value={isChecked}
                                onChange={(e) => setIsChecked(e.target.checked)} />
                            <span className="request">Request NDA</span>
                        </div>
                    </div>
                    {success && (
                        <div className="success-message">
                            <p>Thanks for contacting us</p>
                        </div>
                    )}                    <div className="row ">
                        <div className="col d-flex ">
                            <Button >Submit
                                <img src={arrowSvg} alt="" className="arrow-svg ms-2" />
                            </Button>
                        </div>
                    </div>
                </form>
            </div>

        </div>
    );
};

export default ContactForm;