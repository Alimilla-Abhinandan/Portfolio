import React, { useContext, useState } from 'react';
import { ServiceContext } from '../../../ServiceContext';
import { HashLink } from 'react-router-hash-link';
import 'font-awesome/css/font-awesome.min.css';
import { AiOutlineHome } from 'react-icons/ai';
import { RiCodeSSlashLine } from 'react-icons/ri';
import { BiConversation } from 'react-icons/bi';
import { TfiControlForward } from 'react-icons/tfi';
import { RxDashboard } from 'react-icons/rx';
import { FaAward, FaCertificate, FaGavel } from 'react-icons/fa';
import { MdLightMode, MdNightlight } from 'react-icons/md';
import './Navbar.css';

const Navbar = () => {
  const { isDarkMode, toggleTheme, utilData } = useContext(ServiceContext);
  const [isActive, setActive] = useState(false);
  const [isbtnActive, setBtnActive] = useState(false);
  const [isBtnClick, setBtnClick] = useState(0);

  const handleClick = () => {
    setActive(!isActive);
    setBtnActive(!isbtnActive);
  };

  return (
    <>
      <div className={`nav-container ${isDarkMode ? 'dark' : 'light'}`}>
        <div className="logo">
          <HashLink to="/#home_page" className="nav__logo">
            <img src="/logo.png" alt="logo" />
          </HashLink>
        </div>
        <div
          className={`${isActive ? 'active_links  ' : 'links nav-bg'} nav-bg`}
        >
          <div className="MenuItems ">
            {[
              { name: 'Home', link: '/#home_page', icon: <AiOutlineHome /> },
              { name: 'About', link: '/#about_myself', icon: <TfiControlForward /> },
              { name: 'Education', link: '/#my-background', icon: <RxDashboard /> },
              { name: 'Skills', link: '/#my_skill', icon: <RiCodeSSlashLine /> },
              { name: 'Projects', link: '/#my-work', icon: <TfiControlForward /> },
              { name: 'Achievements', link: '/#achievements', icon: <FaAward /> },
              { name: 'Certifications', link: '/#certifications', icon: <FaCertificate /> },
              { name: 'Patents', link: '/#patents', icon: <FaGavel /> },
              { name: 'Contact', link: '/#contact_page', icon: <BiConversation /> },
            ].map((data, index) => {
              return (
                <HashLink
                  className={isBtnClick === index ? 'active_navbtn' : 'navbtn'}
                  key={index}
                  to={data.link}
                  onClick={() => {
                    setActive(false);
                    setBtnActive(false);
                    setBtnClick(index);
                  }}
                >
                  <span className="nav_icon">
                    {data.icon}
                  </span>
                  <span className="nav_text">{data.name}</span>
                </HashLink>
              );
            })}
          </div>
        </div>
        <div className="toggle_menu_icons">
          <span onClick={() => toggleTheme()} style={{ display: 'flex' }}>
            {isDarkMode ? <MdNightlight /> : <MdLightMode />}
          </span>
          <i
            className={isActive ? 'fas fa-times' : 'fas fa-bars-staggered'}
            style={{
              fontSize: '21px',
              fontWeight: '600',

              width: '27px',
            }}
            onClick={handleClick}
          ></i>
        </div>
      </div>
    </>
  );
};

export default Navbar;
