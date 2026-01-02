import React, { useContext } from 'react';
import SocialMediaLinks from './components/SocialMediaLinks';
import SvgBackground from '../pages/components/Loaders/SvgBackground.jsx';
import TypeWriterEffect from 'react-typewriter-effect';
import { ServiceContext } from '../ServiceContext';
import { HashLink } from 'react-router-hash-link';
import './Frontpage.css';

const Frontpage = () => {
  const { utilData, isDarkMode } = useContext(ServiceContext);
  document.body.style = `background: ${isDarkMode ? '#1c2541' : '#f7d488'};`;
  return (
    <>
      <div
        className={`profile-container ${isDarkMode ? 'dark' : 'light'}`}
        id="home_page"
      >
        <div className="profile-parent">
          <div className="profile-details">
            <div className="profile-details-name">
              <p className="primary-text">
                Hello, I'M
                <span className="highlighted-text">Alimilla Abhinandan</span>
              </p>
            </div>
            <div className="profile-details-role">
              <span className="primary-text">
                <h1
                  style={{
                    display: 'flex',
                    gap: '6px',
                    color: `#fff`,
                  }}
                >
                  I am a
                  <span
                    style={{ color: `${isDarkMode ? '#5198ff' : '#d6abff'}` }}
                    className="type_effect"
                  >
                    <TypeWriterEffect
                      multiTextLoop
                      cursorColor="#f3f4f6"
                      multiText={[
                        'Business & Technology Enthusiast',
                        'Tech-Driven Business Strategist',
                        'Computer Science Undergraduate',
                        'Management Student at IIM Bangalore',
                        'Digital Transformation Explorer',
                        'Builder of Tech-Enabled Business Solutions',
                      ]}
                      multiTextDelay={1000}
                      typeSpeed={90}
                    />
                  </span>
                </h1>
                <span className="profile-role-tagline">
                  I work at the intersection of business and technology, leveraging computer
                  science and management principles to design scalable, data-driven, and
                  value-focused digital solutions that enable organizational growth and
                  digital transformation.
                </span>
              </span>
              <div className="colz">
                <SocialMediaLinks />
              </div>
            </div>

            <div className="profile-options">
              <HashLink to="/#contact_page">
                <button className="btn primary-btn">Get In Touch</button>
              </HashLink>
              <a href="./resume.pdf" download>
                <button className="btn highlighted-btn">Get Resume</button>
              </a>
            </div>
          </div>
          <div className="profile-picture">
            <img
              className="profile-picture-background polygoncls"
              src="/frontpageimage.jpeg"
              alt="profile-img"
            />
          </div>
        </div >
        <SvgBackground />
        <HashLink to="/#about_myself" className="scroll-down-icon">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <div>
            <span className="m_scroll_arrows unu"></span>
            <span className="m_scroll_arrows doi"></span>
            <span className="m_scroll_arrows trei"></span>
          </div>
        </HashLink>
      </div >
    </>
  );
};

export default Frontpage;
