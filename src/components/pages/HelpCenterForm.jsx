import React, { useState } from 'react';
import './Pages.css';
import faq_image from '../images/faq_image.png';
import { VscChromeClose } from 'react-icons/vsc';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';

function HelpCenterForm(props) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 

    emailjs.sendForm('service_tig3mvj', 'template_tkibd28', e.target, 'SCiv8SU2v04hkxz86')
    .then((result) => {
        console.log("message send succesfully");
    }, (error) => {
        console.log(error);
    });
  
    // Validate form inputs
    const validationErrors = {};
    let formIsValid = true;
  
    if (!firstName.trim()) {
      validationErrors.firstName = true;
      formIsValid = false;
    }
  
    if (!lastName.trim()) {
      validationErrors.lastName = true;
      formIsValid = false;
    }
  
    if (!email.trim()) {
      validationErrors.email = true;
      formIsValid = false;
    } else if (!validateEmail(email)) {
      validationErrors.email = true;
      validationErrors.invalidEmail = true;
      formIsValid = false;
    }
  
    if (!phoneNumber.trim()) {
      validationErrors.phoneNumber = true;
      formIsValid = false;
    }
  
    if (!message.trim()) {
      validationErrors.message = true;
      formIsValid = false;
    }
  
    if (formIsValid) {
      // Handle successful form submission
      setFormSubmitted(true);
      setErrors({});
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhoneNumber('');
      setMessage('');
     
    } else {
      // Display validation errors
      setErrors(validationErrors);
      e.preventDefault();
     
    }
  };

 

  return (
    <div className="help-center-form-container">
      <div className="close-icon-container">
        <VscChromeClose onClick={props.onClick} />
      </div>
      <div className='image-container'>
        <img src={faq_image} alt="FAQ" />
      </div>
      <form className="help-center-form" onSubmit={handleSubmit}>
        <div className='help-center-box'>
        <div className='form-headings'>
      <h1>HELP CENTER</h1>
      <p>
        Email: <Link to='mailto:info@benellc.com' className='link'>info@benellc.com</Link>.
        <span>Benellc.com</span>
      </p>
    </div>
          <div className="form-row">
            <div className="form-column">
              <input
                type="text"
                id="firstName"
                className={`custom-input ${errors.firstName ? 'error' : ''}`}
                placeholder='First Name'
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="form-column">
              <input
                type="text"
                id="lastName"
                className={`custom-input ${errors.lastName ? 'error' : ''}`}
                placeholder='Last Name'
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-column">
            <input
  id="email"
  className={`custom-input ${errors.email ? 'error' : ''}`}
  placeholder='Email'
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  formNoValidate
/>
            </div>
            <div className="form-column">
              <input
                type="tel"
                id="phoneNumber"
                className={`custom-input ${errors.phoneNumber ? 'error' : ''}`}
                placeholder='Phone Number'
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <textarea
              id="message"
              rows="5"
              className={`custom-textarea ${errors.message ? 'error' : ''}`}
              placeholder='Message'
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>
          <span className='response'>
            {formSubmitted && Object.keys(errors).length === 0 && (
              <span className="success-message">Thank you for submitting your query!</span>
            )}
            {errors.invalidEmail && (
              <span className="error-message">*Incorrect format for submission</span>
            )}
            {!errors.invalidEmail && Object.keys(errors).length > 0 && (
              <span className="error-message">*Please fill in all fields</span>
            )}
          </span>



        </div>
        <button
  type="submit"
  className="custom-button"
  // onClick={formSubmitted ? props.onClick : null}
  
>
  Submit
</button>
      </form>
    </div>
  );
}

export default HelpCenterForm;
