import './Navbar.css';

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className="nav-logo">
        <img
          src="/istockphoto-1478660559-612x612.jpg"
          alt="Logo"
          style={{
            width: "50px",
            height: "36px",
            borderRadius: "50%",
            marginRight: "10px",
            verticalAlign: "middle"
          }}
        />
        
      </div>
      <ul className="nav-menu">
        <li className="active"><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#certificates">Certificates</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="nav-connect">Connect With Me</div>
    </div>
  );
};

export default Navbar;