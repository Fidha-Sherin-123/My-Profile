import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./projects";
import Contact from "./contact";
import Login from "./login";
import Messages from "./table";
import AddSkills from "./addskills";
import Form from "./config/form";

import { getAuth, onAuthStateChanged } from "firebase/auth";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = getAuth();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);
        console.log(user.uid);
      } else {
        setIsAuthenticated(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/experience" element={<Experience />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/contact" element={<Contact />} />

      {!isAuthenticated && (
        <Route path="/login" element={<Login />} />
      )}

      <Route path="/table" element={<Messages />} />
      <Route path="/addskills" element={<AddSkills />} />
      <Route path="/form" element={<Form />} />
    </Routes>
  );
}

export default App;