import React from "react";
import HomePage from "./Components/HomePage/HomePage";
import SecondPage from "./Components/SecondPage/SecondPage";
import Services from "./Components/Services/Services";
import About from "./Components/About/About";
import Tought from "./Components/Tought/Tought";
import Project from "./Components/Project/Project";
import Blog from "./Components/Blog/Blog";
import Mail from "./Components/Mail/Mail";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <>
      <HomePage />
      <SecondPage />
      <Services/>
      <About/>
      <Tought/>
      <Project/>
      <Blog/>
      <Mail/>
      <Footer/>
    </>
  );
}

export default App;

