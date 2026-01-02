import React, { useContext } from 'react';
import { ServiceContext } from '../../../ServiceContext';
import './Education.css';

const Education = () => {
  const { isDarkMode } = useContext(ServiceContext);

  const educationData = [
    {
      college_name: "KL University",
      college_degree_name: "Bachelor of Technology - BTech, Computer Science",
      education_spam: "Jul 2023 - Jul 2027",
      college_logo: "/klu.jpg",
      description: "Focusing on advanced algorithms, software engineering, and tech-driven solutions.",
    },
    {
      college_name: "Indian Institute of Management Bangalore",
      college_degree_name: "Bachelor of Business Administration - BBA, Digital Business and Entrepreneurship",
      education_spam: "Sep 2024 - Sep 2027",
      college_logo: "/iimb.png",
      description: "Bridging the gap between technical expertise and business strategy through management principles.",
    }
  ];

  return (
    <>
      <div className={`educ_container ${isDarkMode ? 'dark' : 'light'}`} id="my-background">
        <div className="section_header">
          <h2>Education <span> & </span> Background</h2>
          <p>My academic journey and formal qualifications from prestigious institutions.</p>
        </div>
        <div className="educ_div_section">
          {educationData.map((data, index) => {
            return (
              <div className="educ_card" key={index} data-aos="fade-up" data-aos-duration="1000">
                <div className="educ_card_inner">
                  <div className="educ_logo_container">
                    <img
                      src={data.college_logo}
                      alt="college logo"
                    />
                  </div>
                  <div className="educ_details">
                    <div className="educ_header_info">
                      <h3>{data.college_name}</h3>
                      <h4>{data.college_degree_name}</h4>
                      <span className="time_period">{data.education_spam}</span>
                    </div>
                    <p className="educ_desc">{data.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Education;
