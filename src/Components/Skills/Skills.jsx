import './Skills.css';

const skills = [
  { name: "Java", icon: "fa-brands fa-java" },
  { name: "C", icon: "fa-solid fa-c" },
  { name: "R", icon: "fa-solid fa-r" },
  { name: "MySQL", icon: "fa-solid fa-database" },
  { name: "MongoDB", icon: "fa-solid fa-leaf" },
  { name: "HTML5", icon: "fa-brands fa-html5" },
  { name: "JavaScript", icon: "fa-brands fa-js" },
  { name: "CSS3", icon: "fa-brands fa-css3-alt" },
  { name: "ReactJS", icon: "fa-brands fa-react" },
  { name: "NodeJS", icon: "fa-brands fa-node-js" },
  { name: "ExpressJS", icon: "fa-solid fa-server" },      
  { name: "AngularJS", icon: "fa-brands fa-angular" },   
  { name: "GitHub", icon: "fa-brands fa-github" }
];

const Skills = () => {
  return (
    <div className="skills-section">
      <h1 className="skills-title">Skills</h1>
      <div className="skills-list">
        {skills.map((skill, idx) => (
          <div className="skill-card" key={idx}>
            <i className={skill.icon}></i>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;