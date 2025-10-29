import React from "react";
import "../Styles/TalkAnyTime.css";
import { FaUser, FaUserFriends, FaImage } from "react-icons/fa";

const TalkAnyTime = () => {
  return (
    <div className="container">
      <div className="motivation-wrapper">
        <div className="content-left">
          <h1>
            Talk about anything,
            <br /> anytime, anywhere
          </h1>
          <p>
            Speak Tutor is your on-the-go conversational partner. Practice
            speaking on any topic, anytime, no matter how niche.
          </p>
        </div>

        <div className="mobile-frame">
          <div className="screen-content">
            <h4 className="my-h4">Create your own</h4>

            <div className="options">
              <div className="option">
                <FaUser className="icon" />
                <span>Tourist</span>
              </div>

              <div className="option">
                <FaUserFriends className="icon" />
                <span>New friend</span>
              </div>

              <div className="option">
                <FaImage className="icon" />
                <span>
                  Talking about the best places to grab dinner in San Francisco.
                </span>
              </div>
            </div>

            <button className="start-btn">Start chatting</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TalkAnyTime;
