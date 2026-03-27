import React from "react";
import refProfil from "../../Assetes/women.png";
import refProfil2 from "../../Assetes/men.png";

const NewReferrals = ({ data }) => {
  return (
    <div className="list-card">
      <h3>Nouveaux filleuls</h3>
      <ul>
        {data.map((ref, i) => (
          <li key={i}>
            <span><span className="img-circle"><img src={ref.Genre ==="F"? refProfil:refProfil2}/></span></span>
            <span>{ref.CustomerName}</span>
            <span>{ref.CreatedAt}</span>
            <span>{ref.Position}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NewReferrals;
