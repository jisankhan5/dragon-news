import React from "react";
import swim from "../../assets/swimming.png";
import clas from "../../assets/class.png";
import play from "../../assets/playground.png";
const Qzone = () => {
  return (
    <div className="bg-base-200 p-3">
      <h2 className="font-bold mb-5">Q-Zone</h2>
      <div>
        <img src={swim} alt="Image Upcoming" />
        <img src={clas} alt="Image Upcoming" />
        <img src={play} alt="Image Upcoming" />
      </div>
    </div>
  );
};

export default Qzone;
