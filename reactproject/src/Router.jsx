import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Components/home";
import Login from "./Components/login";
import Signup from "./Components/Signup";
import Dashboard from "./Components/dashboard";

function Router() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default Router;