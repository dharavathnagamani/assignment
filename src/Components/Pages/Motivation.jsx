import React from "react";
import "../Styles/Motivation.css";
import { FaListUl } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
const Motivation = () => {
  return (
    <div className="container">
      <div className="motivation-wrapper">
        <div className="content-left">
          <h1>Stay motivated and reach your goals</h1>
          <p>
            Speak Tutor keeps you motivated and accountable to achieve your
            goals. Learning a language is better with someone by your side.
          </p>
        </div>

        <div className="mobile-frame">
          <div className="screen-content">
            <img
              src={require("../Images/assistance.png")}
              alt="avatar"
              className="avatar-icon"
            />

            <div className="card-row">
              <div className="card red">
                <CiHeart className="icon" size={30} />
                <span>
                  You’re interested in traveling, and exploring new cultures.
                </span>
              </div>

              <div className="card blue">
                <FaListUl className="icon" />
                <span>
                  We’ve created unique lessons and conversations based on those
                  goals.
                </span>
              </div>
            </div>

            <button className="start-btn">Get Started</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Motivation;
