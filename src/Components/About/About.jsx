import React from "react";
import "./About.css";
import bgImg from "../../assets/mount.jpg";
import personImg from "../../assets/modal.jpg";

function About() {
  return (
    <section className="aboutSection d-flex">

      <div className="aboutLeft">
        <img src={bgImg} className="aboutBg" alt="Background" />
        <img src={personImg} className="aboutPerson" alt="Founder" />
      </div>

      <div className="aboutRight">
        <p className="aboutRole">designer + founder</p>
        <h2 className="aboutName">ELEANOR<br />JEAN</h2>
        <p className="aboutText">
          Mustache leggings mumblecore, food truck selfies bitters ramps fashion 
          axe waistcoat four dollar toast. Heirloom sus viral freegan pickled 
          brunch actually flannel. Venmo freegan taiyaki pug cliche mlkshk.
        </p>
        <button className="aboutBtn">READ MY STORY</button>
      </div>

    </section>
  );
}

export default About;
