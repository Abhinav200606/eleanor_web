import React,{useState} from 'react'
import "./Mail.css"
import guideImg from "../../assets/img1.webp";
function Mail() {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    alert(`Subscribed: ${email}`);
  };

  return (
    <section className="guideSection" id='mailSection'>

      <div className="guideBgText">FREE</div>

      <div className="guideContent">
      <div className="guideLeft">
        <img src={guideImg} className="guideImg" alt="" />
      </div>

      <div className="guideRight">
        <p className="guideTop">FREE DOWNLOAD</p>
        <h2 className="guideTitle">PERFECT PAINT<br />COLOR GUIDE</h2>
        <p className="guidePara">
          Struggling to pick paint colors for your home? Download our list of the best paint colors for your home. Soft, muted and pure perfection!
        </p>

        <div className="guideForm">
          <input
            type="email"
            placeholder="Email Address"
            className="guideInput"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="guideBtn" onClick={handleSubscribe}>
            SUBSCRIBE
          </button>
        </div>
      </div>
</div>
    </section>
  );
}

export default Mail
