import './About.css'
import aboutImg from '../../assets/venpic_while.png'

const About = () => {
  return (
    <div className='about'>
      <div className="about-title">
        <h1>About Me</h1>
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={aboutImg} alt="Venmathi R" className="about-img" />
        </div>
        <div className="about-right">
          <p>
            I am a driven IT professional with a strong passion for innovation and problem-solving. Currently, I am pursuing a Bachelor of Technology. I have completed numerous projects that demonstrate my ability to apply the latest technologies effectively. I am dedicated to improving user experiences and making a positive impact through my work. I look forward to contributing to the tech industry and continuing my learning journey in this dynamic field.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About