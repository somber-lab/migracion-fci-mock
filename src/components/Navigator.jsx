import { Link } from "react-router-dom";

const Navigator = () => {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/home">Waves</Link>
        </li>
        <li>
          <Link to="/wave">New Wave</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigator;
