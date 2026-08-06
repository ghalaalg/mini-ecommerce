import { Link } from "react-router-dom";
import { style } from "../styles";

function NavBar() {
  return (
    <nav style={style.navbar}>
      <Link to="/" style={style.navLink}>
        Home
      </Link>
    </nav>
  );
}

export default NavBar;
