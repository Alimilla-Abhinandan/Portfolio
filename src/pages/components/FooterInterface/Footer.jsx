import React, { useContext } from 'react';
import './Footer.css';
import { ServiceContext } from '../../../ServiceContext';

const Footer = () => {
  const { isDarkMode } = useContext(ServiceContext);
  return (
    <footer className={`footer_section ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="footer_line"></div>
      <p className="footer_text">Made with ❤️ by Abhinandan</p>
    </footer>
  );
};

export default Footer;
