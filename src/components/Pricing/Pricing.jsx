
import React, { useState } from "react";
import Card from "./Card";
import "./Pricing.css";

const Pricing = () => {
  const [billing, setBilling] = useState("yearly");

  const pricings = [
    {
      id: 1,
      type: "Free",
      description: "Have a go and test your superpowers",
      price: 0,
      features: [
        "2 Users",
        "2 Files",
        "Public Share & Comments",
        "Chat Support",
        "New income apps",
      ],
    },
    {
      id: 2,
      type: "Pro",
      description: "Experiment the power of infinite possibilities",
      price: 8,
      features: [
        "4 Users",
        "All apps",
        "Unlimited editable exports",
        "Folders and collaboration",
        "All incoming apps",
      ],
    },
    {
      id: 3,
      type: "Business",
      description: "Unveil new superpowers and join the Design League",
      price: 10,
      features: [
        "All the features of Pro plan",
        "Account Success Manager",
        "Single Sign-On (SSO)",
        "Co-conception program",
        "Collaboration - Soon",
      ],
    },
  ];

  return (
    <section className="pricing">
      <h2>
        Choose Plan
        <br />
        That's Right For You
      </h2>

      <p className="desc">
        Choose a plan that works best for you. Feel free to contact us.
      </p>

      <div className="option-buttons">
        <button
          type="button"
          onClick={() => setBilling("monthly")}
          className={`btn ${billing === "monthly" ? "active" : ""}`}
          aria-pressed={billing === "monthly"}
        >
          Bill Monthly
        </button>

        <button
          type="button"
          onClick={() => setBilling("yearly")}
          className={`btn ${billing === "yearly" ? "active" : ""}`}
          aria-pressed={billing === "yearly"}
        >
          Bill Yearly
        </button>
      </div>

      <div className="pricing-cards">
        {pricings.map((pricing) => (
          <Card
            key={pricing.id}
            pricing_detail={pricing}
            billing={billing}
          />
        ))}
      </div>
    </section>
  );
};

export default Pricing;
