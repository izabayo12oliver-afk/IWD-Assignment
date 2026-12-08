import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h4>404 - Page not found</h4>
      <p>This route does not exist.</p>
      <Link to="/routing">Go back</Link>
    </div>
  );
}

export default NotFound;