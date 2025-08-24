
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Skills from './Components/Skills/Skills'
import Certificates from './Components/Certificates/Certificates'
import Project from './Components/Project/Project'
import Contacts from './Components/Contacts/Contacts'
const App = () => {
  return (
    <div>
      <Navbar />
      <div id="home"><Hero /></div>
<div id="about"><About /></div>
<div id="skills"><Skills /></div>
<div id="certificates"><Certificates /></div>
<div id="projects"><Project /></div>
<div id="contact"><Contacts /></div>
    </div>
  )
}

export default App
