import React, { useContext, useState } from 'react';
import { ServiceContext } from '../ServiceContext';
import './PatentsPage.css';
import { FaFileSignature, FaGavel, FaLightbulb, FaRegBookmark, FaTimes, FaReadme, FaWallet } from 'react-icons/fa';
import { MdFingerprint } from 'react-icons/md';

const PatentsPage = () => {
    const { isDarkMode } = useContext(ServiceContext);
    const [selectedPatent, setSelectedPatent] = useState(null);

    const patents = [
        {
            title: "Biometric-based Voting System with Multi-layer Authentication",
            organization: "Intellectual Property India",
            status: "Published",
            appNo: "IN202541073801",
            published: "Aug 2025 (Journal No. 34/2025)",
            description: "The invention is a multi-layer biometric voting system that prevents voter impersonation and enhances electoral security. It verifies identity through five layers: Aadhaar-based fingerprint, facial recognition, OTP via registered mobile, voter ID cross-check, and geo-fencing at the polling location. All attempts are logged in a tamper-proof backend, unlocking the voting interface only after successful verification. A centralized dashboard enables real-time monitoring, and the system complies with privacy safeguards, offering modular verification without mandating Aadhaar. This ensures transparency, prevents proxy voting, and strengthens India’s electoral process.",
            icon: <FaLightbulb />,
            domainIcon: <MdFingerprint />
        },
        {
            title: "DigiChit: A Digitalized Chit Fund Management System Using eKYC and Automated Mandate Processing",
            organization: "Intellectual Property India",
            status: "Published",
            appNo: "IN202541098116",
            published: "Nov 2025 (Journal No. 46/2025)",
            description: "The invention introduces a secure and automated digital chit fund management system designed to improve transparency, accuracy, and trust in group savings operations. It integrates eKYC verification, automated mandate generation, secure payment workflows, and real-time fraud detection to ensure error-free contributions, auctions, and payouts. A modular architecture allows components like eKYC, mandate engine, fraud monitoring, and digital ledger to function independently while maintaining compliance with financial and regulatory requirements. Automated mandate processing calculates dues, executes contribution and payout instructions, and logs all actions with timestamps for auditability. A dedicated fraud detection module analyzes user behavior and activity patterns to identify anomalies in real time, while an immutable digital ledger ensures tamper-proof records, supporting transparency, dispute resolution, and regulatory checks.",
            icon: <FaFileSignature />,
            domainIcon: <FaWallet />
        }
    ];

    const openModal = (patent) => {
        setSelectedPatent(patent);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedPatent(null);
        document.body.style.overflow = 'auto';
    };

    return (
        <section className={`patents_page ${isDarkMode ? 'dark' : 'light'}`} id="patents">
            <div className="patents_header">
                <h2>Patents & <span>Publications</span></h2>
                <p>Innovative inventions and research published in official government journals.</p>
            </div>

            <div className="patents_container" data-aos="fade-up" data-aos-duration="1200">
                {patents.map((patent, index) => (
                    <div className="patent_card" key={index}>
                        <div className="patent_main_content">
                            <div className="patent_top_meta">
                                <div className="patent_type">
                                    <FaGavel /> Patent
                                </div>
                                <div className="patent_status">
                                    {patent.status}
                                </div>
                            </div>

                            <div className="patent_title_area">
                                <div className="patent_domain_icon">
                                    {patent.domainIcon}
                                </div>
                                <div className="patent_title_details">
                                    <h3 className="patent_title">{patent.title}</h3>
                                    <h4 className="patent_org">{patent.organization}</h4>
                                </div>
                            </div>

                            <div className="patent_info_grid">
                                <div className="patent_info_item">
                                    <span className="info_label">Application No</span>
                                    <span className="info_value">{patent.appNo}</span>
                                </div>
                                <div className="patent_info_item">
                                    <span className="info_label">Published</span>
                                    <span className="info_value">{patent.published}</span>
                                </div>
                            </div>

                            <div className="patent_card_actions">
                                <button className="patent_read_btn" onClick={() => openModal(patent)}>
                                    <FaReadme /> View Description
                                </button>
                                <div className="patent_id_badge">
                                    <FaRegBookmark /> Official Record
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedPatent && (
                <div className="patent_modal_overlay" onClick={closeModal}>
                    <div className="patent_modal_content" onClick={(e) => e.stopPropagation()}>
                        <div className="patent_modal_header">
                            <div className="modal_header_top">
                                <h3>Patent Details</h3>
                                <button className="patent_modal_close" onClick={closeModal}>
                                    <FaTimes />
                                </button>
                            </div>
                            <h2>{selectedPatent.title}</h2>
                            <div className="modal_meta_tags">
                                <span className="modal_tag app_tag">ID: {selectedPatent.appNo}</span>
                                <span className="modal_tag date_tag">Published: {selectedPatent.published}</span>
                            </div>
                        </div>
                        <div className="patent_modal_body">
                            <h4>Abstract & Description</h4>
                            <p>{selectedPatent.description}</p>
                        </div>
                        <div className="patent_modal_footer">
                            <p>© Intellectual Property India Official Journal</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default PatentsPage;
