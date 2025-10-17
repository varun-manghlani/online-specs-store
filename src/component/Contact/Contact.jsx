import React, { useRef } from 'react';
import './Contact.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_wcrbwom', 'template_n2l3vmr', form.current, {
        publicKey: 'fOaE2YTk6yKM2HY9I',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          form.current.reset(); // Clear the form after successful submission
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  return (
    <section id="Contact">
      <h1>Contact us</h1>
      <div className="contact-map">
        <iframe
          title="Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.195190328601!2d-122.08424938468152!3d37.42247627982509!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb6c8f98d5d07%3A0x2d95a7fc3c5b8d54!2sGoogleplex!5e0!3m2!1sen!2sus!4v1656471316222!5m2!1sen!2sus"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
      <div className="contact-details-and-form">
        <div className="contact-info">
          <h2>Contact Us</h2>
          <p>Email: avtaropt@gmail.com</p>
          <p>Phone: 079871 70637</p>
          <p>Address: opp. Uttam Talkies,nandini road bhilai (CG, Bhilai, Chhattisgarh, Bhilai Nagar, India, Chhattisgarh</p>
          <div className="social-icons icon1">
            <a href="https://www.facebook.com/avtaroptical" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a href="https://www.instagram.com/avtar_optical/"    target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </div>
        </div>
        <div className="enquiry-form">
          <form ref={form} onSubmit={sendEmail}>
            <label>Name</label>
            <input type="text" name="user_name" />
            <label>Email</label>
            <input type="email" name="user_email" />
            <label>Number</label>
            <input type="tel" name="user_number" />
            <label>Message</label>
            <textarea name="message" />
            <input type="submit" value="Send"  className='button'/>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

