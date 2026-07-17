import React from "react";


const Feature = ({ title, description, image }) => {
  return (
    <div className="feature">
      <figure className="feature__img__wrapper">
        <img src={image} alt="" className="feature__img" />
      </figure>
      <h4 className="feature__title">{title}</h4>
      <p className="feature__para">{description}</p>
    </div>
  );
};

export default Feature;
