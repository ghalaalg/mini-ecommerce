import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav style={{ padding: "16px", borderBottom: "1px solid #eee" }}>
      <Link to="/" style={{ textDecoration: "none", fontWeight: "bold" }}>
        Home
      </Link>
    </nav>
  );
}

export default NavBar;
