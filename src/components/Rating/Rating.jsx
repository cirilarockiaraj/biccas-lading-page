import React from "react";
import "./Rating.css";
import analytics from "./assets/analytics.svg";
import engagement from "./assets/engagement.svg";
import publish from "./assets/publish.svg";

const Rating = () => {
  const ratings = [
    {
      rate: 4.9,
      name: "databricks",
    },
    {
      rate: 4.8,
      name: "Chainalysis",
    },
  ];
  const infos = [
    {
      icon: publish,
      title: "Publishing",
      description:
        "Plan, collaborate, and publishing your contetn that drivees meaningful engagement and growth for your barnd",
    },
    {
      icon: analytics,
      title: "Analytics",
      description: "Analyze your performance and create goegeous report",
    },
    {
      icon: engagement,
      title: "Engagement",
      description: "Quiuckly navigate you anda engage with your adience",
    },
  ];
  return (
    <div className="rating">
      <div className="rating-left">
        <h2>
          How we support our <br />
          pratner all over the world
        </h2>
        <p>
          SaaS become a common delivery model for many business application,
          including office software, messaging software, payroll processing
          software, DBMS software, management software
        </p>
        <div className="star-rating">
          {ratings.map((rating) => (
            <div key={rating.name}>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <i
                    key={star}
                    className={
                      rating.rate >= star
                        ? "fa-solid fa-star"
                        : rating.rate >= star - 0.5
                          ? "fa-solid fa-star-half-stroke"
                          : "fa-regular fa-star"
                    }
                  ></i>
                ))}
              </div>
              <p>
                <b>{rating.rate}</b> / 5
              </p>
              <p className="brand-name">{rating.name}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="rating-right">
        {infos.map((info) => (
          <div className="info">
            <div className="icon">
              <img src={info.icon} alt={info.title} />
            </div>
            <div className="info-contents">
              <h3>{info.title}</h3>
              <p>{info.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rating;
