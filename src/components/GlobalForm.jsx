import React, { useState } from "react";
import Button from "./Button";

const GlobalForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mediaOutLet: "",
    query: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setFormData({
      name: "",
      email: "",
      mediaOutLet: "",
        query: "",
        
    });
  };

  const validation = () =>{
    if(formData.name === "" || formData.email === "" || formData.mediaOutLet === "" || formData.query === ""){
      return false;
    }
    return true;
  }
  return (
    <div className="banner-form">
      <h2 className="text-center mb-5">Share your Media Query</h2>

      <form onSubmit={handleSubmit}>
        <div className="row">

          <div className="col-12 mb-3">
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-100"
              placeholder="Your name"
            />
          </div>

          <div className="col-12">
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-100"
              placeholder="Your email"
            />
          </div>

          <div className="col-12 mb-3">
            <label>We recommended using your work email</label>
          </div>

          <div className="col-12 mb-3">
            <input
              type="text"
              name="mediaOutLet"
              required
              value={formData.mediaOutLet}
              onChange={handleChange}
              className="w-100"
              placeholder="Media outlet"
            />
          </div>

          <div className="col-12 mb-3">
            <textarea
              name="query"
              required
              value={formData.query}
              onChange={handleChange}
              className="w-100"
              placeholder="Your query"
              rows="4"
            />
          </div>

          <div className="col-12 mb-3">
            <Button onClick = {validation} className="w-100" type="submit">
              Submit
            </Button>
          </div>

        </div>
      </form>
    </div>
  );
};

export default GlobalForm;