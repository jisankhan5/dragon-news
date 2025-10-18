import React from "react";
import SocialLogin from "./SocialLogin";
import FindsUs from "./FindsUs";
import Qzone from "./Qzone";
import back from "../../assets/bg.png"

const RightAside = () => {
  return (
    <div className="space-y-8">
      <SocialLogin></SocialLogin>
      <FindsUs></FindsUs>
      <Qzone></Qzone>
      <div className="flex  justify-center">
        <img src={back} alt="Image Upcoming" />
      </div>
    </div>
  );
};

export default RightAside;
