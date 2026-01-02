import React, { useContext } from 'react';
import './NewSkillsPage.css';
import { ServiceContext } from '../ServiceContext';

const NewSkillsPage = () => {
  const { isDarkMode } = useContext(ServiceContext);

  const skillsData = [
    {
      category: "Programming Languages",
      icon: "🖥️",
      skills: ["C 💻", "Java ☕", "JavaScript 📜"]
    },
    {
      category: "Frameworks & Platforms",
      icon: "⚙️",
      skills: ["MERN Stack (MongoDB, Express.js, React, Node.js) 🌐", "RESTful Web Application Development 🔌"]
    },
    {
      category: "Databases",
      icon: "🗄️",
      skills: ["SQL 🔍", "MySQL 🐬", "PostgreSQL 🐘", "MongoDB 🍃"]
    },
    {
      category: "Data Structures & Algorithms",
      icon: "📊",
      skills: ["Proficient in Data Structures & Algorithms (DSA) 🧠"]
    },
    {
      category: "Version Control & DevOps",
      icon: "📂",
      skills: ["Git 🌿", "GitHub 🐙", "Docker 🐳"]
    },
    {
      category: "Developer Tools",
      icon: "🛠️",
      skills: ["Visual Studio Code 🟦", "Eclipse 🌙", "MySQL Workbench 🛠️"]
    },
    {
      category: "Business & Strategy",
      icon: "💼",
      skills: [
        "Business Strategy & Strategic Thinking 🎯",
        "Data-Driven Decision Making 📉",
        "Entrepreneurial Hypothesis Testing 🧪",
        "Financial Statement Analysis 💰",
        "Sustainability & Responsible Business Practices 🌍"
      ]
    },
    {
      category: "Management & Operations",
      icon: "📈",
      skills: [
        "Agile & Scrum Methodologies 🏃",
        "Team & Stakeholder Management 🤝",
        "Design Thinking 💡",
        "Strategic Vision & Planning 🔭",
        "Persuasive Business Communication 📣"
      ]
    },
    {
      category: "Digital Marketing & Analytics",
      icon: "📣",
      skills: [
        "Digital & Social Media Marketing 📱",
        "Campaign Performance Analysis 📊",
        "Spreadsheet-Based Business Analysis 📑"
      ]
    }
  ];

  return (
    <section id="my_skill" className={`${isDarkMode ? 'dark' : 'light'}`}>
      <div className="skills_header">
        <h2>
          My Skills <span>&</span> Abilities
        </h2>
        <p>A comprehensive overview of my technical expertise, business strategy, and management capabilities.</p>
      </div>

      <div className="skills_container_main">
        {skillsData.map((category, index) => (
          <div className="skill_category_card" key={index} data-aos="fade-up" data-aos-duration="1000">
            <div className="category_header">
              <span className="category_icon">{category.icon}</span>
              <h3>{category.category}</h3>
            </div>
            <div className="skills_list">
              {category.skills.map((skill, idx) => (
                <div className="skill_item" key={idx}>
                  <div className="skill_dot"></div>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewSkillsPage;
