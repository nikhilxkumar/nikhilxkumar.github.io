import React from "react";
import { Col, Row } from "react-bootstrap";

const tools = [
  "Advanced Excel",
  "Power Query",
  "Power BI",
  "Tableau",
  "Matplotlib",
  "Seaborn",
];

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {tools.map((tool) => (
        <Col key={tool} xs={4} md={2} className="tech-icons">
          <div className="tech-icons-text" style={{ marginLeft: 0 }}>
            {tool}
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Toolstack;
