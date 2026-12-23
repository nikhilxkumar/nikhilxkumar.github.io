import React from "react";
import { Col, Row } from "react-bootstrap";
import Python from "../../Assets/TechIcons/Python.svg";
import SQL from "../../Assets/TechIcons/SQL.svg";

const technologies = [
  { name: "SQL", icon: SQL },
  { name: "Python", icon: Python },
  { name: "Pandas" },
  { name: "NumPy" },
];

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {technologies.map(({ name, icon }) => (
        <Col key={name} xs={4} md={2} className="tech-icons">
          {icon && <img src={icon} alt="" aria-hidden="true" />}
          <div
            className="tech-icons-text"
            style={{ marginLeft: icon ? "10px" : 0 }}
          >
            {name}
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
