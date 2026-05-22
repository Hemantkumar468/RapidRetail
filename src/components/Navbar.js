import { NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <div className="navbar">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3176/3176363.png"
        alt="logo"
      />
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/list">List</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </div>
  );
};
