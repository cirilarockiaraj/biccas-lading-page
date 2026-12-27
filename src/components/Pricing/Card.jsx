import React from "react";

const Card = ({ pricing_detail, billing }) => {
  const factor = Math.pow(10, 2);
  const price = billing === "monthly" ? pricing_detail.price / 12 : pricing_detail.price;
  const isPro = pricing_detail.type === "Pro";

  return (
    <div className={`card ${isPro ? "pro-card" : ""}`}>
      {isPro && <div className="card-ball"></div>}
      <h3>{pricing_detail.type}</h3>
      <p>{pricing_detail.description}</p>
      <p className="price">
        $ <span>{Math.ceil(price * factor) / factor}</span>
      </p>
      {isPro && (
        <div className="offer">
          <p>Save $50 a year</p>
        </div>
      )}
      <div className="features-list">
        <ul>
          {pricing_detail.features.map((feature, index) => (
            <li key={index}>
              <i className="fa-solid fa-circle-check"></i>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <button>
          {pricing_detail.type === "Free"
            ? "Signup for free"
            : `Go to ${pricing_detail.type}`}
        </button>
      </div>
    </div>
  );
};

export default Card;
