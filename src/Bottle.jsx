import React from "react";
import "./bottle.css";

const Bottle = ({ bottle }) => {
  //   console.log(bottle);
  const { img } = bottle;
  return (
    <div className="card">
      <img src={img} alt={bottle.name} />
    </div>
  );
};

export default Bottle;
