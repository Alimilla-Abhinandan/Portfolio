import React, { useContext } from 'react';
import { ServiceContext } from '../ServiceContext';
import './AboutPage.css';

const AboutPage = () => {
  const { utilData, isDarkMode } = useContext(ServiceContext);
  console.log(utilData);
  return (
    <section
      className={`about_me ${isDarkMode ? 'dark' : 'light'}`}
      id="about_myself"
    >
      <div className="container_01">
        <div className="my_img">
          <img
            id="img"
            src="/aboutmeimage.jpeg"
            alt="profile_image"
          />
        </div>
        <div className="my_info">
          <h2>
            About <span>Me</span>
          </h2>
          <p>
            I am a Business & Technology enthusiast pursuing Computer Science at KL
            University and Management studies at IIM Bangalore. I focus on building
            scalable, tech-enabled solutions by integrating technical expertise with
            business strategy, with a strong interest in digital transformation and
            data-driven decision-making.
          </p>

          <div className="personal_info">
            {utilData?.HomeStyle?.personal_info_data?.map((data, index) => {
              return (
                <>
                  <div className="abc" key={index}>
                    {data.section_one.map((e, index) => {
                      return (
                        <h4 key={index}>
                          <span>{e.data_type} :</span> {e.data_value}
                        </h4>
                      );
                    })}
                  </div>
                  <div className="xyz">
                    {data.section_two.map((e, index) => {
                      return (
                        <h4>
                          <span>{e.data_type} :</span> {e.data_value}
                        </h4>
                      );
                    })}
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
