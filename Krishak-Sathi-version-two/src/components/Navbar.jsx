import { Link } from "react-router-dom";
import { FaSeedling } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success px-4">
      <Link className="navbar-brand" to="/">
        <FaSeedling className="me-2" />
        Krishak-Sathi
      </Link>

      <div className="ms-auto">
        <Link className="nav-link d-inline text-white" to="/">Home</Link>
        <Link className="nav-link d-inline text-white ms-3" to="/features">
          Features
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

