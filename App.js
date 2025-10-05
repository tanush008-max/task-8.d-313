import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import FindQuestion from "./components/FindQuestion";
import "./App.css";

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/questions">Find Questions</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1>Welcome to DEV@Deakin</h1>} />
        <Route path="/questions" element={<FindQuestion />} />
      </Routes>
    </Router>
  );
}

export default App;
