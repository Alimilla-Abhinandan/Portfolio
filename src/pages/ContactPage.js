import React, { useContext, useRef, useState } from 'react';
import Spinner from './components/Loaders/Spinner';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import emailjs from 'emailjs-com';
import { ServiceContext } from '../ServiceContext';
import './ContactPage.css';
import { FaWhatsapp, FaTelegramPlane, FaEnvelope, FaLinkedin } from 'react-icons/fa';

const ContactPage = (props) => {
  const { uri, isDarkMode, utilData } = useContext(ServiceContext);
  const url = `${uri}/${process.env.REACT_APP_CONTACT}`;
  const [pvalue, setPvalue] = useState(0);
  const [userMsg, setUserMsg] = useState({
    from_name: '',
    from_email: '',
    message: '',
  });

  const form = useRef();

  const toastOptions = {
    position: 'top-right',
    autoClose: 5000,
    pauseOnHover: true,
    theme: isDarkMode ? 'dark' : 'light',
  };
  const handleInputs = (event) => {
    setUserMsg({ ...userMsg, [event.target.name]: event.target.value });
  };
  const handleValidation = () => {
    const { from_name, from_email, message } = userMsg;
    if (message.length < 5) {
      toast.error('Message is too short', toastOptions);
      return false;
    } else if (from_name === '') {
      toast.error('Name is required', toastOptions);
      return false;
    } else if (from_email === '') {
      toast.error('Email is required', toastOptions);
      return false;
    }
    return true;
  };

  const operator = async (e) => {
    e.preventDefault();
    if (!handleValidation()) return;
    setPvalue(1);

    try {
      // Local server save (if configured)
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userMsg),
      });

      // EmailJS sending
      // EmailJS sending
      await emailjs.sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        form.current,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      );

      setPvalue(0);
      toast.success("Message sent successfully!", toastOptions);
      setUserMsg({ from_name: '', from_email: '', message: '' });
    } catch (error) {
      console.error('Error:', error);
      setPvalue(0);
      toast.error('Failed to send message', toastOptions);
    }
  };

  return (
    <section className={`contact_page_section ${isDarkMode ? 'dark' : 'light'}`} id="contact_page">
      <div className="contact_header">
        <h2>Get in <span>Touch</span></h2>
        <p>I'm always open to discussing new projects, creative ideas, or opportunities.</p>
      </div>

      <div className="contact_container">
        <div className="form_wrapper">
          <div className="contact_form_left">
            <ToastContainer />
            <form ref={form} className="user_message_form" onSubmit={operator}>
              <div className="input_group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="from_name"
                  placeholder="Enter your name"
                  value={userMsg.from_name}
                  onChange={handleInputs}
                  required
                />
              </div>
              <div className="input_group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="from_email"
                  placeholder="Enter your email"
                  value={userMsg.from_email}
                  onChange={handleInputs}
                  required
                />
              </div>
              <div className="input_group">
                <label>Your Message</label>
                <textarea
                  name="message"
                  placeholder="How can I help you?"
                  rows="5"
                  value={userMsg.message}
                  onChange={handleInputs}
                  required
                ></textarea>
              </div>
              <button type="submit" className="contact_send_btn" disabled={pvalue !== 0}>
                {pvalue ? <Spinner /> : <><FaTelegramPlane /> Send Message</>}
              </button>
            </form>
          </div>

          <div className="contact_info_right">
            <h3>Direct Contact</h3>
            <p>Feel free to reach out via any of these platforms. I usually respond within 24 hours.</p>

            <div className="contact_method_list">
              <a href="https://wa.me/919492832734" target="_blank" rel="noreferrer" className="contact_item">
                <div className="contact_icon wa"><FaWhatsapp /></div>
                <div className="contact_text">
                  <span>WhatsApp</span>
                  <p>+91 9492832734</p>
                </div>
              </a>

              <a href="https://t.me/abhialimilla" target="_blank" rel="noreferrer" className="contact_item">
                <div className="contact_icon tg"><FaTelegramPlane /></div>
                <div className="contact_text">
                  <span>Telegram</span>
                  <p>@abhialimilla</p>
                </div>
              </a>

              <a href="mailto:abhialimilla@gmail.com" className="contact_item">
                <div className="contact_icon mail"><FaEnvelope /></div>
                <div className="contact_text">
                  <span>Email</span>
                  <p>abhialimilla@gmail.com</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/alimilla-abhinandan/" target="_blank" rel="noreferrer" className="contact_item">
                <div className="contact_icon in"><FaLinkedin /></div>
                <div className="contact_text">
                  <span>LinkedIn</span>
                  <p>Alimilla Abhinandan</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
