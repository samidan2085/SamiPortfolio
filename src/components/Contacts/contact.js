// contact.js
import React from 'react';
import './contact.css';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    alert('Message sent successfully!');
  };

  return (
    <section className="contact-section" id="contact">
      <h2>Contact Me</h2>
      
      <div className="contact-container">
        <div className="contact-info">
          <div className="info-item">
            <MdEmail className="icon" />
            <div>
              <h3>Email</h3>
              <p>samueldemilew21@gmail.com</p>
            </div>
          </div>
          
          <div className="info-item">
            <MdPhone className="icon" />
            <div>
              <h3>Phone</h3>
              <p>+251928150862</p>
            </div>
          </div>

          <div className="info-item">
            <MdLocationOn className="icon" />
            <div>
              <h3>Location</h3>
              <p>Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="text" 
              placeholder="Your Name" 
              required 
            />
          </div>
          
          <div className="form-group">
            <input 
              type="email" 
              placeholder="Your Email" 
              required 
            />
          </div>
          
          <div className="form-group">
            <textarea 
              placeholder="Your Message" 
              rows="5" 
              required 
            ></textarea>
          </div>
          
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;