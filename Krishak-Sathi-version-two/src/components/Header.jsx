import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="container background-width">
      <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
        {/* Logo */}

        {/* Navigation */}
        <ul className="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-link text-black" : "nav-link px-3"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/features"
              className={({ isActive }) =>
                isActive ? "nav-link text-black" : "nav-link px-3"
              }
            >
              Features
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                isActive ? "nav-link text-black" : "nav-link px-3"
              }
            >
              Pricing
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-link text-black" : "nav-link px-3"
              }
            >
              About
            </NavLink>
          </li>
        </ul>

        {/* Buttons */}
        <div className="text-end">
          <button className="btn btn-success me-2 login-color">Login</button>
          <button className="btn btn-warning">Sign Up</button>
        </div>
      </div>
    </div>
  );
};

export default Header;
