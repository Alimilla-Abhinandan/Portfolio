import React, { useContext } from 'react';
import { ServiceContext } from '../ServiceContext';
import './AchievementsPage.css';
import { FaTrophy, FaMedal, FaAward, FaCrown } from 'react-icons/fa';

const AchievementsPage = () => {
    const { isDarkMode } = useContext(ServiceContext);

    const achievements = [
        {
            role: "Finalist",
            competition: "Code For Good by JPMorganChase",
            description: "Selected as a finalist to build technology solutions for non-profit organizations in a 24-hour hackathon.",
            icon: <FaAward />,
            color: "#9c27b0"
        },
        {
            role: "Finalist",
            competition: "Build for Bharat",
            description: "Advanced to the final stage of the national-level hackathon focused on building scalable Bharat-centric solutions.",
            icon: <FaAward />,
            color: "#4caf50"
        },
        {
            role: "Semi-Finalist",
            competition: "Code for Bharat – Season 2",
            description: "Recognized among the top teams for developing innovative digital solutions for societal impact.",
            icon: <FaTrophy />,
            color: "#ff9800"
        },
        {
            role: "Semi-Finalist",
            competition: "TVS Epic Credit Challenge 7.0",
            description: "Competed in the semi-finals of a prestigious national business challenge by TVS Credit.",
            icon: <FaMedal />,
            color: "#f44336"
        },
        {
            role: "Top 15 (Online Round)",
            competition: "CodeRush Coding Hackathon",
            description: "Ranked within the top 15 performers in a high-intensity competitive coding challenge.",
            icon: <FaCrown />,
            color: "#2196f3"
        }
    ];

    return (
        <section className={`achievements_page ${isDarkMode ? 'dark' : 'light'}`} id="achievements">
            <div className="achievements_header">
                <h2>Major <span>Achievements</span></h2>
                <p>Milestones and recognitions from national hackathons.</p>
            </div>

            <div className="achievements_container">
                {achievements.map((item, index) => (
                    <div
                        className="achievement_card"
                        key={index}
                        data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
                        data-aos-duration="1000"
                    >
                        <div className="achievement_icon_box" style={{ backgroundColor: `${item.color}20`, color: item.color }}>
                            {item.icon}
                        </div>
                        <div className="achievement_content">
                            <div className="achievement_badge" style={{ backgroundColor: item.color }}>
                                {item.role}
                            </div>
                            <h3>{item.competition}</h3>
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AchievementsPage;
