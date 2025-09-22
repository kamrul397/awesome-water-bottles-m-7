import React from "react";
import Bottle from "./Bottle";
import { use } from "react";

const Bottles = ({ bottlesPromise }) => {
  const bottles = use(bottlesPromise);
  console.log(bottles);
  return (
    <div>
      <h3>Total bottles: {bottles.length}</h3>
      {bottles.map((bottle) => (
        <Bottle key={bottle.id} bottle={bottle} />
      ))}
    </div>
  );
};

export default Bottles;
