import React from "react";
import Feature1 from "../assets/feature-1.png";
import Feature2 from "../assets/feature-2.png";
import Feature3 from "../assets/feature-3.png";
import Feature from "./ui/Feature";

const Features = () => {
  return (
    <section id="features">
      <div className="container">
        <div className="row features__row">
          <h3 className="features__subtitle">Plan your trip now</h3>
          <h2 className="features__title">Quick and easy car rental</h2>
          <div className="features__list">
            <Feature
              title="Select Car"
              description="We offer a big range of vehicles for all your driving needs. We have the perfect car to meet your needs."
              image={Feature1}
            />
            <Feature
              title="Contact Operator"
              description="Our knowledgeable and friendly operators are always ready to
                  help with any questions or concerns."
              image={Feature2}
            />
            <Feature
              title="Let's Drive"
              description="Whether you're hittign the open road, we've got you covered with
                our wide range of cars."
              image={Feature3}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
