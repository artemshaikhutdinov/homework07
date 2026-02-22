import React, { useState } from "react";
import Feedback from "../Feedback/Feedback";

export default function Homework07() {
  const [like, setLike] = useState(0);
  const [dislike, setDislike] = useState(0);

  const onLike = () => {
    setLike((prevValue) => {
      return prevValue + 1;
    });
    setLike((prevValue) => {
      return prevValue + 1;
    });
    setLike((prevValue) => {
      return prevValue + 1;
    });
  };

  console.log("Component Feedback rendering!!!");

  const onDislike = () => {
    setDislike((prevValue) => prevValue + 1);
  };

  const resetResults = () => {
    setLike(0);
    setDislike(0);
  };

  return (
    <div>
      <Feedback
        like={like}
        dislike={dislike}
        onLike={onLike}
        onDislike={onDislike}
        resetResults={resetResults}
      />
    </div>
  );
}
