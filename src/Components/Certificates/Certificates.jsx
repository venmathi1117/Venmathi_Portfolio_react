



import React, { useState } from 'react';
import './Certificates.css';

const certificates = [
  // ...other certificates...
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    date: "July 2025",
    link: "full_stack cer.jpg" 
  },
  {
    title: "Infosys Certifications",
    issuer: "Infosys",
    date: "2022-2025",
    links: [
       "1-695b10f1-dd7c-4f2f-a79c-77592a13c4d1.pdf",
       "public/Real-World Machine Learning Projects with Scikit-Learn.pdf",
       "public/Pandas for Predictive Analysis using scikit-learn.pdf",
       "scikit-learn -Test Predictions Using Various Models.pdf",
       "Hands-on Scikit-learn for Machine Learning.pdf",
      "Software_Agile_Software_Development.pdf",
      "public/cer-Agile_scrum_practice (2).pdf",
      "public/cer-Agile_Scrum.pdf",
      "public/cer-swagile.pdf",
      "public/HTML5 - The Language.pdf",
      "public/CSS3.pdf",
      "public/CompTIA A+ Prep Course.pdf"
     

      // ...add all 20 certificate paths here...
    ]
  },
   
  {
    title: "Java Intern",
    issuer: "CodSoft",
    date: "April 2025",
    link: "Java_intern_CodSoft.pdf"
  },
  {
    title: "ReactJS ",
    issuer: "Great Learning",
    date: "July 2024",
    link: "ReactJs-GreatLearning.pdf"
  },
   {
    title: "UI-UX ",
    issuer: "Great Learning",
    date: "July 2024",
    link: "UI-UX_GreatLearning.pdf"
  },
  {
    title: "Coding Challenge",
    issuer: "Naukri campus",
    date: "March 2025",
    link: "NaukriCampus_Certificate_Participation.pdf"
  },
  {
    title: "Git",
    issuer: "IIT Bombay",
    date: "February 2025",
    link: "Git-Training-IIT.pdf"
  },
  {
    title: "English for Technical Professionals",
    issuer: "IEEE",
    date: "April 2023",
    link: "ieee certificate.pdf"
  },
    
  // ...other certificates...
];

const Certificates = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalLinks, setModalLinks] = useState([]);

  const handleView = (cert) => {
    if (cert.links) {
      setModalLinks(cert.links);
      setShowModal(true);
    } else if (cert.link) {
      window.open(cert.link, "_blank");
    }
  };

  return (
    <div className="certificates-section">
      <h1 className="certificates-title">Certificates</h1>
      <div className="certificates-grid">
        {certificates.map((cert, idx) => (
          <div className="certificate-card" key={idx}>
            <h2>{cert.title}</h2>
            <p className="issuer">{cert.issuer}</p>
            <p className="date">{cert.date}</p>
            <button className="view-btn" onClick={() => handleView(cert)}>
              View Certificate
            </button>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>Infosys Certificates</h2>
            <div className="modal-gallery">
              {modalLinks.map((link, i) => (
                <a href={link} target="_blank" rel="noopener noreferrer" key={i}>
                 <embed src={link} width="200" height="250" type="application/pdf" />
                  {/* For images, use <img src={link} alt={`Certificate ${i+1}`} /> */}
                </a>
              ))}
            </div>
            <button className="close-btn" onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Certificates;