import React, { useContext, useState } from 'react';
import { ServiceContext } from '../ServiceContext';
import './CertificationsPage.css';
import { FaCertificate, FaExternalLinkAlt, FaTimes, FaGraduationCap, FaChalkboardTeacher } from 'react-icons/fa';
import { SiAmazonaws, SiMongodb, SiGithub, SiSalesforce } from 'react-icons/si';

const CertificationsPage = () => {
    const { isDarkMode } = useContext(ServiceContext);
    const [selectedCert, setSelectedCert] = useState(null);

    const certifications = [
        {
            id: 1,
            name: "AWS Certified Cloud Practitioner",
            organization: "Amazon Web Services",
            link: "/awscp.jpg",
            icon: <SiAmazonaws />
        },
        {
            id: 2,
            name: "MongoDB Associate Developer",
            organization: "MongoDB",
            link: "/mongodbasd.jpg",
            icon: <SiMongodb />
        },
        {
            id: 3,
            name: "GitHub Foundations",
            organization: "GitHub",
            link: "/github.jpg",
            icon: <SiGithub />
        },
        {
            id: 4,
            name: "Scrum Fundamentals",
            organization: "Scrumstudy",
            link: "/scrum.jpg",
            icon: <FaChalkboardTeacher />
        },
        {
            id: 5,
            name: "McKinsey Forward Program",
            organization: "McKinsey & Company",
            link: "/mck.jpg",
            icon: <FaGraduationCap />
        },
        {
            id: 6,
            name: "Salesforce AI Associate",
            organization: "Salesforce",
            link: "/salesforce.jpeg",
            icon: <SiSalesforce />
        }
    ];

    const openModal = (cert) => {
        setSelectedCert(cert);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedCert(null);
        document.body.style.overflow = 'auto';
    };

    return (
        <section className={`certifications_page ${isDarkMode ? 'dark' : 'light'}`} id="certifications">
            <div className="certs_header">
                <h2>Expert <span>Certifications</span></h2>
                <p>Validated credentials highlighting technical proficiency and strategic business insight.</p>
            </div>

            <div className="certs_grid">
                {certifications.map((cert) => (
                    <div className="cert_card_modern" key={cert.id} data-aos="zoom-in" data-aos-duration="800">
                        <div className="cert_card_top">
                            <div className="cert_icon_circle">
                                {cert.icon}
                            </div>
                        </div>

                        <div className="cert_card_body">
                            <h3>{cert.name}</h3>
                            <h4>{cert.organization}</h4>
                            <p className="platform_tag">{cert.platform}</p>
                        </div>

                        <div className="cert_card_footer_modern">
                            <button className="view_cert_fab" onClick={() => openModal(cert)} aria-label="View Certificate">
                                <FaExternalLinkAlt />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedCert && (
                <div className="cert_glass_modal" onClick={closeModal}>
                    <div className="cert_modal_inner" onClick={(e) => e.stopPropagation()}>
                        <div className="cert_modal_top">
                            <div className="modal_title_info">
                                <h3>{selectedCert.name}</h3>
                                <span>{selectedCert.organization}</span>
                            </div>
                            <button className="close_glass_btn" onClick={closeModal}>
                                <FaTimes />
                            </button>
                        </div>
                        <div className="cert_viewer_container">
                            <img src={selectedCert.link} alt={selectedCert.name} className="cert_image_view" />
                        </div>
                        <div className="modal_bottom_action">
                            <a href={selectedCert.link} download className="download_cert_btn">Download Certificate</a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default CertificationsPage;
