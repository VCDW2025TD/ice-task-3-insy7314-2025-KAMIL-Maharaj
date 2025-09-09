import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Layout.css";

const Layout = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const location = useLocation();

  // Update isLoggedIn whenever the route changes (login/logout redirects)
  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, [location]);

  return (
    <div className="layout">
      <header className="navbar">
        <div className="navbar-logo">
          <Link to="/">SecureBlog</Link>
        </div>
        <nav className="navbar-links">
          <Link to="/">Home</Link>
          {isLoggedIn ? (
            <>
              
              <Link to="/logout">Logout</Link>
            </>
          ) : (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          )}
        </nav>
      </header>

      <main className="main-content">{children}</main>
    </div>
  );
};

export default Layout;
