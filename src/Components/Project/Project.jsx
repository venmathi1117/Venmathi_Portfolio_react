import './Project.css';

const projects = [
  {
    title: "Bank Management System Using Semaphores",
    image: "bank.jpg",
    description: "A console-based banking system that ensures secure transaction management and synchronization using semaphores. The system prevents race conditions and ensures data consistency during concurrent operations, providing reliable and synchronized banking transactions.",
    techStack: ["C"," pthreads", "semaphores", "file I/O"]
  },
  {
    title: "Placement Management System",
    image: "placement.jpg",
    description: "Developed a portal for Placement Management System as part of the Smart India Hackathon Utilized Oracle as the backend database for data storage and Java for frontend developmen.",
    techStack: ["Java", "Mysql"]
  },
  {
    title: "LEGEN-Letter-Generating Tool",
    image: "letter.jpg",
    description: "Developed LeGen, a web application for generating formal letters.Enabled users to create, sign, and download standardized letters as PDFs using jsPDF.Integrated institutional email notifications, user profiles, and letter history. ",
    techStack: [" React.js"," Node.js", "Express", "MongoDB"]
  },
   {
    title: "Neural Machine Translation for Contextual Linguistic Steganography",
    image: "cybersecurity-digital-rain-stockcake.jpg",
    description: "Developed NMT-Stega, a neural machine translation model that enhances linguistic steganography by improving text coherence and embedding capacity. Accuracy: 70% ",
    techStack: ["PyTorch", "TensorFlow"," Hugging Face", "NumPy", "SciPy", "Gensim"]
  },
  {
    title: "A Division-Aggregation Framework With Multiple Classifications For Identifying False News",
    image: " fake news.jpg",
    description: "Created a false news detection system by combining CNN and ensemble methods, achieving a 75% improvement in accuracy. Enhanced reliability in identifying misinformation through advanced text analysis. ",
    techStack: ["Python", "TensorFlow", "scikit-learn",  "NLP tools"]
  }
];

const Project = () => (
  <div className="projects-section">
    <h1 className="projects-title">Projects</h1>
    <div className="projects-grid">
      {projects.map((project, idx) => (
        <div className={`project-card-row${idx % 2 === 1 ? ' reverse' : ''}`} key={idx}>
          <div className="project-img-col">
            <img src={project.image} alt={project.title} className="project-img" />
          </div>
          <div className="project-info-col">
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="tech-stack">
              <strong>Tech Stack:</strong>
              <ul>
                {project.techStack.map((tech, i) => (
                  <li key={i}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Project;