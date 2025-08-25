import React from "react";
import { Card } from "react-bootstrap";

const Player = ({ nom, equipe, nationalite, numero, age, image }) => {
  return (
    <Card style={{ width: "18rem", margin: "15px", boxShadow: "0px 4px 6px rgba(0,0,0,0.2)" }}>
      <Card.Img variant="top" src={image} alt={nom} style={{ height: "250px", objectFit: "cover" }} />
      <Card.Body>
        <Card.Title>{nom}</Card.Title>
        <Card.Text>
          <b>Équipe:</b> {equipe} <br />
          <b>Nationalité:</b> {nationalite} <br />
          <b>Numéro:</b> {numero} <br />
          <b>Âge:</b> {age} ans
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Props par défaut
Player.defaultProps = {
  nom: "Inconnu",
  equipe: "Sans équipe",
  nationalite: "N/A",
  numero: 0,
  age: "N/A",
  image: "https://via.placeholder.com/250"
};

export default Player;
