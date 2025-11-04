import React from "react";
import Player from "./Player.js";
import players from "./players";

const PlayersList = () => {
  return (
    <div style={{ display: "flex", justifyContent: "space beween" }}>
      {players.map((el, index) => (
        <Player el={el} />
      ))}
    </div>
  );
};

export default PlayersList;
