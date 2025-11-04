import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

const Player = ({
  el = {
    name: "",
    team: "",
    age: 30,
    nationality: "",
    jerseyNumber: 9,
    image: "",
  },
}) => {
  return (
    <div>
      <Card style={{ width: "18rem" }}>
        <Card.Img variant="top" src="holder.js/100px180" />
        <Card.Body>
          <Card.Title>{el.name}</Card.Title>

          <Card.Text>{el.team} :</Card.Text>

          <Card.Text>{el.nationality} :</Card.Text>

          <Card.Text>{el.jerseyNumber} :</Card.Text>

          <Card.Text>{el.age}:</Card.Text>

          <Card.Text>{el.image} :</Card.Text>

          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Player;
