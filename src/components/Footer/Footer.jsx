import React from "react";
import user1 from "./assets/user1.png";
import user2 from "./assets/user2.png";
import user3 from "./assets/user3.png";
import user4 from "./assets/user4.png";
import icon1 from "./assets/icon1.svg";
import vector from "./assets/Vector.svg";
import "./Footer.css";

const Footer = () => {
  const icons = [user1, user2, user3, user4, icon1];
  const navigations = [
    {
      title: "Support",
      links: ["Help centre", "Account information", "About", "Contact us"],
    },
    {
      title: "Help and Solution",
      links: [
        "Talk to support",
        "Support docs",
        "System status",
        "Covid responde",
      ],
    },
    {
      title: "Product",
      links: ["Update", "Security", "Beta test", "Pricing product"],
    },
  ];
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="top-left">
          <h2>
            People are Saying <br />
            About DoWhith
          </h2>
          <p>
            Everything you need to accept to payment and grow your money of
            manage anywhere on planet
          </p>
          <h2 className="quote">''</h2>
          <p>
            I am very helped by this E-wallet application , my days are very
            easy to use this application and its very helpful in my life , even
            I can pay a short time 😍
          </p>
          <p>_ Aria Zinanrio</p>
          <div className="img-section">
            {icons.map((icon, index) => (
              <img src={icon} alt={`Icon_${index}`} />
            ))}
          </div>
        </div>
        <div className="top-right">
          <div className="inquery-form">
            <div className="head">
              <img src={vector} alt="Vector Icon" />
              <p className="form-title">Get Started</p>
            </div>
            <form>
              <div className="field-set">
                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="email" placeholder="Enter your email" />
              </div>
              <div className="field-set">
                <label htmlFor="message">Message</label>
                <textarea id="message" placeholder="What are you say ?" rows="3"></textarea>
              </div>
              <div className="field-set">
                <button type="submit">Request Demo</button>
                <p>
                  or <a href="#">Start Free Trial</a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="footer-body">
        <div className="body-left">
          <h2>Biccas</h2>
          <p>Get started noew try our product</p>
          <div className="email-box">
            <input type="email" name="email" id="email" placeholder="Enter you email here" />
            <button>
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
        <div className="body-right">
          {navigations.map((nav) => (
            <div>
              <p>{nav.title}</p>
              <ul>
                {nav.links.map((link) => (
                  <li>{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="footer-foot">
        <p>© 2022 Biccas Inc. Copyright and rights reserved</p>
        <p>Terms and Condtions . Privacy Policy</p>
      </div>
    </div>
  );
};

export default Footer;
