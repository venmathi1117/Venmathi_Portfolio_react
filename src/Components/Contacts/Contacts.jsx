import './Contacts.css';
import emailjs from 'emailjs-com';
import { useRef, useState } from 'react';

const Contacts = () => {
  const form = useRef();
  const [sent, setSent] = useState(false);

  // Replace these with your actual EmailJS IDs
  const SERVICE_ID = 'service_lk5gg3c';
  const TEMPLATE_ID = 'template_m24bm8e';
  const USER_ID = 'y1eld_UCkhj6aAYyg';

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      SERVICE_ID,
      TEMPLATE_ID,
      form.current,
      USER_ID
    ).then((result) => {
      setSent(true);
      form.current.reset();
      setTimeout(() => setSent(false), 4000);
    }, (error) => {
      alert('Failed to send message. Please try again.');
    });
  };

  return (
    <div className="contacts-section">
      <h1 className="contacts-title">Get In Touch</h1>
      <p className="contacts-subtitle">
        As a passionate student, I welcome opportunities to connect, collaborate, and grow professionally.
      </p>
      <div className="contacts-content">
        <div className="contacts-info">
          <p>
            <strong>Name:</strong> Venmathi R
          </p><br></br>
          <p>
            <strong>Email:</strong> <a href="mailto:venmathi1117@gmail.com">venmathi1117@gmail.com</a>
          </p><br></br>
          <p>
            <strong>Phone:</strong> <a href="tel:+919043372774">9043372774</a>
          </p><br></br>
          <p>
            <strong>Location:</strong> Vellore,India
          </p>
          <br></br>
          <div className="contacts-social">
            <a href="https://github.com/venmathi1117" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/venmathi-r/" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="https://www.instagram.com/moon.___.killer" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>
        <form className="contacts-form" ref={form} onSubmit={sendEmail}>
          <input type="text" name="user_name" placeholder="Your Name" required />
          <input type="email" name="user_email" placeholder="Your Email" required />
          <input type="text" name="subject" placeholder="Subject" required />
          <textarea name="message" placeholder="Your Message" rows={5} required />
          <button type="submit">Send Message</button>
          {sent && <span style={{color: "#00f0ff", marginTop: "10px"}}>Message sent successfully!</span>}
        </form>
      </div>
    </div>
  );
};

export default Contacts;