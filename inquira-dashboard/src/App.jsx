import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Workspace from "./Workspace";
import Reports from "./Reports";
import Plans from "./Plans";
import Support from "./Support";
import Login from "./Login";
import JoinNow from "./JoinNow";

export default function App() {
  return (
    <Router>
      <div className="app">
        {/* Navbar */}
        <nav className="navbar">
          <h1 className="logo">Inquira</h1>
          <ul className="nav-links">
            <li><Link to="/">Workspace</Link></li>
            <li><Link to="/reports">Reports</Link></li>
            <li><Link to="/plans">Plans</Link></li>
            <li><Link to="/support">Support</Link></li>
          </ul>
          <div className="auth-buttons">
            <Link to="/login"><button className="login">Login</button></Link>
            <Link to="/join"><button className="signup">Join Now</button></Link>
          </div>
        </nav>

        {/* Page Container */}
        <div className="container">
          <Routes>
            <Route path="/" element={<Workspace />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/support" element={<Support />} />
            <Route path="/login" element={<Login />} />
            <Route path="/join" element={<JoinNow />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
