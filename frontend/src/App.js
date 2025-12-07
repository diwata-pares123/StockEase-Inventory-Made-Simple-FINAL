import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Add from "./pages/Add"; 


// Fix 1: Corrected the import name to CategorySelectView and path to include /View
import CategorySelectView from "./pages/View"; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Using the renamed and correctly imported component */}
        <Route path="/inventory" element={<CategorySelectView />} /> 
        <Route path="/add" element={<Add />} /> 


      </Routes>
    </Router>
  );
}

export default App;