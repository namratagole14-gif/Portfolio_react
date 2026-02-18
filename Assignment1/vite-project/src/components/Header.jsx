import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header>
      <div className="logo">Namrata</div>

      <ul>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/skills">Skills</NavLink></li>
        <li><NavLink to="/portfolio">Projects</NavLink></li>
        <li><NavLink to="/services">Experinece</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
    </header>
  );
}

export default Header;
