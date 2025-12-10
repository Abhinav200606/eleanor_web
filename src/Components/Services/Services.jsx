import React from "react";
import "./Services.css";
import img1 from "../../assets/img1.webp";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.jpg";

function Services() {
  return (
    <section className="servicesSection text-center" id="services">
      <div className="servicesRow">

        <div className="serviceCard">
          <img src={img1} alt="New Builds" className="serviceImg" />
          <p className="serviceNo">.01</p>
          <h3 className="serviceTitle">NEW BUILDS</h3>
        </div>

        <div className="serviceCard mt-5">
          <img src={img2} alt="Renovations" className="serviceImg" />
          <p className="serviceNo">.02</p>
          <h3 className="serviceTitle">RENOVATIONS</h3>
        </div>

        <div className="serviceCard">
          <img src={img3} alt="Design Consults" className="serviceImg" />
          <p className="serviceNo">.03</p>
          <h3 className="serviceTitle">DESIGN CONSULTS</h3>
        </div>

      </div>
    </section>
  );
}

export default Services;
