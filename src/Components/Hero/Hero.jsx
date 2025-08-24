import './Hero.css';
import venpic from '../../assets/venpic_while.png';

const Hero = () => {
  return (
    <div className='hero'>
      <div className='hero-text'>
        <h3>Hello, It's Me</h3>
        <h1>Venmathi R</h1>
        <h2>And I'm a <span className="highlight">FullStack Developer</span></h2>
        <p>
          I build modern web applications that enhance user experiences.<br />
          Passionate about clean code and creative solutions.
        </p>
        <div className="hero-socials">
          <a href="https://github.com/venmathi1117"><i className="fab fa-github"></i></a>
          <a href="https://www.linkedin.com/in/venmathi-r/"><i className="fab fa-linkedin"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
        </div>
      <div className="hero-action">
  <a className="hero-connect" href="#contact">Connect with me</a>
  <a className="hero-resume" href="public/My Resume (10).pdf" target="_blank" rel="noopener noreferrer">
    My Resume
  </a>
</div>
      </div>
      <div className='hero-image'>
        <img src={venpic} alt="Venmathi R" />
      </div>
    </div>
  );
};

export default Hero;