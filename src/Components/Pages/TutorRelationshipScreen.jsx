import React from "react";
import "../Styles/TutorRelationshipScreen.css";
const TutorRelationshipScreen = () => {
  return (
    <div className="container">
      <div className="motivation-wrapper">
        <div className="content-left">
          <h1>
            Build a relationship <br /> with your tutor
          </h1>

          <p>
            Speak Tutor designs a personalized curriculum as unique as you are
            by getting to know you on a surprisingly deep level.
          </p>
        </div>

        <img
          src={require("../Images/save-modern.png")}
          alt="phone"
          className="phone-img"
        />
      </div>
    </div>
  );
};

export default TutorRelationshipScreen;
