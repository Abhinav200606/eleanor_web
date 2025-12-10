import React, { useState } from "react";
import "./Project.css";

import imgA from "../../assets/mount.jpg";
import imgB from "../../assets/homebackground1.webp";
import imgC from "../../assets/img3.jpg";
import imgD from "../../assets/img4.webp";

function Project() {

  const slides = [
    {
      left: imgA,
      right: imgB,
      title: "MAIN STREET HOUSE"
    },
    {
      left: imgC,
      right: imgD,
      title: "MAIN STREET HOUSE"
    }
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((index + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((index - 1 + slides.length) % slides.length);
  };

  return (
    <section className="projectSection">
      <div className="projectLeft slideLeft">
        <img src={slides[index].left} className="projectImg" alt="" />
      </div>

      <div className="projectRight slideRight">
        <img src={slides[index].right} className="projectImg" alt="" />

        <div className="projectText">
          <h3 className="projectTitle">{slides[index].title}</h3>
          <div className="projectNav">
            <span className="arrowBtn" onClick={prevSlide}>←</span>
            <span className="arrowBtn" onClick={nextSlide}>→</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Project;
