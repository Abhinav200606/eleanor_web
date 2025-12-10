import React from 'react'
import "./SecondPage.css";

function SecpndPage() {
  return (
    <div>
      <section className="secondPage d-flex flex-column justify-content-center align-items-center text-center">

      <div className="ejLogo mb-4">
        <span>EJ</span>
      </div>

      <h2 className="secondTitle">
        Cozy homes designed to <br /> be lived in and loved.
      </h2>

      <p className="secondPara">
        Taiyaki irony stumptown bespoke, normcore cold pressed man bun
        portland tilde blackbird gochujang organic VHS jean shorts. Man braid
        brunch portland gentrify, try-hard jianbing pabst.
      </p>

      <button className="seeWorkBtn" onClick={() => {
    document.getElementById("services").scrollIntoView({ behavior: "smooth" });
  }}>SEE THE WORK</button>

    </section>
    </div>
  )
}

export default SecpndPage 
