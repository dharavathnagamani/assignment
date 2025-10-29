import React, { useState } from "react";
import Motivation from "./Motivation";
import TalkAnyTime from "./TalkAnyTime";
import TutorRelationshipScreen from "./TutorRelationshipScreen";
import "../Styles/Home.css";

const Home = () => {
  const [movedCards, setMovedCards] = useState([]);

  const cards = [
    { id: 1, component: <Motivation /> },
    { id: 2, component: <TalkAnyTime /> },
    { id: 3, component: <TutorRelationshipScreen /> },
  ];

  const handleHover = (id) => {
    if (!movedCards.includes(id)) {
      setMovedCards([...movedCards, id]);
    }
  };

  return (
    <div className="layer-stack-container">
      {cards.map((card, index) => {
        const isLast = index === cards.length - 1;
        const isMoved = movedCards.includes(card.id);

        return (
          <div
            key={card.id}
            className={`layer-card card-${card.id} ${
              isMoved ? (isLast ? "slight-move" : "move-up") : ""
            }`}
            onMouseEnter={() => handleHover(card.id)}
          >
            {card.component}
          </div>
        );
      })}
    </div>
  );
};

export default Home;
