import React from "react";
import {randomUUID} from "node:crypto"
import NumbersFilter from "./NumbersFilter";

export default function Primary() {
  const name = "Milo";
  const petNames = [name, "Luna", "Daisy"];

const jsxNames = petNames.map((petName) =>
        <p key={crypto.randomUUID}>{petName}</p>);

  return (
    <div>
      <h2>Pet Names:</h2>

          {jsxNames}
          
          <NumbersFilter />
    </div>
  );
}
