import React, { useState } from 'react';
import img from '../assets/images/contact.webp';
import Button from '../components/Button';
import arrowSvg from '../assets/images/icon-arrow-right.svg';


const ContactForm = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        textArea: "",
        selectValue: "",
        budget: "",
        isChecked: false,
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    // ✅ handle change (universal)
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });

        setErrors({
            ...errors,
            [name]: "",
        });
    };

    // ✅ validation
    const validate = () => {
        let newErrors = {};

        if (!formData.name) newErrors.name = "Name is required";
        if (!formData.email) newErrors.email = "Email is required";
        if (!formData.phone) newErrors.phone = "Phone is required";
        if (!formData.textArea) newErrors.textArea = "Project details required";
        if (!formData.budget) newErrors.budget = "Budget is required";

        return newErrors;
    };

    // ✅ submit
    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setSuccess(false);
            return;
        }

        console.log("Form Submitted:", formData);

        setSuccess(true);

        setTimeout(() => {
            setSuccess(false);
        }, 2000)
        setFormData({
            name: "",
            email: "",
            phone: "",
            textArea: "",
            selectValue: "",
            budget: "",
            isChecked: false,
        });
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

                <form onSubmit={handleSubmit}>

                    <div className="row d-flex">
                        <div className="col-lg-6">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your name*"
                                className="w-100"
                                value={formData.name}
                                onChange={handleChange}
                            />
                            {errors.name && <p className="error text-danger">{errors.name}</p>}
                        </div>

                        <div className="col-lg-6">
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email*"
                                className="w-100"
                                value={formData.email}
                                onChange={handleChange}
                            />
                            {errors.email && <p className="error text-danger">{errors.email}</p>}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-12">
                            <select
                                name="selectValue"
                                className="w-100 service"
                                value={formData.selectValue}
                                onChange={handleChange}
                            >
                                <option value="">Select the Service you need*</option>
                                <optgroup label="Development and QA"> <option value="UX, Product and Design">UX, Product and Design</option> <option value="Backend Development Services">Backend Development</option> <option value="Frontend Development Services">Frontend Development Services</option> <option value="Custom Software Development">Custom Software Development</option> <option value="QA and Software Testing">QA and Software Testing</option> <option value="Backend Development Services">Backend Development</option> </optgroup> <optgroup label="Engagement Models"> <option value="Team Augmentation">Team Augmentation</option> <option value="Dedicated Teams">Dedicated Teams</option> <option value="Project Outsourcing">Project Outsourcing</option> </optgroup> <optgroup label="It operations"> <option value="DevOps Solutions">DevOps Solutions</option> <option value="Infrastructure Design">Infrastructure Design</option> <option value="Cyber Security">Cyber Security</option> <option value="Technical Support">Technical Support</option> </optgroup> <optgroup label="Mobility and Apps"> <option value="Android App Development">Android App Development</option> <option value="iOS App Development">iOS App Development</option> <option value="Web App Development">Web App Development</option> <option value="Mobile App Development">Mobile App Development</option> </optgroup>

                            </select>
                        </div>
                        {errors.selectValue && <p className="text-danger">Value is required</p>}
                    </div>

                    <div className="row d-flex align-items-center">
                        <div className="col-lg-2">
                            <p className="code">Pk +92</p>
                        </div>

                        <div className="col-lg-10">
                            <input
                                type="text"
                                name="phone"
                                placeholder="(XXX) xxxxxxxx*"
                                className="w-100"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        {errors.phone && <p className="error text-danger">{errors.phone}</p>}
                    </div>

                    <div className="row">
                        <div className="col">
                            <textarea
                                name="textArea"
                                placeholder="Please describe your project *"
                                className="w-100"
                                value={formData.textArea}
                                onChange={handleChange}
                            />
                            {errors.textArea && <p className="error text-danger">{errors.textArea}</p>}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col">
                            <select
                                name="budget"
                                className="w-100 budget"
                                value={formData.budget}
                                onChange={handleChange}
                            >
                                <option value="">What is your Budget? *</option>
                                <option value="lt50000">Less than USD 50000</option> <option value="50000-100000">USD 50000 - USD 100000</option> <option value="100000-200000">USD 100000 - USD 200000</option> <option value="200000-500000">USD 200000 - USD 500000</option> <option value="gt500000">Above USD 500000</option>
                            </select>
                            {errors.budget && <p className="error text-danger">{errors.budget}</p>}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col d-flex align-items-center gap-2">
                            <input
                                type="checkbox"
                                name="isChecked"
                                checked={formData.isChecked}
                                onChange={handleChange}
                            />
                            <span className="request">Request NDA</span>
                        </div>
                    </div>

                    {success && (
                        <div className="success-message">
                            <p>Thanks for contacting us</p>
                        </div>
                    )}

                    <div className="row">
                        <div className="col d-flex">
                            <Button>
                                Submit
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