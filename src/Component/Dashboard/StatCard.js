import React from "react";
import CountUp from "react-countup";

const StatCard = ({ title, value, change }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="value">
        <CountUp end={value} duration={1.5} separator=" " />
        {title.includes("$") && " $"}
      </p>
      <span className="increase">↑ {change}% par rapport au mois dernier</span>
    </div>
  );
};

export default StatCard;
