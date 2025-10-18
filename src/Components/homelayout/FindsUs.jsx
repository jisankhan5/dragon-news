import React from "react";
import facebook from "../../assets/fb.png"
import Twitter from "../../assets/twitter.png"
import Instagram from "../../assets/instagram.png"


const FindsUs = () => {
  return (
    <div>
      <h1 className="font-bold mb-5">Find Us On</h1>
      <div>
        <div className="join join-vertical w-full ">
          <button className="btn bg-base-100 justify-start join-item">
            <img src={facebook} alt="Image Upcoming" /> Facebook
          </button>
          <button className="btn bg-base-100 justify-start join-item">
            <img src={Twitter} alt="Image Upcoming" /> Twitter
          </button>
          <button className="btn bg-base-100 justify-start join-item">
            <img src={Instagram} alt="Image Upcoming" /> Instagram
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindsUs;
