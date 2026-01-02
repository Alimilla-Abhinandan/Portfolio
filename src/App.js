import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AboutPage from './pages/AboutPage';
import Frontpage from './pages/Frontpage';
import ContactPage from './pages/ContactPage';
import ProjectPage from './pages/ProjectPage';
import AchievementsPage from './pages/AchievementsPage';
import CertificationsPage from './pages/CertificationsPage';
import PatentsPage from './pages/PatentsPage';
import NewSkillsPage from './pages/NewSkillsPage';
import Education from './pages/components/EducationInterface/Education';
import Navbar from './pages/components/Navigation/Navbar';
import Footer from './pages/components/FooterInterface/Footer';

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          exact
          path="/"
          element={
            <>
              <Frontpage />
              <AboutPage />
              <Education />
              <NewSkillsPage />
              <ProjectPage />
              <AchievementsPage />
              <CertificationsPage />
              <PatentsPage />
              <ContactPage />
            </>
          }
        />
        <Route exact path="/tech/education" element={<Education />} />
        <Route exact path="/tech/skill" element={<NewSkillsPage />} />
        <Route exact path="/contact-me" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
