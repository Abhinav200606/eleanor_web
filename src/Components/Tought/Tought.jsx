import React,{useState} from 'react'
import "./Tought.css"
function Tought() {
  const reviews = [
    `"Our home went from being a place that caused me stress to being an absolute refuge. I never want to leave."`,
    `"She understood our style instantly and created a space more beautiful than we imagined."`,
  ];

  const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState("right");

  const nextReview = () => {
    setIndex((index + 1) % reviews.length);
  };

  const prevReview = () => {
    setIndex((index - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="testiSection text-center">
      <p className="testiTop">WHAT OUR CLIENTS ARE SAYING</p>

     <p className={`testiQuote slide-${direction}`}>
        {reviews[index]}
      </p>


      <div className="testiNav">
        <span className="testiBtn" onClick={prevReview}>
          <span className="testiLine"></span> PREVIOUS
        </span>

        <span className="testiBtn" onClick={nextReview}>
          NEXT <span className="testiLine"></span>
        </span>
      </div>
    </section>
  );
}

export default Tought
