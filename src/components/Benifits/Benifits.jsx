import React from "react";
import laptop from "./assets/laptop.svg";
import label1 from "./assets/label1.svg";
import label2 from "./assets/label2.svg";
import label3 from "./assets/label3.svg";
import label4 from "./assets/label4.svg";
import "./Benifits.css";

const Benefits = () => {
  const benefitsList = [
    "Free Consulting With Expert Saving Money",
    "Online Banking",
    "Investment Report Every Month",
    "Saving Money For The Future",
    "Online Transaction",
  ];

  return (
    <section className="benefits">
      <div className="benefits-left">
        <h2>What Benefits Will <br/>You Get?</h2>

        <ul>
          {benefitsList.map((benefit, index) => (
            <li key={index}>
              <i className="fa-solid fa-circle-check"></i>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="benefits-right">
        <img
          src={laptop}
          alt="Laptop"
          className="laptop"
        />

        <img src={label1} alt="Benefit label 1" className="label label1" />
        <img src={label2} alt="Benefit label 2" className="label label2" />
        <img src={label3} alt="Benefit label 3" className="label label3" />
        <img src={label4} alt="Benefit label 4" className="label label4" />
      </div>
    </section>
  );
};

export default Benefits;
