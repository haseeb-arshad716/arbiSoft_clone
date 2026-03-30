import React, { useState } from 'react';
import Button from '../components/Button';
const NewsLetter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e)=>{
    e.preventDefault();
    console.log(email);

    setEmail("");
    
  }
  return (
    <section className="newsletter-container">
      <div className="newsletter-main">
        <div className="left-content">
          <p className="left-heading mb-0">Newsletter</p>
          <p className="left-description ">
            Join us to stay connected with the global trends and technologies
          </p>
        </div>

        <div className="right-content">
          <form onSubmit={handleSubmit}>
  <div className="input-wrapper mt-3">
    <input
      type="text"
      placeholder="Email Address"
      required
      name="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <Button type="submit">Submit</Button>
  </div>
</form>
        </div>
      </div>
    </section>
  );
};

export default NewsLetter;