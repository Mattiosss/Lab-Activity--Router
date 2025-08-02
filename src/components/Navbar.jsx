import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#eee" }}>
      <Link to="/home" style={{ marginRight: 10 }}>Home</Link>
      <Link to="/about" style={{ marginRight: 10 }}>About Us</Link>
      <Link to="/contact">Contact Us</Link>
    </nav>
  );
}
export default Navbar;
